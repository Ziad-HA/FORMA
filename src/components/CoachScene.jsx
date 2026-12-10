import { useEffect, useRef } from 'react'

export default function CoachScene() {
  const host = useRef(null)

  useEffect(() => {
    let renderer, frame = 0, observer, cleanup
    let active = true
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js')
      .then((THREE) => {
        if (!active || !host.current) return
        const width = host.current.clientWidth || 520
        const height = host.current.clientHeight || 520
        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)
        camera.position.set(0, 0, 8)
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        renderer.setSize(width, height)
        renderer.outputColorSpace = THREE.SRGBColorSpace
        host.current.appendChild(renderer.domElement)

        scene.add(new THREE.AmbientLight(0xffffff, 1.3))
        const key = new THREE.PointLight(0xff3d32, 24, 18)
        key.position.set(3, 2, 4)
        scene.add(key)
        const fill = new THREE.PointLight(0xffffff, 10, 16)
        fill.position.set(-4, -2, 3)
        scene.add(fill)

        const core = new THREE.Mesh(
          new THREE.TorusKnotGeometry(1.25, 0.34, 180, 24, 2, 3),
          new THREE.MeshStandardMaterial({ color: 0xb8b8b8, metalness: 0.82, roughness: 0.23, emissive: 0x260706 })
        )
        scene.add(core)
        const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xff4037, transparent: true, opacity: 0.66 })
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.012, 8, 180), ringMaterial)
        ring.rotation.set(1.05, 0.25, -0.35)
        scene.add(ring)
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.008, 6, 180), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.24 }))
        ring2.rotation.set(0.35, 1.1, 0.5)
        scene.add(ring2)

        const count = 420
        const positions = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
          const radius = 2.3 + Math.random() * 2.4
          const angle = Math.random() * Math.PI * 2
          positions[i * 3] = Math.cos(angle) * radius
          positions[i * 3 + 1] = (Math.random() - 0.5) * 5
          positions[i * 3 + 2] = Math.sin(angle) * radius * 0.45
        }
        const dotsGeometry = new THREE.BufferGeometry()
        dotsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        const dots = new THREE.Points(dotsGeometry, new THREE.PointsMaterial({ color: 0xe6e6e6, size: 0.018, transparent: true, opacity: 0.6 }))
        scene.add(dots)

        let pointerX = 0, pointerY = 0
        const onPointer = (event) => {
          const rect = host.current?.getBoundingClientRect()
          if (!rect) return
          pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.35
          pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.25
        }
        host.current.addEventListener('pointermove', onPointer, { passive: true })
        const resize = () => {
          if (!host.current) return
          const w = host.current.clientWidth, h = host.current.clientHeight
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
        const resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(host.current)
        let visible = true
        observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
        observer.observe(host.current)
        const render = () => {
          frame = requestAnimationFrame(render)
          if (!visible) return
          if (!reduced) {
            core.rotation.x += 0.0025
            core.rotation.y += 0.004
            ring.rotation.z += 0.0015
            ring2.rotation.x -= 0.0008
            dots.rotation.y += 0.00025
            scene.rotation.y += (pointerX - scene.rotation.y) * 0.025
            scene.rotation.x += (-pointerY - scene.rotation.x) * 0.025
          }
          renderer.render(scene, camera)
        }
        render()
        cleanup = () => {
          cancelAnimationFrame(frame)
          resizeObserver.disconnect()
          host.current?.removeEventListener('pointermove', onPointer)
          scene.traverse((object) => {
            object.geometry?.dispose()
            if (Array.isArray(object.material)) object.material.forEach((m) => m.dispose())
            else object.material?.dispose()
          })
          renderer?.dispose()
          renderer?.domElement.remove()
        }
      })
      .catch(() => { if (host.current) host.current.classList.add('scene-fallback') })
    return () => { active = false; observer?.disconnect(); cleanup?.(); if (renderer && !cleanup) renderer.dispose() }
  }, [])

  return <div className="coach-scene" ref={host} aria-label="Abstract 3D fitness coaching visual" role="img" />
}
