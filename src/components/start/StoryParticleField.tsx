"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { computeBlackHoleLayout, HOME_CAMERA_FOV } from "@/components/three/kurioBlackHoleLayout";
import { createKurioBlackHoleModel, HORIZON_RADIUS, resolveThemeWeights } from "@/components/three/kurioBlackHoleModel";
import { KURIO_K_SVG_PATH } from "@/lib/kurioMark";
import type { ThemeMode } from "@/types/scene";
import type { HomeEntry } from "./StartExperience";
import { LAST_CHAPTER } from "./startChapters";
import type { JourneyFrame } from "./useJourneyTimeline";
import { createStartWorld } from "./startWorld";
import { createStartMonogram } from "./startMonogram";
import styles from "./StartExperience.module.css";

const CONTACT_CHAPTER = LAST_CHAPTER - 1;
const WORLD_STOPS = [0, 1, 2, 3.7, 5, 6, 6];
const ROTATION_X = [.04, .32, 1.05, -.28, .3, .04];
const ROTATION_Y = [.16, 1.05, 2.6, 4.1, 5.35, Math.PI * 2 + .16];
const ROTATION_Z = [0, -.25, .18, -.22, .15, 0];
const STORY_FOV = [55, 53, 52, 69, 55, 54, 52];
const DESKTOP_X = [.5, .53, .72, .5, .5, .53, .72];
const DESKTOP_Y = [.5, .5, .5, .5, .5, .5, .56];
const MOBILE_X = [.5, .5, .61, .5, .5, .53, .64];
const MOBILE_Y = [.5, .46, .35, .5, .5, .48, .33];
const sample = (values: number[], position: number) => { const index = Math.min(values.length - 1, Math.floor(position)); return THREE.MathUtils.lerp(values[index], values[Math.min(values.length - 1, index + 1)], position - index); };

export function StoryParticleField({ entry, timeline, reducedMotion, theme }: {
 entry: HomeEntry | null;
 timeline: RefObject<JourneyFrame>;
 reducedMotion: boolean;
 theme: ThemeMode;
}) {
 const hostRef = useRef<HTMLDivElement>(null);
 const preferences = useRef({entry,reducedMotion,theme});
 useEffect(()=>{preferences.current={entry,reducedMotion,theme};},[entry,reducedMotion,theme]);
 useEffect(()=>{
  const host=hostRef.current;if(!host)return;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});}
  catch{host.dataset.sceneFallback="true";host.dataset.sceneReady="true";return;}
  renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.autoClear=false;
  host.prepend(renderer.domElement);
  const world=createStartWorld();
  const camera=new THREE.PerspectiveCamera(55,1,.1,300);
  const look=new THREE.Vector3();
  const markScene=new THREE.Scene();
  const markCamera=new THREE.OrthographicCamera(-5,5,5,-5,.1,40);markCamera.position.z=12;
  const mark=createStartMonogram();markScene.add(mark);
  const finaleWeights = new THREE.Vector3();
  let finale: ReturnType<typeof createKurioBlackHoleModel> | null = null;
  let finaleReadyAt = Infinity;
  const finaleGroup = new THREE.Group();
  world.scene.add(finaleGroup);
  const desktopPath=new THREE.CatmullRomCurve3([
   new THREE.Vector3(.5,.35,.29),new THREE.Vector3(.74,.22,.25),new THREE.Vector3(.27,.33,.22),
   new THREE.Vector3(.26,.30,.23),new THREE.Vector3(.77,.25,.27),new THREE.Vector3(.70,.24,.18),
  ]);
  const mobilePath=new THREE.CatmullRomCurve3([
   new THREE.Vector3(.5,.31,.26),new THREE.Vector3(.76,.24,.18),new THREE.Vector3(.24,.22,.16),
   new THREE.Vector3(.76,.25,.17),new THREE.Vector3(.25,.24,.18),new THREE.Vector3(.22,.25,.14),
  ]);
  const markPose=new THREE.Vector3();
  const moonProjection = new THREE.Vector3();
  const moonAnchor = new THREE.Vector3();
  let width=1,height=1,compact=false,frame=0,ready=false,disposed=false,lost=false,dirty=true,last=0,elapsed=0,lastPosition=-1,lastTheme="",lastReduced=false;
  let homeLayout = computeBlackHoleLayout(1280, 800);
  let scrollEnergy = 0;
  let interruptPreparation: (() => void) | undefined;
  let lastView: { x: number; y: number; fov: number } | undefined;
  let lastBuffer: { width: number; height: number; scale: number } | undefined;
  let contextGeneration = 0;

  function prepareFinale() {
   if (disposed || lost) return;
   if (timeline.current.flight > .02) {
    scheduleFinale();
    return;
   }
   if (!finale) {
    resolveThemeWeights(preferences.current.theme, finaleWeights);
    finale = createKurioBlackHoleModel(finaleWeights, renderer.getPixelRatio());
    finaleGroup.add(finale.stageGroup, finale.kGroup);
   }
   const generation = contextGeneration;
   void renderer.compileAsync(world.scene, camera).then(() => {
    if (disposed || generation !== contextGeneration) return;
    finaleReadyAt = performance.now();
    dirty = true;
   }).catch(() => {
    if (!disposed && generation === contextGeneration) {
     // Keep the projected moon visible if the optional finale material cannot load.
     finaleReadyAt = Infinity;
    }
   });
  }

  function scheduleFinale() {
   if (typeof window.requestIdleCallback === "function") {
    const idle = window.requestIdleCallback(prepareFinale, { timeout: 650 });
    interruptPreparation = () => window.cancelIdleCallback(idle);
   } else {
    const timer = window.setTimeout(prepareFinale, 180);
    interruptPreparation = () => window.clearTimeout(timer);
   }
  }

  const pointer={x:0,y:0,tx:0,ty:0};
  const resize = () => {
   const rect = host.getBoundingClientRect();
   width = Math.max(1, Math.round(rect.width));
   height = Math.max(1, Math.round(rect.height));
   compact = width < 768;
   homeLayout = computeBlackHoleLayout(width, height);
   const pixelBudget = compact ? 300_000 : 920_000;
   const renderScale = Math.min(devicePixelRatio || 1, 1.15, Math.sqrt(pixelBudget / (width * height)));
   if (lastBuffer?.width === width && lastBuffer.height === height && lastBuffer.scale === renderScale) return;
   renderer.setDrawingBufferSize(width, height, renderScale);
   lastBuffer = { width, height, scale: renderScale };
   camera.aspect = width / height;
   markCamera.left = -5 * width / height;
   markCamera.right = 5 * width / height;
   markCamera.updateProjectionMatrix();
   dirty = true;
  };
  const observer=new ResizeObserver(resize);observer.observe(host);resize();
  const onPointer=(event:PointerEvent)=>{pointer.tx=event.clientX/innerWidth*2-1;pointer.ty=event.clientY/innerHeight*2-1;};
  const render=(now:number)=>{
   if(disposed||lost)return;frame=requestAnimationFrame(render);const dt=last?Math.min((now-last)/1000,.05):.016;last=now;
   if(document.hidden||!ready)return;
   const prefs=preferences.current,story=timeline.current,position=story.position;
   if(prefs.reducedMotion&&!dirty&&position===lastPosition&&prefs.theme===lastTheme&&lastReduced===prefs.reducedMotion)return;
   if (prefs.theme !== lastTheme) resolveThemeWeights(prefs.theme, finaleWeights);
   if(!prefs.reducedMotion)elapsed+=dt;
   const t=1-Math.exp(-dt*6);pointer.x+=((prefs.reducedMotion?0:pointer.tx)-pointer.x)*t;pointer.y+=((prefs.reducedMotion?0:pointer.ty)-pointer.y)*t;
   const scrollSpeed = lastPosition < 0 ? 0 : Math.abs(position - lastPosition) / Math.max(.008, dt);
   scrollEnergy = prefs.reducedMotion ? 0 : THREE.MathUtils.lerp(scrollEnergy, Math.min(1, scrollSpeed * .6), t);
   const worldPosition = sample(WORLD_STOPS, position);
   const arrival = Math.max(0, worldPosition - 5);
   const closing = Math.max(0, position - CONTACT_CHAPTER);
   const travel = prefs.entry?.duration && !prefs.reducedMotion
    ? THREE.MathUtils.smoothstep(now, prefs.entry.startedAt, prefs.entry.startedAt + prefs.entry.duration)
    : 0;
   const finaleAvailable = now >= finaleReadyAt;
   const reveal = !finaleAvailable ? 0 : prefs.reducedMotion ? 1 : THREE.MathUtils.smoothstep(now, finaleReadyAt, finaleReadyAt + 160);
   const finaleBlend = THREE.MathUtils.smoothstep(closing, .10, .94) * reveal;
   const docked = THREE.MathUtils.smoothstep(position, CONTACT_CHAPTER - .72, CONTACT_CHAPTER);
   const phase = prefs.reducedMotion ? Math.round(worldPosition) : worldPosition + .72 * arrival * arrival * (1 - arrival);
   world.cameraCurve.getPoint(phase/6,camera.position);world.lookCurve.getPoint(phase/6,look);
   const sway = (1 - story.flight) * (1 - docked);
   camera.position.x+=pointer.x*.5*sway;camera.position.y+=pointer.y*.25*sway;camera.lookAt(look);
   if(!prefs.reducedMotion)camera.rotateZ(Math.sin(Math.PI*Math.max(0,Math.min(1,phase-2)))*.055);
   const storyFov = sample(STORY_FOV, phase) + closing * 5;
   const fov = THREE.MathUtils.lerp(storyFov, HOME_CAMERA_FOV, travel);
   const centerX = THREE.MathUtils.lerp(sample(compact ? MOBILE_X : DESKTOP_X, phase), .5, closing);
   const centerY = THREE.MathUtils.lerp(sample(compact ? MOBILE_Y : DESKTOP_Y, phase), .34, closing);
   const viewX = THREE.MathUtils.lerp(width * centerX, homeLayout.centerX, travel);
   const viewY = THREE.MathUtils.lerp(height * centerY, homeLayout.centerY, travel);
   if (dirty || !lastView || lastView.x !== viewX || lastView.y !== viewY || lastView.fov !== fov) {
    camera.fov = fov;
    camera.setViewOffset(width, height, width * .5 - viewX, height * .5 - viewY, width, height);
    lastView = { x: viewX, y: viewY, fov };
   }
   world.update(phase,prefs.reducedMotion?0:elapsed,prefs.theme,camera.position.z,renderer.getPixelRatio(),compact,scrollEnergy,finaleBlend);
   finaleGroup.visible = finaleBlend > .002;
   if (finale && finaleGroup.visible) {
    finaleGroup.position.copy(world.moon.position);
    const distance = camera.position.distanceTo(finaleGroup.position);
    const stageScale = world.moon.geometry.parameters.radius * world.moon.scale.x / HORIZON_RADIUS;
    const scale = THREE.MathUtils.lerp(stageScale, distance / homeLayout.cameraZ, travel);
    finaleGroup.quaternion.copy(camera.quaternion);
    const bank = Math.sin(travel * Math.PI);
    finaleGroup.rotateZ(-bank * .09);
    finaleGroup.scale.setScalar(scale);
    const radius = HORIZON_RADIUS * scale;
    const apparentDiameter = 2 * HORIZON_RADIUS / Math.sqrt(1 - (radius / distance) ** 2);
    // Match the home scene's perspective, where the K covers 56% of the horizon.
    finale.kGroup.position.z = (distance / scale) * (1 - finale.markHeight / (apparentDiameter * .56));
    const time = prefs.reducedMotion ? 0 : elapsed;
    finale.kGroup.position.y = Math.sin(time * 1.4) * .028;
    const tilt = prefs.reducedMotion ? .08 : .06 + Math.cos(time * .56) * .06;
    const spin = prefs.reducedMotion ? -.12 : -.10 + Math.sin(time * .72) * .14;
    finale.kGroup.rotation.set(tilt + bank * .13, spin + travel * Math.PI * 2, 0);
    finale.wireMesh.rotation.y = time * .14;
    finale.wireMesh.rotation.x = Math.sin(time * .19) * .14;
    finale.photonCollarContour.rotation.z = time * .09;
    const icyDrift = prefs.theme === "light-blue" ? time : 0;
    finale.particles.rotation.z = time * .18 + icyDrift * .13;
    finale.lensingParticles.rotation.z = time * .04 + icyDrift * .12;
    finale.diskMat.uniforms.uTime.value = time;
    finale.haloMat.uniforms.uTime.value = time;
    finale.particleMat.uniforms.uTime.value = time;
    // Particle sprites use view-space distance, so compensate for the model's larger world scale.
    finale.particleMat.uniforms.uPixelRatio.value = renderer.getPixelRatio() * scale;
    finale.applyAppearance(finaleWeights, 1, 0, finaleBlend);
   }
   (compact?mobilePath:desktopPath).getPoint(Math.min(1,position/CONTACT_CHAPTER),markPose);
   mark.position.set((markPose.x-.5)*10*width/height,(.5-markPose.y)*10,0);
   let markScale = markPose.z * (compact ? 3.45 : 3.2);
   if (docked > 0) {
    // The same 3D mark follows the moon's projection and size as the camera reframes it.
    camera.updateMatrixWorld();
    const depth = -moonAnchor.copy(world.moon.position).applyMatrix4(camera.matrixWorldInverse).z;
    moonProjection.copy(world.moon.position).project(camera);
    moonAnchor.set(moonProjection.x * 5 * width / height, moonProjection.y * 5, 0);
    mark.position.lerp(moonAnchor, docked);
    const angularRadius = world.moon.geometry.parameters.radius * world.moon.scale.x
      / (Math.max(1, depth) * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    markScale = THREE.MathUtils.lerp(markScale, angularRadius * 1.83, docked);
   }
   mark.scale.setScalar(markScale);
   mark.rotation.set(prefs.reducedMotion?.04:sample(ROTATION_X,position)+pointer.y*.04*(1-docked),prefs.reducedMotion?.16:sample(ROTATION_Y,position)+pointer.x*.07*(1-docked),prefs.reducedMotion?0:sample(ROTATION_Z,position));
   if(!prefs.reducedMotion)mark.position.y+=Math.sin(elapsed*.45)*.018*(1-docked);
   if (prefs.theme !== lastTheme) {
    const warm = prefs.theme === "light", night = prefs.theme === "kosmik";
    mark.material.uniforms.uTint.value.set(warm ? "#ffe9be" : night ? "#d7edff" : "#d4eaff");
    mark.material.uniforms.uDeep.value.set(warm ? "#69503a" : night ? "#3d638f" : "#345e83");
   }
   mark.material.uniforms.uSweep.value = prefs.reducedMotion ? .5 : .5 + .32 * Math.sin(position * 2.6) + .12 * pointer.x;
   mark.material.uniforms.uOpacity.value = 1 - finaleBlend;
   mark.material.transparent = finaleBlend > 0;
   mark.visible = finaleBlend < .999;
   renderer.clear();
   renderer.render(world.scene,camera);
   if (mark.visible) {
    renderer.clearDepth();
    renderer.render(markScene,markCamera);
   }
   if (position !== lastPosition || dirty) host.dataset.worldPhase = phase.toFixed(4);
   if (position !== lastPosition || dirty || prefs.entry) {
    host.dataset.cameraZ = camera.position.z.toFixed(3);
    host.dataset.monogramAngle = mark.rotation.y.toFixed(4);
   }
   if (prefs.entry) host.dataset.homeFlight = travel.toFixed(4);
   if (host.dataset.sceneReady !== "true") {
    host.dataset.sceneReady = "true";
    scheduleFinale();
   }
   dirty=false;lastPosition=position;lastTheme=prefs.theme;lastReduced=prefs.reducedMotion;
  };
  const compileOpening = () => {
   const generation = contextGeneration;
   Promise.all([
    renderer.compileAsync(world.opening, camera, world.scene),
    renderer.compileAsync(markScene, markCamera),
   ]).then(() => {
    if (disposed || generation !== contextGeneration) return;
    ready = true;
    frame = requestAnimationFrame(render);
   }).catch(() => {
    if (!disposed && generation === contextGeneration) {
     host.dataset.sceneFallback = "true";
     host.dataset.sceneReady = "true";
    }
   });
  };
  const onLost = (event: Event) => {
   event.preventDefault();
   lost = true;
   ready = false;
   contextGeneration++;
   finaleReadyAt = Infinity;
   interruptPreparation?.();
   cancelAnimationFrame(frame);
   host.dataset.sceneFallback = "true";
   host.dataset.sceneReady = "false";
  };
  const onRestored = () => {
   lost = false;
   dirty = true;
   delete host.dataset.sceneFallback;
   compileOpening();
  };
  renderer.domElement.addEventListener("webglcontextlost",onLost);renderer.domElement.addEventListener("webglcontextrestored",onRestored);window.addEventListener("pointermove",onPointer,{passive:true});
  world.cameraCurve.getPoint(0,camera.position);world.lookCurve.getPoint(0,look);camera.lookAt(look);camera.updateProjectionMatrix();
  compileOpening();
  return () => {
   disposed = true;
   interruptPreparation?.();
   cancelAnimationFrame(frame);
   observer.disconnect();
   window.removeEventListener("pointermove", onPointer);
   renderer.domElement.removeEventListener("webglcontextlost", onLost);
   renderer.domElement.removeEventListener("webglcontextrestored", onRestored);
   finale?.dispose();
   world.dispose();
   mark.geometry.dispose();
   mark.material.dispose();
   renderer.dispose();
   renderer.forceContextLoss();
   renderer.domElement.remove();
  };
 },[timeline]);
 return <div ref={hostRef} className={styles.field} aria-hidden="true" data-story-field="" data-scene-ready="false"><svg className={styles.fallbackMark} viewBox="0 0 86 93"><path d={KURIO_K_SVG_PATH} fill="currentColor"/></svg></div>;
}
