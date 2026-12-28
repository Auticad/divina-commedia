package it.divinacommedia.security;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.Duration;
import java.util.HexFormat;
import java.util.UUID;

import jakarta.servlet.DispatcherType;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import it.divinacommedia.common.RateLimiter;
import it.divinacommedia.config.AppProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.logout.HttpStatusReturningLogoutSuccessHandler;
import org.springframework.security.web.authentication.rememberme.RememberMeAuthenticationFilter;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.security.web.csrf.CsrfTokenRequestAttributeHandler;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * Sicurezza a sessione: cookie HttpOnly + CSRF con cookie XSRF-TOKEN leggibile dal frontend.
 * La sessione (e non il JWT) e' una scelta voluta: il browser puo' inviarla anche con fetch in streaming (SSE).
 */
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories.createDelegatingPasswordEncoder();
    }

    @Bean
    RateLimiter loginLimiter(AppProperties props) {
        var s = props.security();
        return new RateLimiter(s.loginMaxAttempts(), Duration.ofMinutes(s.loginWindowMinutes()));
    }

    @Bean
    SecurityFilterChain filterChain(HttpSecurity http, RateLimiter loginLimiter, AppUserDetailsService users, AppProperties props) throws Exception {
        http
                .csrf(csrf -> csrf
                        .csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse())
                        .csrfTokenRequestHandler(new CsrfTokenRequestAttributeHandler()))
                // dopo l'accesso ricordato: quel passaggio cambia il token, e la pagina deve ricevere quello nuovo
                .addFilterAfter(new CsrfCookieFilter(), RememberMeAuthenticationFilter.class)
                .addFilterBefore(new LoginRateLimitFilter(loginLimiter),
                        org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter.class)
                .authorizeHttpRequests(auth -> auth
                        // SSE e Flux completano con un dispatch asincrono: la richiesta iniziale e' gia' autenticata.
                        .dispatcherTypeMatchers(DispatcherType.ASYNC, DispatcherType.ERROR).permitAll()
                        .requestMatchers("/actuator/health/**", "/actuator/health").permitAll()
                        .requestMatchers("/api/auth/login").permitAll()
                        .requestMatchers("/api/admin/**").hasRole("ADMIN")
                        .requestMatchers("/api/**").authenticated()
                        .anyRequest().denyAll())
                .formLogin(form -> form
                        .loginProcessingUrl("/api/auth/login")
                        .successHandler((req, res, auth) -> {
                            loginLimiter.reset(clientKey(req));
                            res.setStatus(HttpStatus.OK.value());
                            res.setContentType(MediaType.APPLICATION_JSON_VALUE);
                            res.getWriter().write("{\"ok\":true}");
                        })
                        .failureHandler((req, res, ex) -> {
                            loginLimiter.tryAcquire(clientKey(req));
                            res.setStatus(HttpStatus.UNAUTHORIZED.value());
                            res.setContentType(MediaType.APPLICATION_JSON_VALUE);
                            res.getWriter().write("{\"message\":\"Credenziali non valide\"}");
                        }))
                // I contenitori si fermano quando chiudi la finestra e le sessioni si perdono: questo cookie firmato evita
                // di riscrivere la password a ogni avvio. La chiave deriva dalla password: cambiarla annulla tutti gli accessi.
                .rememberMe(r -> r.alwaysRemember(true).userDetailsService(users).key(rememberKey(props))
                        .rememberMeCookieName("commedia-accesso").tokenValiditySeconds(30 * 24 * 3600))
                .logout(l -> l.deleteCookies("commedia-accesso").logoutUrl("/api/auth/logout")
                        .logoutSuccessHandler(new HttpStatusReturningLogoutSuccessHandler(HttpStatus.NO_CONTENT)))
                .exceptionHandling(e -> e.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
                .httpBasic(b -> b.disable())
                .sessionManagement(s -> s.sessionFixation(f -> f.changeSessionId()));
        return http.build();
    }

    private static String rememberKey(AppProperties props) {
        String p = props.bootstrap().adminPassword();
        if (p == null || p.isBlank()) {
            return UUID.randomUUID().toString();
        }
        try {
            byte[] h = MessageDigest.getInstance("SHA-256").digest(("accesso|" + p).getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(h);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    static String clientKey(HttpServletRequest req) {
        String user = req.getParameter("username");
        return req.getRemoteAddr() + "|" + (user == null ? "" : user.toLowerCase());
    }

    /** Forza la scrittura del cookie XSRF-TOKEN a ogni risposta (il token e' differito). */
    static final class CsrfCookieFilter extends OncePerRequestFilter {
        @Override
        protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
                throws ServletException, IOException {
            CsrfToken token = (CsrfToken) request.getAttribute(CsrfToken.class.getName());
            if (token != null) {
                token.getToken();
            }
            chain.doFilter(request, response);
        }
    }

    /** Dopo troppi tentativi falliti per IP+utente risponde 429 senza nemmeno verificare la password. */
    static final class LoginRateLimitFilter extends OncePerRequestFilter {
        private final RateLimiter limiter;

        LoginRateLimitFilter(RateLimiter limiter) {
            this.limiter = limiter;
        }

        @Override
        protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
                throws ServletException, IOException {
            if ("POST".equals(request.getMethod()) && "/api/auth/login".equals(request.getRequestURI())
                    && limiter.isBlocked(clientKey(request))) {
                response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
                response.setContentType(MediaType.APPLICATION_JSON_VALUE);
                response.getWriter().write("{\"message\":\"Troppi tentativi, riprova tra qualche minuto\"}");
                return;
            }
            chain.doFilter(request, response);
        }
    }
}
