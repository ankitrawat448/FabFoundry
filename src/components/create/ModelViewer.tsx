'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF, Center } from '@react-three/drei'

// Model must always call useGLTF unconditionally
function GLBModel({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  )
}

function PlaceholderModel() {
  return (
    <mesh>
      <icosahedronGeometry args={[1, 2]} />
      <meshStandardMaterial color="#3A6647" wireframe />
    </mesh>
  )
}

function SceneContent({ modelUrl }: { modelUrl: string }) {
  const isGlb = modelUrl.endsWith('.glb') || modelUrl.includes('.glb')
  return isGlb ? <GLBModel url={modelUrl} /> : <PlaceholderModel />
}

export default function ModelViewer({ modelUrl }: { modelUrl: string }) {
  return (
    <Canvas
      camera={{ position: [0, 1, 3], fov: 50 }}
      style={{ background: '#0F1A12', width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} />
      <directionalLight position={[-5, -5, -5]} intensity={0.3} />
      <Suspense fallback={<PlaceholderModel />}>
        <SceneContent modelUrl={modelUrl} />
      </Suspense>
      <OrbitControls
        enableZoom
        enablePan
        enableRotate
        autoRotate
        autoRotateSpeed={1}
        minDistance={1}
        maxDistance={10}
      />
    </Canvas>
  )
}
