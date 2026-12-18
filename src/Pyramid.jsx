import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

// The stack pyramid: courses of data points grouped into layers (data at the base,
// the product as the gilded capstone). Points lean away from the cursor, the layer
// under the cursor lights up, and the whole thing can be scattered and rebuilt.

const BASE = 2.6
const HEIGHT = BASE * 0.636 // the proportions of the Great Pyramid
const COURSES = 30
const CAP_FROM = 0.86 // the capstone takes the top 14%
const BANDS = 5 // layers below the capstone
const CAP_BAND = 5

const GOLD = new THREE.Color('#D2A64E')
const FAIENCE = new THREE.Color('#43B5AB')
const LIMESTONE = new THREE.Color('#EAE3D2')

const bandOf = (t) => (t >= CAP_FROM ? CAP_BAND : Math.min(BANDS - 1, Math.floor((t / CAP_FROM) * BANDS)))

function buildPoints() {
  const target = []
  const start = []
  const meta = [] // heightRatio, phase, delay
  const band = []
  const capCourses = Math.floor(COURSES * CAP_FROM)

  const push = (x, y, z, t, extraDelay) => {
    target.push(x, y, z)
    meta.push(t, Math.random() * Math.PI * 2, t * 0.55 + Math.random() * extraDelay)
    band.push(bandOf(t))
  }

  for (let k = 0; k < capCourses; k++) {
    const t = k / COURSES
    const y = t * HEIGHT
    const half = (1 - t) * (BASE / 2)
    const perSide = Math.max(4, Math.round(half * 2 * 12))
    for (let side = 0; side < 4; side++) {
      for (let i = 0; i < perSide; i++) {
        const u = -half + (i / perSide) * half * 2
        if (side === 0) push(u, y, half, t, 0.12)
        else if (side === 1) push(half, y, -u, t, 0.12)
        else if (side === 2) push(-u, y, -half, t, 0.12)
        else push(-half, y, u, t, 0.12)
      }
    }
    const inner = Math.round(half * half * 6)
    for (let i = 0; i < inner; i++) {
      push((Math.random() * 2 - 1) * half * 0.92, y, (Math.random() * 2 - 1) * half * 0.92, t, 0.2)
    }
  }

  for (let i = 0; i < target.length; i += 3) {
    const r = 3.5 + Math.random() * 3
    const th = Math.random() * Math.PI * 2
    const ph = Math.acos(Math.random() * 2 - 1)
    start.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6 + 0.6, r * Math.sin(ph) * Math.sin(th))
  }
  return {
    target: new Float32Array(target),
    start: new Float32Array(start),
    meta: new Float32Array(meta),
    band: new Float32Array(band),
  }
}

const pointVertex = /* glsl */ `
  uniform float uTime;
  uniform float uBuild;
  uniform float uPixelRatio;
  uniform float uActive;
  uniform vec3 uMouse;
  uniform float uMouseOn;
  attribute vec3 aStart;
  attribute vec3 aMeta;
  attribute float aBand;
  varying float vH;
  varying float vTwinkle;
  varying float vSettled;
  varying float vLit;
  varying float vDim;
  void main() {
    float local = clamp((uBuild - aMeta.z) / 0.45, 0.0, 1.0);
    float e = 1.0 - pow(1.0 - local, 3.0);
    vec3 pos = position;

    float isActive = 1.0 - step(0.5, abs(aBand - uActive));
    float anyActive = step(-0.5, uActive);
    // the active layer steps outward a little
    pos.xz *= 1.0 + 0.07 * isActive;

    // points lean away from the cursor
    vec3 away = pos - uMouse;
    float d = length(away);
    float push = smoothstep(0.55, 0.0, d) * uMouseOn;
    pos += normalize(away + vec3(0.0001)) * push * 0.22;

    pos = mix(aStart, pos, e);
    vH = aMeta.x;
    vSettled = e;
    vLit = max(isActive, push);
    vDim = anyActive * (1.0 - isActive);
    vTwinkle = 0.65 + 0.35 * sin(uTime * 1.3 + aMeta.y * 6.0);
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (3.4 + 2.0 * (1.0 - e) + 1.6 * isActive) * uPixelRatio * (9.0 / -mv.z);
  }
`

const pointFragment = /* glsl */ `
  uniform vec3 uGold;
  uniform vec3 uFaience;
  uniform vec3 uLime;
  varying float vH;
  varying float vTwinkle;
  varying float vSettled;
  varying float vLit;
  varying float vDim;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d) * 1.15;
    vec3 col = mix(uFaience, uGold, smoothstep(0.0, 0.75, vH));
    col = mix(col, mix(uGold, uLime, 0.35), vLit);
    float alpha = a * mix(vTwinkle, 1.0, vLit) * mix(0.4, 1.0, vSettled) * (1.0 - 0.6 * vDim);
    gl_FragColor = vec4(col, alpha);
  }
`

export default function Pyramid({ active = -1, onHoverBand, onPickBand, rebuildKey = 0 }) {
  const mountRef = useRef(null)
  const apiRef = useRef(null)
  const cbRef = useRef({ onHoverBand, onPickBand })
  useEffect(() => { cbRef.current = { onHoverBand, onPickBand } })

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      mount.dataset.fallback = 'true'
      return
    }
    const dpr = Math.min(window.devicePixelRatio, 2)
    renderer.setPixelRatio(dpr)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    mount.appendChild(renderer.domElement)
    renderer.domElement.setAttribute('aria-hidden', 'true')

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.set(4.6, 2.3, 5.4)

    const group = new THREE.Group()
    group.position.y = -HEIGHT * 0.42
    scene.add(group)

    // --- points
    const { target, start, meta, band } = buildPoints()
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(target, 3))
    geo.setAttribute('aStart', new THREE.BufferAttribute(start, 3))
    geo.setAttribute('aMeta', new THREE.BufferAttribute(meta, 3))
    geo.setAttribute('aBand', new THREE.BufferAttribute(band, 1))
    const uniforms = {
      uTime: { value: 0 },
      uBuild: { value: reducedMotion ? 2 : 0 },
      uPixelRatio: { value: dpr },
      uGold: { value: GOLD },
      uFaience: { value: FAIENCE },
      uLime: { value: LIMESTONE },
      uActive: { value: -1 },
      uMouse: { value: new THREE.Vector3(0, -99, 0) },
      uMouseOn: { value: 0 },
    }
    const pointMat = new THREE.ShaderMaterial({
      vertexShader: pointVertex,
      fragmentShader: pointFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms,
    })
    const points = new THREE.Points(geo, pointMat)
    points.frustumCulled = false
    group.add(points)

    // --- edges
    const h = BASE / 2
    const apex = new THREE.Vector3(0, HEIGHT, 0)
    const corners = [
      new THREE.Vector3(h, 0, h), new THREE.Vector3(h, 0, -h),
      new THREE.Vector3(-h, 0, -h), new THREE.Vector3(-h, 0, h),
    ]
    const edgePts = []
    corners.forEach((c, i) => edgePts.push(c, corners[(i + 1) % 4], c, apex))
    const edgeMat = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0 })
    group.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(edgePts), edgeMat))

    // --- band lines: a faint ring where each layer begins
    const bandLineMat = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0 })
    for (let b = 1; b <= BANDS; b++) {
      const t = (b / BANDS) * CAP_FROM
      const y = t * HEIGHT
      const hw = (1 - t) * h
      const sq = [
        new THREE.Vector3(hw, y, hw), new THREE.Vector3(hw, y, -hw),
        new THREE.Vector3(-hw, y, -hw), new THREE.Vector3(-hw, y, hw), new THREE.Vector3(hw, y, hw),
      ]
      group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(sq), bandLineMat))
    }

    // --- ground ring
    const ringMat = new THREE.MeshBasicMaterial({ color: LIMESTONE, transparent: true, opacity: 0, side: THREE.DoubleSide })
    const ring = new THREE.Mesh(new THREE.RingGeometry(BASE * 0.95, BASE * 0.955, 128), ringMat)
    ring.rotation.x = -Math.PI / 2
    group.add(ring)

    // --- gilded capstone
    const capH = HEIGHT * (1 - CAP_FROM)
    const capBase = BASE * (1 - CAP_FROM)
    const capGeo = new THREE.ConeGeometry(capBase / Math.SQRT2, capH, 4, 1)
    capGeo.rotateY(Math.PI / 4)
    const capMat = new THREE.MeshStandardMaterial({
      color: GOLD, metalness: 1, roughness: 0.32, emissive: GOLD, emissiveIntensity: 0.55,
      transparent: true, opacity: reducedMotion ? 1 : 0, flatShading: true,
    })
    const cap = new THREE.Mesh(capGeo, capMat)
    const capRestY = HEIGHT - capH / 2
    cap.position.y = reducedMotion ? capRestY : capRestY + 1.2
    group.add(cap)

    // --- invisible solid for picking layers
    const hitGeo = new THREE.ConeGeometry(BASE / Math.SQRT2, HEIGHT, 4, 1)
    hitGeo.rotateY(Math.PI / 4)
    hitGeo.translate(0, HEIGHT / 2, 0)
    const hit = new THREE.Mesh(hitGeo, new THREE.MeshBasicMaterial({ visible: false }))
    group.add(hit)

    scene.add(new THREE.AmbientLight('#5a6c9c', 0.9))
    const sun = new THREE.DirectionalLight('#ffe2a8', 3.2)
    sun.position.set(3, 5, 2)
    scene.add(sun)

    // --- controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableZoom = false
    controls.enablePan = false
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.rotateSpeed = 0.6
    controls.minPolarAngle = Math.PI * 0.22
    controls.maxPolarAngle = Math.PI * 0.49
    controls.autoRotate = !reducedMotion
    controls.autoRotateSpeed = 0.5
    if (coarse) {
      controls.enableRotate = false // let phones scroll; layers are picked by tapping
      renderer.domElement.style.touchAction = 'pan-y'
    }
    camera.lookAt(0, 0, 0)

    // --- picking
    const raycaster = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    let hoverBand = -1
    let downAt = null
    const localPt = new THREE.Vector3()
    const pick = (e) => {
      const r = renderer.domElement.getBoundingClientRect()
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      raycaster.setFromCamera(ndc, camera)
      const hitInfo = raycaster.intersectObject(hit)[0]
      if (!hitInfo) return null
      localPt.copy(hitInfo.point)
      group.worldToLocal(localPt)
      return { band: bandOf(localPt.y / HEIGHT), point: localPt }
    }
    const onMove = (e) => {
      const p = pick(e)
      if (p) {
        uniforms.uMouse.value.copy(p.point)
        uniforms.uMouseOn.value = 1
      } else uniforms.uMouseOn.value = 0
      const b = p ? p.band : -1
      if (b !== hoverBand) {
        hoverBand = b
        renderer.domElement.style.cursor = b >= 0 ? 'pointer' : 'grab'
        cbRef.current.onHoverBand?.(b)
      }
    }
    const onLeave = () => {
      uniforms.uMouseOn.value = 0
      if (hoverBand !== -1) { hoverBand = -1; cbRef.current.onHoverBand?.(-1) }
    }
    const onDown = (e) => { downAt = [e.clientX, e.clientY] }
    const onUp = (e) => {
      if (!downAt) return
      const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1])
      downAt = null
      if (moved > 5) return
      const p = pick(e)
      if (p) cbRef.current.onPickBand?.(p.band)
    }
    const el = renderer.domElement
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointerup', onUp)

    // --- size
    const resize = () => {
      const { clientWidth: w, clientHeight: hgt } = mount
      if (!w || !hgt) return
      renderer.setSize(w, hgt, false)
      camera.aspect = w / hgt
      camera.position.setLength(w / hgt < 0.9 ? 8.2 : 6.6)
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(mount)
    resize()

    // --- loop, starts building when first seen, pauses off screen
    let visible = false
    let seen = false
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) seen = true
    }, { threshold: 0.25 })
    io.observe(mount)

    const clock = new THREE.Clock()
    const BUILD_SECONDS = 3.2
    let capGlow = 0
    let raf
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible || document.hidden) { clock.getDelta(); return }
      const dt = Math.min(clock.getDelta(), 0.05)
      uniforms.uTime.value += reducedMotion ? 0 : dt
      if (seen && !reducedMotion && uniforms.uBuild.value < 2) {
        uniforms.uBuild.value = Math.min(2, uniforms.uBuild.value + (dt / BUILD_SECONDS) * 1.1)
      }
      const b = uniforms.uBuild.value
      edgeMat.opacity = THREE.MathUtils.smoothstep(b, 0.6, 1.1) * 0.22
      bandLineMat.opacity = THREE.MathUtils.smoothstep(b, 0.8, 1.3) * (uniforms.uActive.value >= 0 ? 0.35 : 0.12)
      ringMat.opacity = THREE.MathUtils.smoothstep(b, 0.2, 0.9) * 0.12
      const capT = THREE.MathUtils.smoothstep(b, 0.95, 1.25)
      capMat.opacity = capT
      const capOn = uniforms.uActive.value === CAP_BAND ? 1 : 0
      capGlow += (capOn - capGlow) * Math.min(1, dt * 6)
      cap.position.y = capRestY + (1 - capT) * 1.2 + capGlow * 0.12
      capMat.emissiveIntensity = 0.55 + capGlow * 1.2
      controls.update()
      renderer.render(scene, camera)
    }
    tick()

    apiRef.current = {
      setActive(v) { uniforms.uActive.value = v },
      rebuild() {
        if (reducedMotion) return
        uniforms.uBuild.value = 0
      },
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointerup', onUp)
      controls.dispose()
      scene.traverse((o) => {
        o.geometry?.dispose()
        o.material?.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
      apiRef.current = null
    }
  }, [])

  useEffect(() => { apiRef.current?.setActive(active) }, [active])
  useEffect(() => { if (rebuildKey) apiRef.current?.rebuild() }, [rebuildKey])

  return <div ref={mountRef} className="pyramid-canvas" />
}
