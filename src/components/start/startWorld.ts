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
export const POINT_FRAGMENT = `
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
export const LINE_VERTEX = `uniform float uTime; uniform float uWave; varying float vDepth; varying float vDistance; ${WAVE}
 void main(){vec3 p=position; if(uWave>.5)p.y+=wave(p.xz);vec4 mv=modelViewMatrix*vec4(p,1.);vDepth=-mv.z;vDistance=p.z;gl_Position=projectionMatrix*mv;}`;
export const LINE_FRAGMENT = `uniform vec3 uColor;uniform float uOpacity;uniform float uTime;uniform float uTravel;uniform float uPulse;varying float vDepth;varying float vDistance;
 void main(){float pulse=uPulse*smoothstep(.48,1.,cos(vDistance*.26+uTime*2.3));
 float opacity=uOpacity*exp(-max(0.,vDepth-20.)*.015);
 gl_FragColor=vec4(mix(uColor,vec3(1.),.35*pulse),opacity*(.68+pulse*(.44+.38*uTravel)));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`;
export const SURFACE_VERTEX = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const DISK_FRAGMENT = `uniform vec3 uColor;uniform float uTime;uniform float uOpacity;varying vec2 vUv;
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
export const HALO_FRAGMENT = `uniform vec3 uColor;uniform float uOpacity;uniform float uTime;varying vec2 vUv;
 void main(){vec2 p=(vUv-.5)*2.;float r=length(p),a=atan(p.y,p.x);
 float rim=(r-.372)/.012, soft=(r-.39)/.082, outer=(r-.44)/.12;
 float arc=.7+.3*cos(a*2.+uTime*.24);
 float glow=exp(-rim*rim)*.76+exp(-soft*soft)*.42*arc+exp(-outer*outer)*.16;
 gl_FragColor=vec4(mix(uColor*1.3,vec3(1.),.32+arc*.16),glow*uOpacity);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`;
export const TERRAIN_VERTEX = `uniform float uTime;varying float vHeight;varying float vDepth;varying vec2 vGround;${WAVE}
 void main(){vec3 p=position;vHeight=wave(p.xz);p.y+=vHeight;vGround=p.xz;vec4 mv=modelViewMatrix*vec4(p,1.);vDepth=-mv.z;gl_Position=projectionMatrix*mv;}`;
export const TERRAIN_FRAGMENT = `uniform vec3 uColor;uniform float uOpacity;uniform float uTime;uniform float uWeather;varying float vHeight;varying float vDepth;varying vec2 vGround;
 void main(){float crest=smoothstep(-1.5,1.7,vHeight);
 float shimmer = max(0.,-uWeather)*sin(vGround.x*.37+vGround.y*.12-uTime*.71);
 float thread=.5+.5*sin(vGround.y*.35+vHeight*18.+shimmer*1.3);
 float ridge=smoothstep(.55,.95,crest)*smoothstep(.25,.85,sin(vGround.x*.17+vGround.y*.12));
 vec3 c=mix(uColor,vec3(1.),crest*.65+ridge*.23);float a=(.14+crest*.27+thread*.04+ridge*.16)*exp(-max(0.,vDepth-15.)*.018);
 gl_FragColor=vec4(c,a*uOpacity);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`;

export const PLANET_VERTEX = `
 varying vec3 vSurface; varying vec3 vNormal; varying vec3 vView;
 void main(){
   vSurface=normalize(position);
   vec4 view=modelViewMatrix*vec4(position,1.);
   vView=-view.xyz;vNormal=normalMatrix*normal;
   gl_Position=projectionMatrix*view;
 }`;
export const PLANET_FRAGMENT = `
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

export const ORBIT_FRAGMENT = `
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

