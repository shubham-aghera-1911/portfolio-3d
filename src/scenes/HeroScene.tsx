import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, Sparkles } from '@react-three/drei'
import { MathUtils, type Group } from 'three'
import { isCoarse, prefersReduced } from '../hooks/useEnv'
type Mouse = { current: { x: number; y: number } }
function Core({ mouse, mobile, still }: { mouse: Mouse; mobile: boolean; still: boolean }) {
  const outer = useRef<Group>(null), spin = useRef<Group>(null), ring = useRef<Group>(null)
  useFrame((_, dt) => {
    const o = outer.current!, s = Math.min(scrollY / innerHeight, 1)
    o.rotation.y = MathUtils.damp(o.rotation.y, mouse.current.x * 0.5, 3, dt)
    o.rotation.x = MathUtils.damp(o.rotation.x, -mouse.current.y * 0.35, 3, dt)
    o.position.y = MathUtils.damp(o.position.y, s * 1.4, 4, dt); o.scale.setScalar(1 - s * 0.35)
    if (!still) { spin.current!.rotation.y += dt * 0.25; spin.current!.rotation.x += dt * 0.1; ring.current!.rotation.y -= dt * 0.35 }
  })
  const n = mobile ? 3 : 5
  return (
    <group ref={outer}>
      <Float speed={still ? 0 : 1.4} floatIntensity={0.6} rotationIntensity={0.15}>
        <group ref={spin}>
          <mesh castShadow><icosahedronGeometry args={[1.2, 1]} /><meshStandardMaterial color="#6d3bff" emissive="#3b0a6b" metalness={0.75} roughness={0.18} flatShading /></mesh>
          <mesh><icosahedronGeometry args={[1.6, 1]} /><meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.32} /></mesh>
        </group>
        <mesh rotation={[0.5, 0.7, 0]}><torusGeometry args={[2.05, 0.01, 8, 160]} /><meshBasicMaterial color="#ff4fd8" /></mesh>
        <mesh rotation={[-0.6, -0.5, 0]}><torusGeometry args={[2.75, 0.007, 8, 160]} /><meshBasicMaterial color="#22d3ee" transparent opacity={0.6} /></mesh>
        <Sparkles count={mobile ? 30 : 90} scale={7} size={3} speed={still ? 0 : 0.5} color="#ffb86b" />
        <group rotation={[1.15, 0, 0.3]}>
          <group ref={ring}>
            <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.4, 0.012, 8, 160]} /><meshBasicMaterial color="#a78bfa" /></mesh>
            {Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 2.4, 0, Math.sin(a) * 2.4]}><octahedronGeometry args={[0.12]} /><meshStandardMaterial color={i % 2 ? '#5eead4' : '#a78bfa'} emissive={i % 2 ? '#0d9488' : '#6d28d9'} emissiveIntensity={0.8} /></mesh> })}
          </group>
        </group>
      </Float>
      {!mobile && <ContactShadows position={[0, -2.6, 0]} opacity={0.55} scale={10} blur={2.6} far={4} resolution={256} color="#1b1f6b" />}
    </group>)
}
export default function HeroScene() {
  const mouse = useRef({ x: 0, y: 0 }), mobile = isCoarse(), still = prefersReduced()
  useEffect(() => {
    const mv = (e: PointerEvent) => { mouse.current.x = (e.clientX / innerWidth) * 2 - 1; mouse.current.y = (e.clientY / innerHeight) * 2 - 1 }
    addEventListener('pointermove', mv, { passive: true }); return () => removeEventListener('pointermove', mv)
  }, [])
  return (
    <Canvas className="!pointer-events-none" camera={{ position: [0, 0, 7], fov: 45 }} dpr={mobile ? [1, 1.5] : [1, 2]} gl={{ antialias: !mobile, powerPreference: 'high-performance' }} frameloop={still ? 'demand' : 'always'}>
      <ambientLight intensity={0.3} />
      <pointLight position={[4, 3, 3]} intensity={90} color="#7aa2ff" />
      <pointLight position={[-4, -2, 2]} intensity={60} color="#ff4fd8" />
      <pointLight position={[0, 3, -4]} intensity={50} color="#5eead4" />
      <Core mouse={mouse} mobile={mobile} still={still} />
    </Canvas>)
}
