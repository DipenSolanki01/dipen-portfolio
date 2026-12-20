import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export default function HeroScene3D({ dragHint, boostedMsg }) {
  const containerRef = useRef(null)
  const boostRef = useRef(0)
  const [boosted, setBoosted] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || 500
    const height = container.clientHeight || 500

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 1.15, 7.6)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Lighting — crisp game-menu rim lighting
    const ambient = new THREE.AmbientLight(0x88b4ff, 0.7)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0x22d3ee, 2.2)
    keyLight.position.set(5, 6, 5)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0xff4655, 1.8)
    rimLight.position.set(-5, -2, -4)
    scene.add(rimLight)

    const warmLight = new THREE.PointLight(0xf59e0b, 2.2, 16)
    warmLight.position.set(0, 2.8, 3.5)
    scene.add(warmLight)

    // Root pivot for user drag + gentle idle bob
    const worldGroup = new THREE.Group()
    scene.add(worldGroup)

    // Floating low-poly starter pedestal island
    const islandGeo = new THREE.CylinderGeometry(1.75, 0.65, 1.1, 6, 1)
    const islandMat = new THREE.MeshStandardMaterial({
      color: 0x0f1b30,
      roughness: 0.65,
      metalness: 0.35,
      flatShading: true,
    })
    const island = new THREE.Mesh(islandGeo, islandMat)
    island.position.y = -1.65
    worldGroup.add(island)

    const islandWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(islandGeo),
      new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.25 }),
    )
    island.add(islandWire)

    // Top glowing pad ring on pedestal
    const padGeo = new THREE.TorusGeometry(1.38, 0.035, 8, 6)
    const padMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.75 })
    const padRing = new THREE.Mesh(padGeo, padMat)
    padRing.rotation.x = Math.PI / 2
    padRing.position.y = -1.07
    worldGroup.add(padRing)

    // Central Starter Core — glowing faceted D20 / icosahedron crystal
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 0)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x0891b2,
      emissiveIntensity: 0.55,
      roughness: 0.18,
      metalness: 0.75,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    coreMesh.position.y = 0.25
    worldGroup.add(coreMesh)

    const coreWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(coreGeo),
      new THREE.LineBasicMaterial({ color: 0xa5f3fc, transparent: true, opacity: 0.85 }),
    )
    coreMesh.add(coreWire)

    // Inner heartbeat diamond
    const innerGeo = new THREE.OctahedronGeometry(0.56, 0)
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xff4655,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
    })
    const innerCore = new THREE.Mesh(innerGeo, innerMat)
    coreMesh.add(innerCore)

    // Tactical crosshair / rank rings around core
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.88, 0.025, 10, 64),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.5 }),
    )
    ring1.rotation.x = Math.PI / 2.4
    ring1.position.y = 0.25
    worldGroup.add(ring1)

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.26, 0.02, 10, 64),
      new THREE.MeshBasicMaterial({ color: 0xff4655, transparent: true, opacity: 0.45 }),
    )
    ring2.rotation.y = Math.PI / 3
    ring2.rotation.x = Math.PI / 5
    ring2.position.y = 0.25
    worldGroup.add(ring2)

    // Orbiting low-poly "Starter Loadout" artifacts
    const orbitGroup = new THREE.Group()
    orbitGroup.position.y = 0.25
    worldGroup.add(orbitGroup)

    // Artifact 1: Low-poly Terminal/Laptop slab (Coding / Scraping)
    const laptopGroup = new THREE.Group()
    const baseMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.06, 0.48),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.3, flatShading: true }),
    )
    const screenMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.44, 0.05),
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        emissive: 0x22d3ee,
        emissiveIntensity: 0.45,
        flatShading: true,
      }),
    )
    screenMesh.position.set(0, 0.23, -0.22)
    screenMesh.rotation.x = -0.18
    laptopGroup.add(baseMesh, screenMesh)
    laptopGroup.position.set(2.35, 0.3, 0.4)
    orbitGroup.add(laptopGroup)

    // Artifact 2: Neural AI Cube Cluster (GPT-2 / Sentiment Analysis)
    const aiGroup = new THREE.Group()
    const aiCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({
        color: 0xff4655,
        emissive: 0xbe123c,
        emissiveIntensity: 0.4,
        flatShading: true,
      }),
    )
    const aiEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.42, 0)),
      new THREE.LineBasicMaterial({ color: 0xfda4af, transparent: true, opacity: 0.7 }),
    )
    aiGroup.add(aiCore, aiEdge)
    aiGroup.position.set(-2.25, 0.55, 0.6)
    orbitGroup.add(aiGroup)

    // Artifact 3: Cyber Security Shield / Prism (Google Cyber / EXIN prep)
    const shieldGroup = new THREE.Group()
    const shieldMesh = new THREE.Mesh(
      new THREE.TetrahedronGeometry(0.38, 0),
      new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x059669,
        emissiveIntensity: 0.4,
        flatShading: true,
      }),
    )
    shieldGroup.add(shieldMesh)
    shieldGroup.position.set(0.35, -0.2, 2.35)
    orbitGroup.add(shieldGroup)

    // Artifact 4: 3D Modeling / Map Pin Cube (Blender / Google Maps / Yokohama)
    const pinGroup = new THREE.Group()
    const pinMesh = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.3, 0),
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xd97706,
        emissiveIntensity: 0.35,
        flatShading: true,
      }),
    )
    const pinWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.55, 0.55, 0.55)),
      new THREE.LineBasicMaterial({ color: 0xfcd34d, transparent: true, opacity: 0.5 }),
    )
    pinGroup.add(pinMesh, pinWire)
    pinGroup.position.set(-0.6, 0.85, -2.15)
    orbitGroup.add(pinGroup)

    // Artifact 5: Orbiting Mini Starfighter Spacecraft
    const fighterGroup = new THREE.Group()
    const fHullGeo = new THREE.ConeGeometry(0.18, 0.78, 5)
    fHullGeo.rotateX(Math.PI / 2)
    const fHull = new THREE.Mesh(
      fHullGeo,
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.25, flatShading: true }),
    )
    const fWings = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.04, 0.28),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.65, roughness: 0.35, flatShading: true }),
    )
    fWings.position.set(0, -0.02, -0.14)
    const fCanopy = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.1, 0),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee }),
    )
    fCanopy.position.set(0, 0.1, 0.05)
    const fFlameGeo = new THREE.ConeGeometry(0.09, 0.36, 6)
    fFlameGeo.rotateX(-Math.PI / 2)
    const fFlame = new THREE.Mesh(
      fFlameGeo,
      new THREE.MeshBasicMaterial({ color: 0xff4655, transparent: true, opacity: 0.9 }),
    )
    fFlame.position.set(0, 0, -0.52)
    fighterGroup.add(fHull, fWings, fCanopy, fFlame)
    worldGroup.add(fighterGroup)

    // Artifact 6: Orbiting Recon Drone / Satellite
    const droneGroup = new THREE.Group()
    const dBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.2, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3, flatShading: true }),
    )
    const dPanelGeo = new THREE.BoxGeometry(0.42, 0.03, 0.18)
    const dPanelMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x0369a1,
      emissiveIntensity: 0.45,
      flatShading: true,
    })
    const dPanelL = new THREE.Mesh(dPanelGeo, dPanelMat)
    dPanelL.position.x = -0.34
    const dPanelR = new THREE.Mesh(dPanelGeo, dPanelMat)
    dPanelR.position.x = 0.34
    const dBeacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b }),
    )
    dBeacon.position.y = 0.16
    droneGroup.add(dBody, dPanelL, dPanelR, dBeacon)
    worldGroup.add(droneGroup)

    // Floating XP particles rising around the island
    const particleCount = 110
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const palette = [new THREE.Color(0x22d3ee), new THREE.Color(0xff4655), new THREE.Color(0xf59e0b), new THREE.Color(0x10b981)]
    for (let i = 0; i < particleCount; i++) {
      const r = 1.6 + Math.random() * 2.8
      const theta = Math.random() * Math.PI * 2
      positions[i * 3] = Math.cos(theta) * r
      positions[i * 3 + 1] = -2.2 + Math.random() * 5.2
      positions[i * 3 + 2] = Math.sin(theta) * r
      const c = palette[i % palette.length]
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const particleMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Interaction state (drag to rotate + click boost)
    let isDragging = false
    let prevX = 0
    let prevY = 0
    let targetRotY = 0
    let targetRotX = 0.08
    let pointerDownTime = 0

    const onPointerDown = (e) => {
      isDragging = true
      prevX = e.clientX
      prevY = e.clientY
      pointerDownTime = Date.now()
    }
    const onPointerMove = (e) => {
      if (!isDragging) return
      const dx = e.clientX - prevX
      const dy = e.clientY - prevY
      targetRotY += dx * 0.008
      targetRotX = Math.max(-0.45, Math.min(0.55, targetRotX + dy * 0.005))
      prevX = e.clientX
      prevY = e.clientY
    }
    const onPointerUp = () => {
      isDragging = false
      if (Date.now() - pointerDownTime < 220) {
        boostRef.current = 1.8
        setBoosted(true)
        setTimeout(() => setBoosted(false), 1200)
      }
    }

    const dom = renderer.domElement
    dom.style.cursor = 'grab'
    dom.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || 500
      const h = container.clientHeight || 500
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let frameId
    const clock = new THREE.Clock()

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Smoothly decay click spin boost
      boostRef.current *= 0.96
      const speedMult = 1 + boostRef.current * 4

      if (!isDragging) {
        targetRotY += 0.003 * speedMult
      }

      worldGroup.rotation.y += (targetRotY - worldGroup.rotation.y) * 0.08
      worldGroup.rotation.x += (targetRotX - worldGroup.rotation.x) * 0.08
      worldGroup.position.y = Math.sin(t * 1.4) * 0.14

      coreMesh.rotation.y = t * 0.55 * (1 + boostRef.current * 2)
      coreMesh.rotation.x = Math.sin(t * 0.7) * 0.25
      coreMesh.position.y = 0.25 + Math.sin(t * 2.1) * 0.09
      innerCore.rotation.y = -t * 1.4

      ring1.rotation.z = t * 0.45 * speedMult
      ring2.rotation.z = -t * 0.35 * speedMult
      ring2.rotation.x = Math.PI / 5 + Math.sin(t * 0.6) * 0.12

      orbitGroup.rotation.y = t * 0.32 * (1 + boostRef.current * 1.5)
      laptopGroup.rotation.y = -t * 0.7
      laptopGroup.position.y = 0.3 + Math.sin(t * 2.2) * 0.15
      aiGroup.rotation.x = t * 0.8
      aiGroup.rotation.y = t * 1.0
      shieldGroup.rotation.y = t * 0.9
      shieldGroup.position.y = -0.2 + Math.cos(t * 2.0) * 0.18
      pinGroup.rotation.y = -t * 0.6
      pinGroup.rotation.z = t * 0.4

      // Orbiting Starfighter with banking + thruster overdrive on click
      const fAngle = t * 0.95 * (1 + boostRef.current * 0.9)
      const fRadius = 2.85
      fighterGroup.position.set(
        Math.cos(fAngle) * fRadius,
        0.55 + Math.sin(t * 1.9) * 0.42,
        Math.sin(fAngle) * fRadius,
      )
      fighterGroup.rotation.set(0, -fAngle, Math.sin(t * 1.9) * 0.25 + 0.28)
      fFlame.scale.set(1, 1, 0.85 + Math.random() * 0.35 + boostRef.current * 1.4)

      // Orbiting Recon Drone on opposite higher ring
      const dAngle = -t * 0.68
      const dRadius = 2.6
      droneGroup.position.set(
        Math.cos(dAngle) * dRadius,
        1.15 + Math.cos(t * 2.2) * 0.25,
        Math.sin(dAngle) * dRadius,
      )
      droneGroup.rotation.y = -dAngle + Math.PI / 2
      dBeacon.scale.setScalar(0.85 + Math.sin(t * 6) * 0.28)

      // Rise XP particles continuously
      const posAttr = particleGeo.getAttribute('position')
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i) + 0.008 * (1 + boostRef.current * 2)
        if (y > 3.2) y = -2.2
        posAttr.setY(i, y)
      }
      posAttr.needsUpdate = true
      particles.rotation.y = t * 0.06

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      dom.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (dom.parentNode === container) container.removeChild(dom)
    }
  }, [])

  return (
    <div className="relative flex h-[360px] w-full flex-col items-center justify-center sm:h-[440px] lg:h-[520px]">
      {/* Decorative HUD corner brackets */}
      <div className="pointer-events-none absolute inset-4 border border-cyan-400/15">
        <span className="absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-cyan-400" />
        <span className="absolute -right-px -top-px h-4 w-4 border-r-2 border-t-2 border-cyan-400" />
        <span className="absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-cyan-400" />
        <span className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#ff4655]" />
      </div>

      {/* Subtle radial glow behind 3D scene */}
      <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl animate-pulse-ring sm:h-80 sm:w-80" />
      <div className="pointer-events-none absolute -right-4 top-12 h-40 w-40 rounded-full bg-[#ff4655]/15 blur-3xl" />

      <div ref={containerRef} className="relative z-10 h-full w-full touch-none" />

      {/* Boost feedback toast */}
      {boosted && (
        <div className="pointer-events-none absolute top-7 z-20 rounded-sm border border-amber-400/60 bg-amber-500/15 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-amber-300 backdrop-blur-md">
          {boostedMsg}
        </div>
      )}

      {/* Drag hint pill */}
      <div className="pointer-events-none absolute bottom-6 z-20 flex items-center gap-2 rounded-full border border-slate-700/80 bg-[#0b1220]/80 px-3.5 py-1 font-mono text-[11px] tracking-wide text-slate-300 backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
        {dragHint}
      </div>
    </div>
  )
}
