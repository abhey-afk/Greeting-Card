import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Center, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import gsap from 'gsap';
import fontData from './numerals.json';
import { greetingConfig as config } from '../config/greeting';

const pointVertex = `
  attribute float aSize;
  varying float vFade;
  uniform float uTime;
  uniform float uMode;
  void main() {
    vec3 p = position;
    float a = uTime * .045 + p.z * .018;
    if (uMode > .5) {
      float radius = length(p.xy);
      p.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xy;
      p.z += sin(uTime * .25 + radius) * .18;
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * 28. / max(1., -mv.z), 1., 7.);
    vFade = .45 + .3 * sin(uTime * .7 + p.x * 7.);
  }`;
const pointFragment = `
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - .5);
    float a = exp(-d * d * 22.) * vFade;
    gl_FragColor = vec4(1., .74, .53, a);
  }`;
const haloVertex = `varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const haloFragment = `
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    vec2 p = (vUv-.5)*2.;
    float d = length(p);
    float a = atan(p.y,p.x);
    float edge = .62 + .014*sin(a*7.+uTime*.6) + .01*sin(a*13.-uTime*.4);
    float rim = exp(-abs(d-edge)*65.);
    float bloom = exp(-abs(d-edge)*10.)*.19;
    float rays = pow(abs(sin(a*14.+uTime*.08)),14.)*.035*exp(-d*2.);
    vec3 rose = mix(vec3(1.,.42,.61),vec3(1.,.81,.55),.5+.5*sin(a+uTime*.1));
    gl_FragColor = vec4(rose, rim*.65+bloom+rays);
  }`;

function GoldenDust({ chapter, compact = false }: { chapter: number; compact?: boolean }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const count = compact ? 700 : innerWidth < 650 ? 900 : 2200;
  const [positions, sizes] = useMemo(() => {
    const p = new Float32Array(count * 3), s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = chapter === 2 ? 1.7 + Math.random() * 1.4 : Math.random() * 8;
      p[i * 3] = Math.cos(angle) * radius;
      p[i * 3 + 1] = Math.sin(angle) * radius;
      p[i * 3 + 2] = (Math.random() - .5) * (chapter === 1 ? 22 : 7);
      s[i] = .4 + Math.random();
    }
    return [p, s];
  }, [count, chapter]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uMode: { value: chapter === 2 ? 1 : 0 } }), [chapter]);
  useFrame((_, delta) => { if (material.current) material.current.uniforms.uTime.value += Math.min(delta, .05); });
  return <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /><bufferAttribute attach="attributes-aSize" args={[sizes, 1]} /></bufferGeometry>
    <shaderMaterial ref={material} uniforms={uniforms} vertexShader={pointVertex} fragmentShader={pointFragment} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
  </points>;
}

function Portal({ chapter }: { chapter: number }) {
  const narrow = useThree(state => state.size.width < 650);
  const shader = useRef<THREE.ShaderMaterial>(null), rings = useRef<THREE.Group>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame((_, delta) => {
    if (shader.current) shader.current.uniforms.uTime.value += Math.min(delta, .05);
    if (rings.current) rings.current.rotation.z += delta * .025;
  });
  return <group visible={chapter === 1 || chapter === 2} scale={narrow ? .62 : 1}>
    <mesh position={[0, 0, -.7]}><planeGeometry args={[8, 8]} />
      <shaderMaterial ref={shader} uniforms={uniforms} vertexShader={haloVertex} fragmentShader={haloFragment} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
    <group ref={rings}>
      {[0, 1, 2].map(i => <mesh key={i} rotation={[.12 * i, -.12 * i, 0]} position={[0, 0, -i * .22]}>
        <torusGeometry args={[2.25 + i * .12, .008, 6, 180]} /><meshBasicMaterial color={i === 1 ? '#efb6ce' : '#f6cb96'} transparent opacity={.5 - i * .12} />
      </mesh>)}
    </group>
  </group>;
}

function Petals() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => Array.from({ length: innerWidth < 650 ? 12 : 24 }, () => ({
    x: (Math.random() - .5) * 12, y: Math.random() * 12, z: (Math.random() - .5) * 5, phase: Math.random() * 6,
  })), []);
  const elapsed = useRef(0);
  useFrame((_, delta) => {
    if (!ref.current) return;
    elapsed.current += Math.min(delta, .05);
    particles.forEach((p, i) => {
      const t = elapsed.current;
      dummy.position.set(p.x + Math.sin(t * .2 + p.phase) * .4, ((p.y - t * .12) % 12 + 12) % 12 - 6, p.z);
      dummy.rotation.set(t * .2 + p.phase, t * .15, p.phase);
      dummy.scale.set(.055, .1, .025);
      dummy.updateMatrix(); ref.current!.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[undefined, undefined, particles.length]} frustumCulled={false}>
    <sphereGeometry args={[1, 6, 5]} /><meshStandardMaterial color="#c76d8d" roughness={.65} metalness={.1} side={THREE.DoubleSide} />
  </instancedMesh>;
}

function CameraRig({ chapter }: { chapter: number }) {
  const rig = useRef({ depth: 9, x: 0, y: 0 });
  useEffect(() => {
    const tween = gsap.fromTo(rig.current, { depth: chapter === 1 ? 13 : 9 }, { depth: chapter === 1 ? 5.8 : chapter === 2 ? 7.6 : 8.5, duration: chapter === 1 ? 5 : 3, ease: 'power2.out' });
    return () => { tween.kill(); };
  }, [chapter]);
  useFrame(({ camera, pointer }, delta) => {
    const state = rig.current;
    state.x = THREE.MathUtils.damp(state.x, pointer.x * .22, 2, delta);
    state.y = THREE.MathUtils.damp(state.y, pointer.y * .15, 2, delta);
    camera.position.set(state.x, state.y, state.depth);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function YearModel() {
  const group = useRef<THREE.Group>(null), turning = useRef<THREE.Group>(null);
  const font = useMemo(() => new FontLoader().parse(fontData), []);
  const geometry = useMemo(() => new TextGeometry(config.year, { font, size: 2.2, depth: .16, curveSegments: 16, bevelEnabled: true, bevelThickness: .018, bevelSize: .012, bevelSegments: 3 }), [font]);
  const dimensions = useMemo(() => { geometry.computeBoundingBox(); return geometry.boundingBox!.getSize(new THREE.Vector3()); }, [geometry]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => {
    if (!group.current) return;
    const tween = gsap.fromTo(group.current.scale, { x: .55, y: .55, z: .55 }, { x: 1, y: 1, z: 1, duration: 2.5, ease: 'expo.out' });
    return () => { tween.kill(); };
  }, []);
  const entrance = useRef(1.15);
  useFrame(({ clock, viewport }, delta) => {
    if (!turning.current) return;
    const scale = Math.min(viewport.width / (dimensions.x * 1.06), viewport.height / (dimensions.y * 1.18));
    turning.current.scale.setScalar(scale);
    entrance.current *= Math.exp(-delta * 1.9);
    turning.current.rotation.y = Math.sin(clock.elapsedTime * .32) * .10 - entrance.current;
    turning.current.rotation.x = Math.sin(clock.elapsedTime * .21) * .04;
  });
  return <group ref={turning}><group ref={group}><Center>
    <mesh geometry={geometry}><meshPhysicalMaterial color="#f4c5a0" metalness={.72} roughness={.24} clearcoat={.8} emissive="#6b253b" emissiveIntensity={.17} /></mesh>
  </Center></group></group>;
}

export default function World({ chapter, onContextLost, mode = 'world' }: { chapter: number; onContextLost: () => void; mode?: 'world' | 'year' }) {
  const [dpr, setDpr] = useState(Math.min(devicePixelRatio, innerWidth < 650 ? 1.25 : 1.5));
  const [visible, setVisible] = useState(!document.hidden);
  const [ready, setReady] = useState(false);
  const lossCleanup = useRef<() => void>(() => {});
  useEffect(() => {
    const changed = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', changed);
    return () => { document.removeEventListener('visibilitychange', changed); lossCleanup.current(); };
  }, []);
  return <div className={'world-canvas ' + (mode === 'year' ? 'year-canvas' : '')} data-renderer="webgl" data-ready={ready} aria-hidden="true">
    {/* offsetSize ignores the frame's entrance scale; otherwise the canvas stays stuck at 66% width. */}
    <Canvas resize={{ offsetSize: true }} eventSource={document.getElementById('root')!} eventPrefix="client" dpr={dpr} camera={{ position: [0, 0, mode === 'year' ? 7 : 9], fov: 42, near: .1, far: 50 }}
      frameloop={visible ? 'always' : 'never'} gl={{ antialias: dpr < 1.5, alpha: true, powerPreference: 'low-power' }}
      onCreated={({ gl }) => {
        const handler = (event: Event) => { event.preventDefault(); onContextLost(); };
        gl.domElement.addEventListener('webglcontextlost', handler);
        lossCleanup.current = () => gl.domElement.removeEventListener('webglcontextlost', handler);
        setReady(true);
      }}>
      <PerformanceMonitor onDecline={() => setDpr(1)} flipflops={2} onFallback={() => setDpr(.85)} />
      <ambientLight intensity={mode === 'year' ? 1.6 : .7} />
      <directionalLight position={[4, 4, 6]} color="#ffe1b6" intensity={4} />
      <directionalLight position={[-4, 1, 3]} color="#f8b3d7" intensity={3} />
      {mode === 'year' ? <YearModel /> : <>
        <CameraRig chapter={chapter} /><GoldenDust chapter={chapter} /><Portal chapter={chapter} /><Petals />
      </>}
    </Canvas>
  </div>;
}
