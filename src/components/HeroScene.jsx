import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

function useThemeMode() {
  const getTheme = () => (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark')
  const [theme, setTheme] = useState(getTheme)

  useEffect(() => {
    const root = document.documentElement
    const update = () => setTheme(getTheme())
    update()
    const obs = new MutationObserver(update)
    obs.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    window.addEventListener('storage', update)
    return () => {
      obs.disconnect()
      window.removeEventListener('storage', update)
    }
  }, [])

  return theme
}

function Orb({ theme }) {
  const mesh = useRef()
  const wire = useRef()
  const group = useRef()
  const isLight = theme === 'light'

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (mesh.current) {
      mesh.current.rotation.x = t * 0.18
      mesh.current.rotation.y = t * 0.25
    }
    if (wire.current) {
      wire.current.rotation.x = -t * 0.12
      wire.current.rotation.y = t * 0.15
    }
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.mouse.x * 0.4, 0.02)
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.mouse.y * 0.25, 0.02)
    }
  })

  const core = isLight ? '#8fb83a' : '#c6f06a'
  const wireColor = isLight ? '#4f9f86' : '#8ae6c8'
  const ring = isLight ? '#6a8f2a' : '#c6f06a'
  const ring2 = isLight ? '#7a8a72' : '#f5f5f3'

  return (
    <group ref={group}>
      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.8}>
        {/* Core orb */}
        <mesh ref={mesh} scale={1.55}>
          <icosahedronGeometry args={[1, 5]} />
          <MeshDistortMaterial
            color={core}
            roughness={isLight ? 0.22 : 0.12}
            metalness={isLight ? 0.55 : 0.85}
            distort={0.32}
            speed={1.8}
            envMapIntensity={isLight ? 0.9 : 1.2}
          />
        </mesh>

        {/* Outer wireframe shell */}
        <mesh ref={wire} scale={2.15}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial color={wireColor} wireframe transparent opacity={isLight ? 0.28 : 0.18} />
        </mesh>

        {/* Accent ring */}
        <mesh rotation={[Math.PI / 2.4, 0, 0]} scale={2.5}>
          <torusGeometry args={[1, 0.008, 16, 120]} />
          <meshBasicMaterial color={ring} transparent opacity={isLight ? 0.5 : 0.55} />
        </mesh>

        <mesh rotation={[Math.PI / 1.8, Math.PI / 4, 0]} scale={2.85}>
          <torusGeometry args={[1, 0.005, 16, 120]} />
          <meshBasicMaterial color={ring2} transparent opacity={isLight ? 0.22 : 0.12} />
        </mesh>
      </Float>
    </group>
  )
}

function Particles({ count = 120, theme }) {
  const ref = useRef()
  const isLight = theme === 'light'
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 2.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = (Math.random() - 0.5) * 3
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.025
    ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.05) * 0.05
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color={isLight ? '#6f8f2a' : '#c6f06a'}
        transparent
        opacity={isLight ? 0.55 : 0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

export default function HeroScene() {
  const theme = useThemeMode()
  const isLight = theme === 'light'

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={isLight ? 0.75 : 0.45} />
        <directionalLight position={[5, 5, 5]} intensity={isLight ? 1.4 : 1.2} color={isLight ? '#fffaf0' : '#ffffff'} />
        <pointLight position={[-4, -2, 3]} intensity={isLight ? 10 : 18} color={isLight ? '#8fb83a' : '#c6f06a'} distance={12} />
        <pointLight position={[4, 3, -2]} intensity={isLight ? 8 : 10} color={isLight ? '#5fb89a' : '#8ae6c8'} distance={12} />
        <Orb theme={theme} />
        <Particles theme={theme} />
        <ContactShadows position={[0, -2.6, 0]} opacity={isLight ? 0.18 : 0.25} scale={10} blur={2.4} far={4} color="#000000" />
        <Environment preset={isLight ? 'studio' : 'city'} />
      </Canvas>
    </div>
  )
}
