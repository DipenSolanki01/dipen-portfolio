import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function createLowPolyShip(bodyColor = 0x1e293b, accentColor = 0x22d3ee, scale = 1) {
  const ship = new THREE.Group()

  // Sleek fuselage (cone pointing along +Z)
  const hullGeo = new THREE.ConeGeometry(0.28, 1.35, 5)
  hullGeo.rotateX(Math.PI / 2)
  const hullMat = new THREE.MeshStandardMaterial({
    color: bodyColor,
    roughness: 0.35,
    metalness: 0.72,
    flatShading: true,
  })
  const hull = new THREE.Mesh(hullGeo, hullMat)
  ship.add(hull)

  const hullEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(hullGeo),
    new THREE.LineBasicMaterial({ color: accentColor, transparent: true, opacity: 0.45 }),
  )
  hull.add(hullEdges)

  // Swept wings
  const wingGeo = new THREE.BoxGeometry(1.55, 0.06, 0.48)
  const wingMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.4,
    metalness: 0.65,
    flatShading: true,
  })
  const wings = new THREE.Mesh(wingGeo, wingMat)
  wings.position.set(0, -0.04, -0.22)
  ship.add(wings)

  // Wingtip accent fins
  const finGeo = new THREE.BoxGeometry(0.06, 0.28, 0.36)
  const finMat = new THREE.MeshBasicMaterial({ color: accentColor })
  const leftFin = new THREE.Mesh(finGeo, finMat)
  leftFin.position.set(-0.76, 0.08, -0.24)
  leftFin.rotation.z = -0.25
  const rightFin = new THREE.Mesh(finGeo, finMat)
  rightFin.position.set(0.76, 0.08, -0.24)
  rightFin.rotation.z = 0.25
  ship.add(leftFin, rightFin)

  // Cockpit canopy
  const canopyGeo = new THREE.OctahedronGeometry(0.16, 0)
  canopyGeo.scale(0.85, 0.65, 1.5)
  const canopy = new THREE.Mesh(
    canopyGeo,
    new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.85 }),
  )
  canopy.position.set(0, 0.14, 0.08)
  ship.add(canopy)

  // Glowing engine thruster cone
  const flameGeo = new THREE.ConeGeometry(0.15, 0.62, 6)
  flameGeo.rotateX(-Math.PI / 2)
  const flameMat = new THREE.MeshBasicMaterial({
    color: accentColor,
    transparent: true,
    opacity: 0.85,
  })
  const flame = new THREE.Mesh(flameGeo, flameMat)
  flame.position.set(0, 0, -0.92)
  ship.add(flame)

  ship.scale.setScalar(scale)
  ship.userData.flame = flame
  return ship
}

export default function InteractiveSpaceBg() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x070b14, 0.022)

    const camera = new THREE.PerspectiveCamera(
      58,
      window.innerWidth / window.innerHeight,
      0.1,
      140,
    )
    camera.position.set(0, 0, 20)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Lighting for ships & asteroids
    const ambient = new THREE.AmbientLight(0x93c5fd, 0.85)
    const dirCyan = new THREE.DirectionalLight(0x22d3ee, 2.0)
    dirCyan.position.set(12, 10, 14)
    const dirCoral = new THREE.DirectionalLight(0xff4655, 1.4)
    dirCoral.position.set(-14, -8, -10)
    scene.add(ambient, dirCyan, dirCoral)

    // Interactive Starfield
    const starCount = 650
    const starPos = new Float32Array(starCount * 3)
    const starCol = new Float32Array(starCount * 3)
    const starPalette = [
      new THREE.Color(0xe2e8f0),
      new THREE.Color(0x22d3ee),
      new THREE.Color(0x7dd3fc),
      new THREE.Color(0xfcd34d),
      new THREE.Color(0xff6b77),
    ]
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 90
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 60
      starPos[i * 3 + 2] = -Math.random() * 75 + 15
      const c = starPalette[Math.floor(Math.random() * starPalette.length)]
      starCol[i * 3] = c.r
      starCol[i * 3 + 1] = c.g
      starCol[i * 3 + 2] = c.b
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3))
    const starMat = new THREE.PointsMaterial({
      size: 0.22,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
    })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // Subtle deep-space tactical floor grid
    const gridHelper = new THREE.GridHelper(110, 44, 0x0e7490, 0x0f172a)
    gridHelper.position.y = -14
    gridHelper.position.z = -18
    gridHelper.material.transparent = true
    gridHelper.material.opacity = 0.28
    scene.add(gridHelper)

    // Floating low-poly asteroids / polyhedral satellites
    const asteroids = []
    const rockGeo = new THREE.DodecahedronGeometry(0.65, 0)
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.78,
        metalness: 0.25,
        flatShading: true,
      })
      const rock = new THREE.Mesh(rockGeo, mat)
      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(rockGeo),
        new THREE.LineBasicMaterial({
          color: i % 3 === 0 ? 0x22d3ee : i % 3 === 1 ? 0x475569 : 0xff4655,
          transparent: true,
          opacity: 0.28,
        }),
      )
      rock.add(edge)
      rock.position.set(
        (Math.random() - 0.5) * 44,
        (Math.random() - 0.5) * 26,
        -6 - Math.random() * 34,
      )
      const s = 0.45 + Math.random() * 1.15
      rock.scale.setScalar(s)
      rock.userData = {
        rx: (Math.random() - 0.5) * 0.4,
        ry: (Math.random() - 0.5) * 0.5,
        baseY: rock.position.y,
        phase: Math.random() * Math.PI * 2,
      }
      scene.add(rock)
      asteroids.push(rock)
    }

    // Cruising Low-Poly Spacecrafts across the interactive background
    const ships = [
      {
        mesh: createLowPolyShip(0x1e293b, 0x22d3ee, 1.05),
        speed: 0.085,
        yBase: 5.5,
        zBase: -6,
        xAmp: 26,
        phase: 0,
      },
      {
        mesh: createLowPolyShip(0x1f2937, 0xff4655, 0.85),
        speed: -0.068,
        yBase: -4.2,
        zBase: -12,
        xAmp: 30,
        phase: 2.1,
      },
      {
        mesh: createLowPolyShip(0x0f172a, 0xf59e0b, 0.72),
        speed: 0.055,
        yBase: 1.5,
        zBase: -18,
        xAmp: 34,
        phase: 4.0,
      },
      {
        mesh: createLowPolyShip(0x1e293b, 0x10b981, 0.65),
        speed: -0.095,
        yBase: 8.5,
        zBase: -16,
        xAmp: 32,
        phase: 1.2,
      },
    ]
    ships.forEach((s) => scene.add(s.mesh))

    // Expanding 3D pulse rings spawned on click anywhere
    const pulses = []
    const pulseGeo = new THREE.RingGeometry(0.4, 0.56, 32)
    const rayVec = new THREE.Vector3()

    const spawnPulse = (clientX, clientY) => {
      const ndcX = (clientX / window.innerWidth) * 2 - 1
      const ndcY = -(clientY / window.innerHeight) * 2 + 1
      rayVec.set(ndcX, ndcY, 0.5).unproject(camera)
      const dir = rayVec.sub(camera.position).normalize()
      const dist = -camera.position.z / dir.z
      const pos = camera.position.clone().add(dir.multiplyScalar(dist * 0.65))

      const colorChoice = [0x22d3ee, 0xff4655, 0xf59e0b][Math.floor(Math.random() * 3)]
      const mat = new THREE.MeshBasicMaterial({
        color: colorChoice,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
      })
      const ring = new THREE.Mesh(pulseGeo, mat)
      ring.position.copy(pos)
      scene.add(ring)
      pulses.push({ mesh: ring, age: 0 })
    }

    // Input state: mouse parallax, scroll depth, warp burst, overdrive mode
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    let scrollY = window.scrollY || 0
    let warpBoost = 0
    let overdrive = false
    let overdriveTimer = 0

    const onOverdrive = (e) => {
      overdrive = Boolean(e.detail)
      if (overdrive) {
        warpBoost = 2.6
        spawnPulse(window.innerWidth * 0.5, window.innerHeight * 0.5)
      }
    }

    const onPointerMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1
      mouse.ty = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const onPointerDown = (e) => {
      warpBoost = Math.min(2.2, warpBoost + 1.0)
      spawnPulse(e.clientX, e.clientY)
    }

    const onScroll = () => {
      scrollY = window.scrollY || 0
    }

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('sd-overdrive', onOverdrive)
    window.addEventListener('resize', onResize)

    let frameId
    const clock = new THREE.Clock()

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.getElapsedTime()

      // Smoothly damp mouse & warp impulse
      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05
      warpBoost *= 0.94

      // Auto celebrate pulses during Overdrive Mode
      if (overdrive) {
        overdriveTimer += dt
        if (overdriveTimer > 1.25) {
          overdriveTimer = 0
          spawnPulse(
            window.innerWidth * (0.2 + Math.random() * 0.6),
            window.innerHeight * (0.2 + Math.random() * 0.6),
          )
        }
      }

      // Camera interactive parallax + subtle scroll depth
      const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight)
      const scrollFrac = Math.min(1, scrollY / maxScroll)
      camera.position.x = mouse.x * 2.4
      camera.position.y = mouse.y * 1.6 - scrollFrac * 3.8
      camera.lookAt(mouse.x * 0.8, mouse.y * 0.5 - scrollFrac * 3.2, -16)

      // Starfield gentle forward warp drift (hyper-warp in Overdrive!)
      const posAttr = starGeo.getAttribute('position')
      const baseSpeed = overdrive ? 0.34 : 0.045
      const starSpeed = (baseSpeed + warpBoost * 0.42) * (dt * 60)
      for (let i = 0; i < starCount; i++) {
        let z = posAttr.getZ(i) + starSpeed
        if (z > 18) z = -60
        posAttr.setZ(i, z)
      }
      posAttr.needsUpdate = true

      // Scroll tactical grid subtly toward viewer
      gridHelper.position.z = -18 + ((t * 2.4) % 2.5)

      // Rotate floating asteroids
      for (const rock of asteroids) {
        rock.rotation.x += rock.userData.rx * dt
        rock.rotation.y += rock.userData.ry * dt
        rock.position.y = rock.userData.baseY + Math.sin(t * 0.6 + rock.userData.phase) * 0.45
      }

      // Fly low-poly spacecrafts across sweeping trajectories
      for (const s of ships) {
        const raw = (t * s.speed + s.phase) % 2
        const norm = raw < 0 ? raw + 2 : raw
        const dir = s.speed >= 0 ? 1 : -1
        const x = (norm - 1) * s.xAmp * dir
        const y = s.yBase + Math.sin(t * 0.9 + s.phase) * 1.8
        const z = s.zBase + Math.cos(t * 0.5 + s.phase) * 3.5

        s.mesh.position.set(x, y, z)
        // Point along travel direction with dynamic banking
        s.mesh.rotation.set(
          Math.cos(t * 0.9 + s.phase) * 0.14,
          dir > 0 ? Math.PI / 2 : -Math.PI / 2,
          Math.sin(t * 0.9 + s.phase) * 0.35 + mouse.y * 0.15,
        )
        // Flicker thruster flame + expand on click warp boost / overdrive
        const flame = s.mesh.userData.flame
        if (flame) {
          const pulse = 0.8 + Math.random() * 0.4 + warpBoost * 0.9 + (overdrive ? 1.15 : 0)
          flame.scale.set(1, 1, pulse)
        }
      }

      // Update expanding click pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]
        p.age += dt
        const scale = 1 + p.age * 7.5
        p.mesh.scale.setScalar(scale)
        p.mesh.material.opacity = Math.max(0, 0.75 * (1 - p.age / 0.85))
        if (p.age >= 0.85) {
          scene.remove(p.mesh)
          p.mesh.material.dispose()
          pulses.splice(i, 1)
        }
      }

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('sd-overdrive', onOverdrive)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  )
}
