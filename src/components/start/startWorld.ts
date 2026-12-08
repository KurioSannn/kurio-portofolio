import * as THREE from "three";
import type { ThemeMode } from "@/types/scene";

const TAU = Math.PI * 2;
const rand = (i: number, c = 0) => { const x = Math.sin(i * 17.73 + c * 43.37) * 43258.145; return x - Math.floor(x); };
const smooth = (a: number, b: number, x: number) => THREE.MathUtils.smoothstep(x, a, b);
const WAVE = `float wave(vec2 p) { return sin(p.x*.18+p.y*.12+uTime*.26)*1.1 + sin(p.x*.34-p.y*.09-uTime*.19)*.55 + cos(p.y*.22+uTime*.2)*.4; }`;
const POINT_VERTEX = `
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
const POINT_FRAGMENT = `
 uniform vec3 uColor; uniform float uOpacity; uniform float uTime; uniform float uStars; uniform float uTravel; uniform float uWeather;
 varying float vDepth; varying float vSeed; varying vec2 vRadial;
 float crystal(vec2 p){
   float angle=atan(p.y,p.x);
   float axis=cos(angle*6.);
   float branch=smoothstep(.69,.96,axis);
   float rim=length(p)*(1.+.13*cos(angle*6.));
   float spine=branch*(1.-smoothstep(.51,.70,rim));
   float facets=smoothstep(.07,.13,rim)*(1.-smoothstep(.25,.36,rim));
   return max(spine*.9,facets*.64);
 }
 void main(){
 vec2 p=(gl_PointCoord-.5)*2.;
 float radiusSquared=dot(p,p);
 float shape=exp(-radiusSquared*4.)*(1.-smoothstep(.64,1.,radiusSquared));
 vec3 tone=uColor;
 if(uStars>.5){
   shape*=.84+.16*sin(uTime*1.2+vSeed*174.);
   if(vSeed>.951+.014*(1.-abs(uWeather))){
     vec2 axis=normalize(vRadial+vec2(.0001));
     float along=dot(p,axis),across=dot(p,vec2(-axis.y,axis.x));
     float flare=exp(-across*across*95.-along*along*3.)*(1.-smoothstep(.7,1.,abs(along)));
     vec2 center=vec2(along*(2.-uTravel*.65),across*2.);
     float core=exp(-dot(center,center)*7.);
     shape=max(core,flare*(.38+.48*uTravel));
     tone=mix(uColor,vec3(1.),.4);
     if(uWeather>.5){
       float spin=vSeed*91.+uTime*.25;
       vec2 rotated=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*p;
       float focus=smoothstep(.15,.65,uTravel);
       shape=mix(crystal(rotated)+.21*exp(-radiusSquared*3.),shape,focus*.75);
       tone=mix(vec3(.12,.39,.62),vec3(.87,.98,1.),clamp(core*.65+.23,0.,1.));
     }else if(uWeather<-.5){
       float tail=max(0.,p.y);
       float ember=exp(-p.x*p.x*27.-tail*tail*5.-max(0.,-p.y)*17.);
       shape=max(.75*shape,ember*(.74+.26*sin(uTime*2.6+vSeed*93.)));
       tone=mix(vec3(.77,.20,.016),vec3(1.,.81,.42),clamp(core*.82,0.,1.));
     }
   }else if(vSeed>.80){
     shape=exp(-radiusSquared*(2.9-uTravel*1.7))*(1.-smoothstep(.4,1.,radiusSquared))*.67;
   }
 }
 float alpha=shape*uOpacity*(.35+.65*vSeed)*exp(-max(0.,vDepth-40.)*.006);
 gl_FragColor=vec4(tone,alpha);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }
`;
const LINE_VERTEX = `uniform float uTime; uniform float uWave; varying float vDepth; varying float vDistance; ${WAVE}
 void main(){vec3 p=position; if(uWave>.5)p.y+=wave(p.xz);vec4 mv=modelViewMatrix*vec4(p,1.);vDepth=-mv.z;vDistance=p.z;gl_Position=projectionMatrix*mv;}`;
const LINE_FRAGMENT = `uniform vec3 uColor;uniform float uOpacity;uniform float uTime;uniform float uTravel;uniform float uPulse;varying float vDepth;varying float vDistance;
 void main(){float pulse=uPulse*smoothstep(.48,1.,cos(vDistance*.26+uTime*2.3));
 float opacity=uOpacity*exp(-max(0.,vDepth-20.)*.015);
 gl_FragColor=vec4(mix(uColor,vec3(1.),.35*pulse),opacity*(.68+pulse*(.44+.38*uTravel)));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`;
const SURFACE_VERTEX = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const DISK_FRAGMENT = `uniform vec3 uColor;uniform float uTime;uniform float uOpacity;varying vec2 vUv;
 void main(){vec2 p=(vUv-.5)*2.;float r=length(p),a=atan(p.y,p.x);if(r>1.||r<.17)discard;
 float bands=.5+.5*sin(r*290.+sin(a*9.+uTime*.17)*.65);
 float wisps=.65+.35*sin(a*7.-r*34.-uTime*.27);
 float ring=(r-.36)/.23;
 float innerEdge=smoothstep(.17,.21,r)*(1.-smoothstep(.22,.28,r));
 float knots=smoothstep(.44,.9,sin(a*3.+r*26.-uTime*.38));
 float alpha=exp(-ring*ring)*smoothstep(.17,.22,r)*(1.-smoothstep(.8,1.,r));
 vec3 color=mix(uColor,vec3(1.),bands*.43+knots*.18);
 gl_FragColor=vec4(color,(alpha*(.12+bands*.65)*wisps+innerEdge*.42)*uOpacity);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`;
const HALO_FRAGMENT = `uniform vec3 uColor;uniform float uOpacity;uniform float uTime;varying vec2 vUv;
 void main(){vec2 p=(vUv-.5)*2.;float r=length(p),a=atan(p.y,p.x);
 float rim=(r-.372)/.012, soft=(r-.39)/.082, outer=(r-.44)/.12;
 float arc=.7+.3*cos(a*2.+uTime*.24);
 float glow=exp(-rim*rim)*.76+exp(-soft*soft)*.42*arc+exp(-outer*outer)*.16;
 gl_FragColor=vec4(mix(uColor*1.3,vec3(1.),.32+arc*.16),glow*uOpacity);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`;
const TERRAIN_VERTEX = `uniform float uTime;varying float vHeight;varying float vDepth;varying vec2 vGround;${WAVE}
 void main(){vec3 p=position;vHeight=wave(p.xz);p.y+=vHeight;vGround=p.xz;vec4 mv=modelViewMatrix*vec4(p,1.);vDepth=-mv.z;gl_Position=projectionMatrix*mv;}`;
const TERRAIN_FRAGMENT = `uniform vec3 uColor;uniform float uOpacity;uniform float uTime;uniform float uWeather;varying float vHeight;varying float vDepth;varying vec2 vGround;
 void main(){float crest=smoothstep(-1.5,1.7,vHeight);
 float shimmer = max(0.,-uWeather)*sin(vGround.x*.37+vGround.y*.12-uTime*.71);
 float thread=.5+.5*sin(vGround.y*.35+vHeight*18.+shimmer*1.3);
 float ridge=smoothstep(.55,.95,crest)*smoothstep(.25,.85,sin(vGround.x*.17+vGround.y*.12));
 vec3 c=mix(uColor,vec3(1.),crest*.65+ridge*.23);float a=(.14+crest*.27+thread*.04+ridge*.16)*exp(-max(0.,vDepth-15.)*.018);
 gl_FragColor=vec4(c,a*uOpacity);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`;

const PLANET_VERTEX = `
 varying vec3 vSurface; varying vec3 vNormal; varying vec3 vView;
 void main(){
   vSurface=normalize(position);
   vec4 view=modelViewMatrix*vec4(position,1.);
   vView=-view.xyz;vNormal=normalMatrix*normal;
   gl_Position=projectionMatrix*view;
 }`;
const PLANET_FRAGMENT = `
 uniform vec3 uColor;uniform float uTime;uniform float uOpacity;uniform float uWeather;
 varying vec3 vSurface;varying vec3 vNormal;varying vec3 vView;
 void main(){
   vec3 n=normalize(vNormal),v=normalize(vView),p=normalize(vSurface);
   float longitude=atan(p.z,p.x),latitude=p.y;
   float circulation=longitude*3.+latitude*5.+uTime*.045;
   float band=sin(latitude*19.+sin(circulation)*.9);
   float wisps=sin(latitude*38.+sin(longitude*7.-uTime*.065)*1.3);
   float clouds=smoothstep(.16,.94,(band*.66+wisps*.34)*.5+.5);
   float sun=smoothstep(-.52,.75,dot(n,normalize(vec3(-.65,.7,.52))));
   float fresnel=pow(1.-clamp(dot(n,v),0.,1.),3.0);
   vec3 surface=mix(uColor*.22,uColor*1.25,sun);
   vec3 cloudColor=mix(vec3(.82,.94,1.),vec3(1.,.74,.39),max(0.,-uWeather));
   surface=mix(surface,cloudColor,clouds*(.13+.44*sun));
   surface+=mix(uColor,vec3(1.),.42)*fresnel*(.30+.55*sun);
   gl_FragColor=vec4(surface,uOpacity);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`;

const ORBIT_FRAGMENT = `
 uniform vec3 uColor; uniform float uOpacity; uniform float uTime; uniform float uTravel; uniform float uWeather;
 varying vec2 vUv;
 void main(){
   vec2 p=(vUv-.5)*2.;
   float r=length(p),angle=atan(p.y,p.x);
   if(r<.25||r>.94) discard;
   float orbit=sin(r*43.+sin(angle*4.+uTime*.28)*(.38+.24*max(0.,-uWeather)));
   float threads=.5+.5*cos(r*191.+sin(angle*3.-uTime*.09));
   float edge=smoothstep(.25,.32,r)*(1.-smoothstep(.60,.92,r));
   float highlight=.60+.40*cos(angle+uTime*.12);
   float arcs=.38+.62*smoothstep(.04,.95,orbit);
   vec3 color=mix(uColor,vec3(.98,.98,1.),highlight*(.18+.25*threads));
   gl_FragColor=vec4(color,edge*arcs*(.15+threads*.85)*highlight*uOpacity*(1.+.22*uTravel));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`;

export function createStartWorld() {
 const scene=new THREE.Scene();
 const opening = new THREE.Group();
 scene.add(opening);
 const resources: {dispose:()=>void}[]=[];
 const time={value:0}, color={value:new THREE.Color()}, ratio={value:1}, cameraZ={value:22};
 const travel={value:0}, weather={value:0};
 const layers:{object:THREE.Object3D; stage:number; opacity:number; material:THREE.ShaderMaterial}[]=[];
 function geometry(values:number[]){const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(values,3));resources.push(g);return g;}
 function shader(vertex: string, fragment: string, wave = 0, scale = 400, follow = 0) {
  const material = new THREE.ShaderMaterial({
   vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false,
   uniforms: {
    uTime: time, uColor: color, uOpacity: { value: 1 }, uTravel: travel, uWeather: weather,
    uWave: { value: wave }, uPulse: { value: 0 }, uStars: { value: follow },
    uPointScale: { value: scale }, uFollow: { value: follow }, uCameraZ: cameraZ, uPixelRatio: ratio,
   },
  });
  resources.push(material);
  return material;
 }
 function points(values:number[],sizes:number[],stage:number,opacity:number,scale=400,wave=0,follow=0){
  const g=geometry(values);g.setAttribute("aSize",new THREE.Float32BufferAttribute(sizes,1));g.setAttribute("aSeed",new THREE.Float32BufferAttribute(sizes.map((_,i)=>rand(i,12)),1));
  const m=shader(POINT_VERTEX,POINT_FRAGMENT,wave,scale,follow);const object=new THREE.Points(g,m);object.frustumCulled=false;(stage<=0?opening:scene).add(object);layers.push({object,stage,opacity,material:m});return object;
 }
 function lines(values:number[],stage:number,opacity:number,wave=0){const m=shader(LINE_VERTEX,LINE_FRAGMENT,wave);m.uniforms.uPulse.value=stage===3||stage===4?1:0;const object=new THREE.LineSegments(geometry(values),m);object.frustumCulled=false;(stage<=0?opening:scene).add(object);layers.push({object,stage,opacity,material:m});return object;}
 function surface(size:number,fragment:string,stage:number,opacity:number){const g=new THREE.PlaneGeometry(size,size);resources.push(g);const m=shader(SURFACE_VERTEX,fragment);m.side=THREE.DoubleSide;const object=new THREE.Mesh(g,m);scene.add(object);layers.push({object,stage,opacity,material:m});return object;}
 // A continuous world, spaced along the camera's forward journey.
 const stars:number[]=[],starSizes:number[]=[];
 for(let i=0;i<3800;i++){stars.push((rand(i,1)-.5)*170,(rand(i,2)-.5)*110,(rand(i,3)-.5)*220);starSizes.push(.08+rand(i,4)*.16);}
 const starField=points(stars,starSizes,-1,.42,350,0,1);
 const terrain:number[]=[],terrainSizes:number[]=[],grid:number[]=[];
 const nx=54,nz=88;
 for(let z=0;z<=nz;z++)for(let x=0;x<=nx;x++){
  const px=(x/nx-.5)*130,pz=30-z/nz*210;terrain.push(px,-2.3,pz);terrainSizes.push(.09+rand(x+z*nx)*.08);
  if(x<nx)grid.push(px,-2.3,pz,px+130/nx,-2.3,pz);
  if(z<nz&&x%3===0)grid.push(px,-2.3,pz,px,-2.3,pz-210/nz);
 }
 points(terrain,terrainSizes,0,.55,400,1);lines(grid,0,.10,1);
 const terrainGeometry=geometry(terrain);const terrainIndices:number[]=[];
 for(let z=0;z<nz;z++)for(let x=0;x<nx;x++){const a=z*(nx+1)+x,b=a+nx+1;terrainIndices.push(a,b,a+1,a+1,b,b+1);}
 terrainGeometry.setIndex(terrainIndices);
 const terrainMaterial=shader(TERRAIN_VERTEX,TERRAIN_FRAGMENT);terrainMaterial.side=THREE.DoubleSide;
 const terrainSurface=new THREE.Mesh(terrainGeometry,terrainMaterial);terrainSurface.renderOrder=-1;terrainSurface.frustumCulled=false;opening.add(terrainSurface);
 layers.push({object:terrainSurface,stage:0,opacity:.42,material:terrainMaterial});
 const galaxy:number[]=[],galaxySizes:number[]=[],galaxyHaze:number[]=[],hazeSizes:number[]=[];
 for(let i=0;i<11200;i++){
  const r=.5+Math.pow(rand(i,1),.65)*23,a=r*.30+(i%4)*Math.PI/2+(rand(i,2)-.5)*(.18+r*.018);
  galaxy.push(Math.cos(a)*r,(rand(i,3)-.5)*(.4+(1-r/24)*1.7),Math.sin(a)*r);
  galaxySizes.push(.06+rand(i,4)*.19);
 }
 for(let i=0;i<220;i++){const r=rand(i,5)*21,a=r*.3+i%4*Math.PI/2;galaxyHaze.push(Math.cos(a)*r,(rand(i,6)-.5)*1.2,Math.sin(a)*r);hazeSizes.push(4+rand(i,7)*5);}
 const galaxyField = points(galaxy,galaxySizes,1,.73,440);
 const galaxyGlow = points(galaxyHaze,hazeSizes,1,.06,700);
 galaxyField.position.z = galaxyGlow.position.z = -70;
 const coreGeometry=new THREE.SphereGeometry(5,48,32);resources.push(coreGeometry);
 const coreMaterial=new THREE.MeshBasicMaterial({color:0x07111d});resources.push(coreMaterial);
 const core=new THREE.Mesh(coreGeometry,coreMaterial);core.position.set(0,0,-145);scene.add(core);
 const coreWireBase=new THREE.IcosahedronGeometry(5.1,3);resources.push(coreWireBase);
 const wireGeometry=new THREE.WireframeGeometry(coreWireBase);resources.push(wireGeometry);
 const wireMaterial=new THREE.LineBasicMaterial({color:0x8bcaf5,transparent:true,opacity:.18});resources.push(wireMaterial);
 const wire=new THREE.LineSegments(wireGeometry,wireMaterial);wire.position.copy(core.position);scene.add(wire);
 const disk=surface(58,DISK_FRAGMENT,2,.64);disk.rotation.x=-Math.PI/2;disk.position.z=-145;
 const halo=surface(28,HALO_FRAGMENT,2,.68);halo.position.z=-145.2;
 const tunnel:number[]=[];const rings=105,segments=88;
 function tube(z:number,a:number){const r=7.4+Math.sin(z*.13)*.55;return [Math.cos(a+z*.045)*r,Math.sin(a+z*.045)*r,z];}
 for(let j=0;j<rings;j++){const z=-170-j*1.12;for(let k=0;k<segments;k++)tunnel.push(...tube(z,k/segments*TAU),...tube(z,(k+1)/segments*TAU));}
 for(let k=0;k<58;k++)for(let j=0;j<rings-1;j++)tunnel.push(...tube(-170-j*1.12,k/58*TAU),...tube(-170-(j+1)*1.12,k/58*TAU));
 lines(tunnel,3,.29);
 const cubes:number[]=[];
 for(const size of [8,14,22,32,44,58]){
  const v=Array.from({length:8},(_,i)=>[(i&1?1:-1)*size/2,(i&2?1:-1)*size/2,-325+(i&4?1:-1)*size/2]);
  for(let i=0;i<8;i++)for(const bit of [1,2,4])if(!(i&bit))cubes.push(...v[i],...v[i|bit]);
 }
 lines(cubes,4,.31);
 const nebula:number[]=[],nebulaSizes:number[]=[],cloud:number[]=[],cloudSizes:number[]=[];
 for(let i=0;i<4700;i++){nebula.push((rand(i,1)-.5)*95,(rand(i,2)-.5)*65,-410+(rand(i,3)-.5)*70);nebulaSizes.push(.08+rand(i,4)*.28);}
 for(let i=0;i<110;i++){cloud.push((rand(i,5)-.5)*55,(rand(i,6)-.5)*24,-410+(rand(i,7)-.5)*45);cloudSizes.push(6+rand(i,8)*9);}
 points(nebula,nebulaSizes,5,.48,370);points(cloud,cloudSizes,5,.035,800);
 const planetGeometry=new THREE.SphereGeometry(6.2,48,32);resources.push(planetGeometry);
 const planetMaterial=shader(PLANET_VERTEX,PLANET_FRAGMENT);
 planetMaterial.uniforms.uColor = { value: new THREE.Color() };
 const planet=new THREE.Mesh(planetGeometry,planetMaterial);planet.position.set(0,-1,-470);scene.add(planet);
 const orbit = surface(49,ORBIT_FRAGMENT,6,.60);
 orbit.rotation.set(-Math.PI/2+.30,.15,.18);
 orbit.position.copy(planet.position);
 const planetHalo = surface(33.7,HALO_FRAGMENT,6,.36);
 planetHalo.position.copy(planet.position);
 planetHalo.position.z -= .4;
 const cameraCurve=new THREE.CatmullRomCurve3([
  new THREE.Vector3(0,4.2,22),new THREE.Vector3(5,20,-36),new THREE.Vector3(-5,5,-111),
  new THREE.Vector3(0,0,-207),new THREE.Vector3(0,0,-295),new THREE.Vector3(4,4,-374),new THREE.Vector3(0,4,-433),
 ]);
 const lookCurve=new THREE.CatmullRomCurve3([
  new THREE.Vector3(0,-1,-28),new THREE.Vector3(0,0,-70),new THREE.Vector3(0,0,-145),
  new THREE.Vector3(0,0,-252),new THREE.Vector3(0,0,-331),new THREE.Vector3(0,0,-410),new THREE.Vector3(0,-1,-470),
 ]);
 function update(phase:number,elapsed:number,theme:ThemeMode,z:number,pixelRatio:number,compact:boolean,scrollEnergy:number,finaleBlend:number){
  time.value=elapsed;cameraZ.value=z;ratio.value=pixelRatio;travel.value=scrollEnergy;
  const night=theme==="kosmik",warm=theme==="light";
  weather.value=warm?-1:night?0:1;
  color.value.set(warm?"#c38036":night?"#b7d8f3":"#4d98cf");
  const weights=[1-smooth(.05,.9,phase),smooth(.12,.95,phase)*(1-smooth(1.15,1.75,phase)),smooth(1.4,1.95,phase)*(1-smooth(2.55,3.05,phase)),smooth(2.3,2.95,phase)*(1-smooth(3.6,4.15,phase)),smooth(3.45,4.0,phase)*(1-smooth(4.55,5.05,phase)),smooth(4.45,5,phase)*(1-smooth(5.45,6,phase)),smooth(5.1,5.95,phase)];
  weights[6] *= 1 - finaleBlend;
  layers.forEach(({object,stage,material,opacity})=>{const weight=stage<0?1:weights[stage];object.visible=weight>.002;material.uniforms.uOpacity.value=opacity*weight*(night?1:.85);});
  starField.geometry.setDrawRange(0,compact?1900:3800);
  galaxyField.geometry.setDrawRange(0,compact?6000:11200);
  galaxyField.rotation.y = galaxyGlow.rotation.y = elapsed * .013 + phase * .16;
  core.visible=wire.visible=weights[2]>.005;coreMaterial.transparent=weights[2]<.98;coreMaterial.opacity=weights[2];wireMaterial.opacity=weights[2]*.18;
  const blackHoleScale = compact ? .94 : 1.8;
  core.scale.setScalar(blackHoleScale);
  wire.scale.setScalar(blackHoleScale);
  disk.scale.setScalar(blackHoleScale);
  halo.scale.setScalar(blackHoleScale);
  planet.visible=weights[6]>.005;
  planetMaterial.uniforms.uOpacity.value=weights[6];
  planetMaterial.depthWrite=weights[6]>.96;
  planetMaterial.uniforms.uColor.value.set(warm?"#be6627":night?"#2b638c":"#4a86b5");
  planet.rotation.y=elapsed*.04+phase*.2;
  const planetScale = compact ? .68 : .98;
  planet.scale.setScalar(planetScale);
  planetHalo.scale.setScalar(planetScale);
  orbit.scale.setScalar(planetScale);
 }
 return {scene,opening,cameraCurve,lookCurve,moon:planet,update,dispose(){resources.forEach((r)=>r.dispose());scene.clear();}};
}
