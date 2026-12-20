import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function MiniCube3D() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const w = el.clientWidth || 220
    const h = el.clientHeight || 160

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 50)
    camera.position.z = 4.2

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    const light1 = new THREE.DirectionalLight(0x22d3ee, 2)
    light1.position.set(3, 4, 3)
    const light2 = new THREE.DirectionalLight(0xf59e0b, 1.5)
    light2.position.set(-3, -2, 2)
    scene.add(new THREE.AmbientLight(0xffffff, 0.6), light1, light2)

    const group = new THREE.Group()
    const torusKnot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.82, 0.24, 64, 8, 2, 3),
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        emissive: 0x0e7490,
        emissiveIntensity: 0.45,
        metalness: 0.7,
        roughness: 0.25,
        flatShading: true,
      }),
    )
    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.3, 2.3, 2.3)),
      new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.35 }),
    )
    group.add(torusKnot, wire)
    scene.add(group)

    let frame
    const clock = new THREE.Clock()
    const loop = () => {
      frame = requestAnimationFrame(loop)
      const t = clock.getElapsedTime()
      torusKnot.rotation.x = t * 0.65
      torusKnot.rotation.y = t * 0.85
      wire.rotation.y = -t * 0.25
      wire.rotation.z = Math.sin(t * 0.5) * 0.12
      renderer.render(scene, camera)
    }
    loop()

    return () => {
      cancelAnimationFrame(frame)
      renderer.dispose()
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={ref} className="h-36 w-full" />
}
