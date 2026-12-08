import * as THREE from "three";

export const TAU = Math.PI * 2;
export const rand = (i: number, c = 0) => { const x = Math.sin(i * 17.73 + c * 43.37) * 43258.145; return x - Math.floor(x); };
export const smooth = (a: number, b: number, x: number) => THREE.MathUtils.smoothstep(x, a, b);
export const WAVE = `float wave(vec2 p) { return sin(p.x*.18+p.y*.12+uTime*.26)*1.1 + sin(p.x*.34-p.y*.09-uTime*.19)*.55 + cos(p.y*.22+uTime*.2)*.4; }`;
export const POINT_VERTEX = `
 attribute float aSize; attribute float aSeed;
 uniform float uTime; uniform float uWave; uniform float uFollow; uniform float uCameraZ; uniform float uPixelRatio; uniform float uPointScale;
 uniform float uTravel; uniform float uStars; uniform float uWeather;
 varying float vDepth; varying float vSeed; varying vec2 vRadial;
 ${WAVE}
 void main(){ vec3 p=position; if(uWave>.5)p.y+=wave(p.xz);
 if(uFollow>.5){
   p.z=mod(p.z-uCameraZ+110.,220.)-110.+uCameraZ;
   float fleck=step(.951,aSeed);
   p.y=mod(p.y+55.+uTime*(aSeed*.18+.08)*-uWeather*fleck,110.)-55.;
   p.x+=sin(uTime*.28+aSeed*81.)*fleck*uWeather;
 }
 vec4 mv=modelViewMatrix*vec4(p,1.); vDepth=-mv.z; vSeed=aSeed;
 gl_Position=projectionMatrix*mv;
 vRadial=normalize(gl_Position.xy+vec2(.0001));
 float flare=uStars*step(.951+.014*(1.-abs(uWeather)),aSeed);
 float fleckScale=1.+uTravel*2.5+abs(uWeather)*(4.+2.*sin(aSeed*123.));
 float defocus=uStars*smoothstep(.80,.95,aSeed)*(1.-smoothstep(.95,.97,aSeed))*(1.+2.*uTravel);
 gl_PointSize=clamp(aSize*uPointScale*uPixelRatio/max(1.,-mv.z)*(1.+flare*fleckScale+defocus),1.,uStars>.5?26.:180.); }
`;
