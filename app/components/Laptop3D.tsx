"use client"

import { useRef, useEffect, useState, type RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

interface LaptopModelProps {
  scrollRotation: RefObject<number>
}

function LaptopModel({ scrollRotation }: LaptopModelProps) {
  const { scene } = useGLTF('/3dImages/laptop/scene.gltf')
  const meshRef = useRef<THREE.Group>(null)
  const baseRotation = 0 // Base orientation of the laptop

  useFrame((state) => {
    if (meshRef.current) {
      // Combine base orientation, auto-rotation animation, and scroll-based rotation
      const autoRotation = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      const targetRotation = baseRotation + scrollRotation.current + autoRotation
      
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotation,
        0.1
      )
    }
  })

  return (
    <primitive 
      ref={meshRef}
      object={scene} 
      scale={[0.68, 0.68, 0.68]}
      position={[0, -0.7, 0]}
      rotation={[0, baseRotation, 0]}
    />
  )
}

export default function Laptop3D() {
  // Touch screens get no OrbitControls: it sets touch-action: none, so a swipe on the laptop could not scroll the page.
  const hasMouse = window.matchMedia("(pointer: fine)").matches
  const scrollRotation = useRef(0)
  const [isVisible, setIsVisible] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollDelta = currentScrollY - lastScrollY

      // Update rotation based on scroll direction and amount
      // Divide by 500 to control rotation speed (higher = slower rotation)
      scrollRotation.current += scrollDelta / 500

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Stop the WebGL render loop once the model scrolls off screen instead of
  // rendering it forever — the biggest single GPU cost on the page otherwise
  // keeps ticking at 60fps no matter where the user has scrolled to.
  useEffect(() => {
    const node = containerRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "200px" }
    )
    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="w-full h-[700px] rounded-2xl overflow-visible">
      <Canvas
        camera={{ position: [0, 3.0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        frameloop={isVisible ? "always" : "never"}
      >
        {/* Lighting (no shadow maps — a decorative floating laptop doesn't
            need a shadow pass, and it's the most GPU-expensive part of this scene) */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />

        {/* 3D Model */}
        <LaptopModel scrollRotation={scrollRotation} />

        {/* Controls */}
        {hasMouse && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 3}
          />
        )}
      </Canvas>
    </div>
  )
}

// Preload the model
useGLTF.preload('/3dImages/laptop/scene.gltf') 