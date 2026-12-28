package it.divinacommedia;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.Executors;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

/** Finti Anthropic e OpenAI su HTTP vero: le prove controllano anche la forma delle richieste. Nessuna rete, nessun costo. */
final class FintiFornitori {

    static final JsonMapper JSON = JsonMapper.builder().build();

    final List<JsonNode> richieste = new CopyOnWriteArrayList<>();
    final HttpServer server;
    volatile String risposta = "VIRGILIO: Sono a casa.";
    volatile int stato = 200;

    FintiFornitori() {
        try {
            server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
        server.createContext("/v1/messages", x -> rispondi(x, Map.of("content", List.of(Map.of("type", "text", "text", risposta)),
                "usage", Map.of("input_tokens", 3000, "output_tokens", 90))));
        server.createContext("/v1/chat/completions", x -> rispondi(x, Map.of("choices", List.of(Map.of("message", Map.of("content", risposta))),
                "usage", Map.of("prompt_tokens", 2900, "completion_tokens", 80))));
        server.setExecutor(Executors.newVirtualThreadPerTaskExecutor());
        server.start();
    }

    String url() {
        return "http://127.0.0.1:" + server.getAddress().getPort();
    }

    private void rispondi(HttpExchange x, Object corpo) throws IOException {
        richieste.add(JSON.readTree(x.getRequestBody().readAllBytes()));
        byte[] b = (stato == 200 ? JSON.writeValueAsString(corpo) : "{\"error\":\"prova\"}").getBytes(StandardCharsets.UTF_8);
        x.getResponseHeaders().add("Content-Type", "application/json");
        x.sendResponseHeaders(stato, b.length);
        x.getResponseBody().write(b);
        x.close();
    }
}
