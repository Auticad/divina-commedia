import { Color, DoubleSide, ShaderMaterial, Vector3 } from 'three'

export const INCHIOSTRO = '#33271b'
/** Da dove viene la luce, in coordinate del mondo: non ruota quando la mappa si capovolge. */
const LUCE = new Vector3(-0.45, 0.75, 0.62).normalize()

/**
 * Il materiale dell'atlante: una tinta d'acquerello e un tratteggio a inchiostro che si ingrossa in ombra.
 * La distanza tra le linee si adatta allo zoom, come se la tavola fosse incisa a ogni scala.
 */
export function incisione(tinta: string, opzioni: { trama?: 'contorno' | 'obliqua' | 'nessuna'; forza?: number; opacita?: number; luce?: number } = {}): ShaderMaterial {
  const { trama = 'contorno', forza = 0.62, opacita = 1, luce = 0 } = opzioni
  return new ShaderMaterial({
    side: DoubleSide,
    transparent: opacita < 1,
    depthWrite: opacita === 1,
    uniforms: {
      uTinta: { value: new Color(tinta) },
      uInchiostro: { value: new Color(INCHIOSTRO) },
      uLuce: { value: LUCE },
      uTrama: { value: trama === 'contorno' ? 0 : trama === 'obliqua' ? 1 : 2 },
      uForza: { value: forza },
      uOpacita: { value: opacita },
      uChiaro: { value: luce },
    },
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vP;
      #ifdef USE_INSTANCING_COLOR
      varying vec3 vTinta;
      #endif
      void main() {
        vec4 p = vec4(position, 1.0); vec3 n = normal;
        #ifdef USE_INSTANCING
          p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vTinta = instanceColor;
        #endif
        vP = p.xyz; vN = normalize(mat3(modelMatrix) * n);
        gl_Position = projectionMatrix * modelViewMatrix * p;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uTinta, uInchiostro, uLuce; uniform float uForza, uOpacita, uChiaro; uniform int uTrama;
      varying vec3 vN; varying vec3 vP;
      #ifdef USE_INSTANCING_COLOR
      varying vec3 vTinta;
      #endif
      float linea(float c, float spessore) {
        float d = abs(fract(c) - 0.5); float a = fwidth(c);
        return 1.0 - smoothstep(spessore * 0.5 - a, spessore * 0.5 + a, 0.5 - d);
      }
      void main() {
        vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
        float tono = clamp(dot(n, uLuce) * 0.5 + 0.5, 0.0, 1.0);
        tono = mix(tono, 1.0, uChiaro);
        vec3 base = uTinta;
        #ifdef USE_INSTANCING_COLOR
          base *= vTinta;
        #endif
        vec3 colore = base * (0.74 + 0.32 * tono);
        if (uTrama < 2) {
          float c = uTrama == 0 ? vP.y + 0.62 * length(vP.xz) : (vP.x + vP.y) * 0.7071;
          float w = max(fwidth(c), 1e-6);
          float lod = log2(w * 4.2); float b = floor(lod); float f = lod - b;
          float p = exp2(b + 1.0);
          float s = uTrama == 1 ? 0.16 : (1.0 - tono) * 0.62 + 0.05;
          float fitta = linea(c / p, s) * (1.0 - f); float rada = linea(c / (2.0 * p), s);
          colore = mix(colore, uInchiostro, clamp(max(fitta, rada), 0.0, 1.0) * uForza * (0.35 + 0.65 * (1.0 - tono)));
        }
        gl_FragColor = vec4(colore, uOpacita);
        #include <colorspace_fragment>
      }`,
  })
}
