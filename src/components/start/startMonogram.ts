import * as THREE from "three";
import { createKurioKExtrudeGeometry } from "@/components/three/kurioKShape";
const METAL_VERTEX = `
  varying vec3 vNormalWorld; varying vec3 vWorldPosition; varying vec3 vLocal;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPosition = world.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vLocal = position;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;
const METAL_FRAGMENT = `
  uniform vec3 uTint;
  uniform vec3 uDeep;
  uniform float uSweep;
  uniform float uOpacity;
  varying vec3 vNormalWorld; varying vec3 vWorldPosition; varying vec3 vLocal;
  float softbox(float offset) { return exp(-offset * offset); }
  void main() {
    vec3 n = normalize(vNormalWorld), v = normalize(cameraPosition - vWorldPosition);
    vec3 r = reflect(-v, n);
    float grain = fract(sin(dot(vLocal.xy * 180.0, vec2(12.9898, 78.233))) * 43758.5453);
    float facing = clamp(abs(dot(n, v)), 0.0, 1.0);
    float fresnel = pow(1.0 - facing, 3.0);
    float windowLight = pow(max(dot(r, normalize(vec3(-.6, .8, 1.0))), 0.0), 7.0);
    float strip = softbox((r.x - .28) / .14) * (.65 + .35 * max(r.y, 0.0));
    float edgeLight = softbox((r.x - .72) / .08);
    float shade = smoothstep(-.55, .52, r.y + .32 * r.x);
    vec3 body = mix(uDeep, uTint, .16 + .6 * shade);
    vec3 color = body * (.45 + .24 * abs(n.y)) + uTint * (windowLight * 1.2 + strip * .8);
    float sweep = -.98 + uSweep * 1.96;
    float reflection = 1.0 - smoothstep(.02, .20, abs(r.x + .42 * r.y - sweep));
    float edge = smoothstep(.12, .75, fresnel);
    vec3 rim = mix(uTint, vec3(1.0), .72);
    color += rim * (edgeLight * .75 + fresnel * .23 + edge * reflection * .56);
    color += uTint * reflection * .12;
    color *= .975 + grain * .045;
    gl_FragColor = vec4(color, uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createStartMonogram() {
  const geometry = createKurioKExtrudeGeometry();
  geometry.scale(1, 1, 1.18);
  const material = new THREE.ShaderMaterial({
    vertexShader: METAL_VERTEX,
    fragmentShader: METAL_FRAGMENT,
    uniforms: {
      uTint: { value: new THREE.Color() },
      uDeep: { value: new THREE.Color() },
      uSweep: { value: .5 },
      uOpacity: { value: 1 },
    },
  });
  return new THREE.Mesh(geometry, material);
}
