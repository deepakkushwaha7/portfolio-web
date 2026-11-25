/**
 * The scroll-driven 3D walkthrough.
 *
 * One particle system morphs through five formations as the visitor scrolls:
 *   0 signal     scattered raw data
 *   1 structure  a knowledge graph (nodes and the edges between them)
 *   2 agents     a five-station delivery pipeline with streams between stations
 *   3 product    a phone and a browser window
 *   4 core       a sphere with orbits, the closing call to action
 *
 * All formations are precomputed once and blended on the GPU, so scrolling
 * costs a single uniform update per frame. This module is imported lazily,
 * after first paint, and never blocks the page content.
 */

import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three'

export const STAGE_COUNT = 5

type Vec3 = [number, number, number]

type Anchor = { center: number; stage: number; side: number; dim: number }

export type JourneyHandle = { destroy: () => void }

/** Small deterministic PRNG so the formations are identical on every visit. */
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function gaussian(rand: () => number): number {
  const u = Math.max(rand(), 1e-6)
  const v = rand()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

// ── Formations ────────────────────────────────────────────────────────────────

function signalCloud(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const radius = 1.1 + Math.pow(rand(), 0.7) * 2.7
    const theta = rand() * Math.PI * 2
    const phi = Math.acos(2 * rand() - 1)
    out[i * 3] = radius * Math.sin(phi) * Math.cos(theta) * 1.1
    out[i * 3 + 1] = radius * Math.cos(phi) * 0.8
    out[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
  }
  return out
}

function knowledgeGraph(count: number, rand: () => number): Float32Array {
  const nodeCount = 36
  const nodes: Vec3[] = []
  let attempts = 0
  while (nodes.length < nodeCount && attempts < 4000) {
    attempts++
    const radius = 0.4 + Math.pow(rand(), 0.55) * 1.7
    const theta = rand() * Math.PI * 2
    const phi = Math.acos(2 * rand() - 1)
    const candidate: Vec3 = [
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi) * 0.9,
      radius * Math.sin(phi) * Math.sin(theta),
    ]
    const tooClose = nodes.some(
      (n) => Math.hypot(n[0] - candidate[0], n[1] - candidate[1], n[2] - candidate[2]) < 0.55,
    )
    if (!tooClose) nodes.push(candidate)
  }

  // Connect every node to its nearest neighbours.
  const edges: [number, number][] = []
  const seen = new Set<string>()
  nodes.forEach((node, index) => {
    const nearest = nodes
      .map((other, otherIndex) => ({
        otherIndex,
        distance: Math.hypot(other[0] - node[0], other[1] - node[1], other[2] - node[2]),
      }))
      .filter((entry) => entry.otherIndex !== index)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, index % 3 === 0 ? 3 : 2)
    nearest.forEach(({ otherIndex }) => {
      const key = index < otherIndex ? `${index}-${otherIndex}` : `${otherIndex}-${index}`
      if (!seen.has(key)) {
        seen.add(key)
        edges.push([index, otherIndex])
      }
    })
  })

  const nodeSize = nodes.map((_, index) => (index % 6 === 0 ? 0.15 : 0.075))
  const out = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    if (rand() < 0.5) {
      const index = Math.floor(rand() * nodes.length)
      const spread = nodeSize[index]
      out[i * 3] = nodes[index][0] + gaussian(rand) * spread
      out[i * 3 + 1] = nodes[index][1] + gaussian(rand) * spread
      out[i * 3 + 2] = nodes[index][2] + gaussian(rand) * spread
    } else {
      const [a, b] = edges[Math.floor(rand() * edges.length)]
      const t = rand()
      out[i * 3] = lerp(nodes[a][0], nodes[b][0], t) + gaussian(rand) * 0.008
      out[i * 3 + 1] = lerp(nodes[a][1], nodes[b][1], t) + gaussian(rand) * 0.008
      out[i * 3 + 2] = lerp(nodes[a][2], nodes[b][2], t) + gaussian(rand) * 0.008
    }
  }
  return out
}

function agentPipeline(count: number, rand: () => number): Float32Array {
  const stations: Vec3[] = [0, 1, 2, 3, 4].map((index) => {
    const t = index / 4
    return [lerp(-2.15, 2.15, t), Math.sin(t * Math.PI * 2) * 0.5, Math.cos(t * Math.PI) * 0.8]
  })
  const out = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const roll = rand()
    if (roll < 0.34) {
      // A ring around a station: the agent's working loop.
      const station = stations[Math.floor(rand() * stations.length)]
      const angle = rand() * Math.PI * 2
      const radius = 0.34 + gaussian(rand) * 0.012
      out[i * 3] = station[0] + gaussian(rand) * 0.012
      out[i * 3 + 1] = station[1] + Math.sin(angle) * radius
      out[i * 3 + 2] = station[2] + Math.cos(angle) * radius
    } else if (roll < 0.52) {
      // The station core.
      const station = stations[Math.floor(rand() * stations.length)]
      out[i * 3] = station[0] + gaussian(rand) * 0.09
      out[i * 3 + 1] = station[1] + gaussian(rand) * 0.09
      out[i * 3 + 2] = station[2] + gaussian(rand) * 0.09
    } else {
      // Streams of work handed from one station to the next.
      const segment = Math.floor(rand() * 4)
      const a = stations[segment]
      const b = stations[segment + 1]
      const t = rand()
      const lane = (Math.floor(rand() * 3) - 1) * 0.11
      const arc = Math.sin(t * Math.PI) * 0.16
      out[i * 3] = lerp(a[0], b[0], t)
      out[i * 3 + 1] = lerp(a[1], b[1], t) + arc + lane + gaussian(rand) * 0.01
      out[i * 3 + 2] = lerp(a[2], b[2], t) + lane * 0.6 + gaussian(rand) * 0.01
    }
  }
  return out
}

/** A point on the perimeter of a rounded rectangle centred on the origin. */
function roundedRectPoint(width: number, height: number, radius: number, t: number): [number, number] {
  const straightW = width - 2 * radius
  const straightH = height - 2 * radius
  const arc = (Math.PI * radius) / 2
  const perimeter = 2 * straightW + 2 * straightH + 4 * arc
  let d = t * perimeter
  const halfW = width / 2
  const halfH = height / 2

  const corner = (cx: number, cy: number, start: number, distance: number): [number, number] => {
    const angle = start + distance / radius
    return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]
  }

  if (d < straightW) return [-halfW + radius + d, halfH]
  d -= straightW
  if (d < arc) return corner(halfW - radius, halfH - radius, Math.PI / 2, -d)
  d -= arc
  if (d < straightH) return [halfW, halfH - radius - d]
  d -= straightH
  if (d < arc) return corner(halfW - radius, -halfH + radius, 0, -d)
  d -= arc
  if (d < straightW) return [halfW - radius - d, -halfH]
  d -= straightW
  if (d < arc) return corner(-halfW + radius, -halfH + radius, -Math.PI / 2, -d)
  d -= arc
  if (d < straightH) return [-halfW, -halfH + radius + d]
  d -= straightH
  return corner(-halfW + radius, halfH - radius, Math.PI, -d)
}

function productShapes(count: number, rand: () => number): Float32Array {
  type Shape = { weight: number; sample: () => Vec3 }
  const outline = (cx: number, cy: number, z: number, w: number, h: number, r: number) => (): Vec3 => {
    const [x, y] = roundedRectPoint(w, h, r, rand())
    return [cx + x + gaussian(rand) * 0.004, cy + y + gaussian(rand) * 0.004, z]
  }
  const fill = (cx: number, cy: number, z: number, w: number, h: number) => (): Vec3 => [
    cx + (rand() - 0.5) * w,
    cy + (rand() - 0.5) * h,
    z,
  ]

  // Browser window on the right, phone overlapping in front on the left.
  const bx = 0.75
  const px = -1.95
  const shapes: Shape[] = [
    { weight: 20, sample: outline(bx, 0, -0.25, 3.7, 2.45, 0.14) },
    { weight: 5, sample: fill(bx, 0.98, -0.25, 3.7, 0.012) },
    { weight: 2, sample: fill(bx - 1.6, 1.1, -0.25, 0.3, 0.05) },
    { weight: 5, sample: fill(bx - 1.25, -0.12, -0.2, 0.012, 2.1) },
    { weight: 4, sample: fill(bx - 1.55, 0.5, -0.2, 0.42, 0.05) },
    { weight: 3, sample: fill(bx - 1.55, 0.25, -0.2, 0.42, 0.03) },
    { weight: 3, sample: fill(bx - 1.55, 0.05, -0.2, 0.42, 0.03) },
    { weight: 7, sample: outline(bx - 0.6, 0.42, -0.12, 0.95, 0.72, 0.06) },
    { weight: 7, sample: outline(bx + 0.45, 0.42, -0.12, 0.95, 0.72, 0.06) },
    { weight: 7, sample: outline(bx + 1.38, 0.42, -0.12, 0.7, 0.72, 0.06) },
    // A bar chart in the lower panel.
    ...[0.25, 0.5, 0.38, 0.72, 0.6, 0.9].map((height, index) => ({
      weight: 3,
      sample: fill(bx - 0.85 + index * 0.42, -0.95 + height / 2, -0.1, 0.2, height),
    })),
    { weight: 16, sample: outline(px, -0.05, 0.35, 1.3, 2.6, 0.2) },
    { weight: 2, sample: fill(px, 1.08, 0.35, 0.34, 0.03) },
    { weight: 5, sample: outline(px, 0.55, 0.42, 0.98, 0.62, 0.07) },
    { weight: 3, sample: fill(px, 0.0, 0.42, 0.98, 0.04) },
    { weight: 3, sample: fill(px - 0.15, -0.2, 0.42, 0.68, 0.04) },
    { weight: 3, sample: fill(px, -0.4, 0.42, 0.98, 0.04) },
    { weight: 6, sample: outline(px, -0.9, 0.42, 0.98, 0.3, 0.14) },
  ]

  const total = shapes.reduce((sum, shape) => sum + shape.weight, 0)
  const out = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    let pick = rand() * total
    let chosen = shapes[0]
    for (const shape of shapes) {
      pick -= shape.weight
      if (pick <= 0) {
        chosen = shape
        break
      }
    }
    const [x, y, z] = chosen.sample()
    out[i * 3] = x
    out[i * 3 + 1] = y
    out[i * 3 + 2] = z
  }
  return out
}

function core(count: number, rand: () => number): Float32Array {
  const out = new Float32Array(count * 3)
  const golden = Math.PI * (3 - Math.sqrt(5))
  const sphereCount = Math.floor(count * 0.74)
  for (let i = 0; i < count; i++) {
    if (i < sphereCount) {
      const y = 1 - (i / (sphereCount - 1)) * 2
      const ring = Math.sqrt(1 - y * y)
      const theta = golden * i
      const radius = 1.45
      out[i * 3] = Math.cos(theta) * ring * radius
      out[i * 3 + 1] = y * radius
      out[i * 3 + 2] = Math.sin(theta) * ring * radius
    } else {
      const angle = rand() * Math.PI * 2
      const orbit = i % 2 === 0 ? 2.15 : 2.55
      const tilt = i % 2 === 0 ? 0.42 : -0.3
      const x = Math.cos(angle) * orbit
      const z = Math.sin(angle) * orbit
      out[i * 3] = x + gaussian(rand) * 0.012
      out[i * 3 + 1] = z * Math.sin(tilt) + gaussian(rand) * 0.012
      out[i * 3 + 2] = z * Math.cos(tilt)
    }
  }
  return out
}

// ── Shaders ───────────────────────────────────────────────────────────────────

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 p1;
  attribute vec3 p2;
  attribute vec3 p3;
  attribute vec3 p4;
  attribute float aRand;
  attribute float aSize;
  attribute float aTone;

  uniform float uStage;
  uniform float uTime;
  uniform float uScale;

  varying float vAlpha;
  varying float vTone;

  float blend(float index) {
    float t = clamp((uStage - index) * 1.35 - aRand * 0.35, 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
  }

  void main() {
    vec3 p = mix(position, p1, blend(0.0));
    p = mix(p, p2, blend(1.0));
    p = mix(p, p3, blend(2.0));
    p = mix(p, p4, blend(3.0));

    // Particles scatter while travelling between formations.
    float travel = sin(3.14159265 * fract(uStage)) * step(uStage, 3.999);
    vec3 dir = normalize(vec3(sin(aRand * 40.0), cos(aRand * 57.0), sin(aRand * 91.0)));
    p += dir * travel * (0.25 + aRand * 0.6);

    // Raw signal drifts freely; structured formations only breathe.
    float loose = 1.0 - clamp(uStage, 0.0, 1.0);
    float drift = 0.022 + loose * 0.16;
    p += drift * vec3(
      sin(uTime * 0.6 + aRand * 50.0),
      cos(uTime * 0.5 + aRand * 33.0),
      sin(uTime * 0.7 + aRand * 71.0)
    );

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uScale / -mv.z;

    float twinkle = 0.72 + 0.28 * sin(uTime * 1.7 + aRand * 120.0);
    float depth = smoothstep(13.0, 3.5, -mv.z);
    vAlpha = twinkle * depth;
    vTone = aTone;
  }
`

const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform float uOpacity;

  varying float vAlpha;
  varying float vTone;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float disc = smoothstep(0.5, 0.05, d);
    vec3 paper = vec3(0.95, 0.93, 0.86);
    vec3 lime = vec3(0.78, 1.0, 0.30);
    vec3 cyan = vec3(0.43, 0.90, 1.0);
    vec3 color = paper;
    color = mix(color, lime, step(0.70, vTone));
    color = mix(color, cyan, step(0.92, vTone));
    float strength = mix(0.55, 1.0, step(0.70, vTone));
    gl_FragColor = vec4(color, disc * vAlpha * uOpacity * strength);
  }
`

// ── Scene ─────────────────────────────────────────────────────────────────────

const CAMERA_DISTANCE = [7.6, 6.0, 7.4, 7.2, 6.6]
const SWAY = [1, 1, 0.35, 0.12, 1]

function sampleByStage(values: number[], stage: number): number {
  const clamped = Math.min(Math.max(stage, 0), values.length - 1)
  const index = Math.min(Math.floor(clamped), values.length - 2)
  return lerp(values[index], values[index + 1], clamped - index)
}

export function createJourney(
  canvas: HTMLCanvasElement,
  options: { onStage?: (stage: number) => void } = {},
): JourneyHandle {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const narrow = window.innerWidth < 820
  const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4
  const count = narrow ? 7000 : lowPower ? 10000 : 18000

  const renderer = new WebGLRenderer({
    canvas,
    antialias: false,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  const camera = new PerspectiveCamera(42, 1, 0.1, 60)
  const group = new Group()
  scene.add(group)

  const rand = mulberry32(20261125)
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(signalCloud(count, rand), 3))
  geometry.setAttribute('p1', new BufferAttribute(knowledgeGraph(count, rand), 3))
  geometry.setAttribute('p2', new BufferAttribute(agentPipeline(count, rand), 3))
  geometry.setAttribute('p3', new BufferAttribute(productShapes(count, rand), 3))
  geometry.setAttribute('p4', new BufferAttribute(core(count, rand), 3))

  const randoms = new Float32Array(count)
  const sizes = new Float32Array(count)
  const tones = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    randoms[i] = rand()
    sizes[i] = 0.5 + Math.pow(rand(), 3) * 1.6
    tones[i] = rand()
  }
  geometry.setAttribute('aRand', new BufferAttribute(randoms, 1))
  geometry.setAttribute('aSize', new BufferAttribute(sizes, 1))
  geometry.setAttribute('aTone', new BufferAttribute(tones, 1))

  const material = new ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
    uniforms: {
      uStage: { value: 0 },
      uTime: { value: 0 },
      uScale: { value: 1 },
      uOpacity: { value: 1 },
    },
  })

  const points = new Points(geometry, material)
  points.frustumCulled = false
  group.add(points)

  // ── Scroll anchors ──────────────────────────────────────────────────────────
  let anchors: Anchor[] = []
  let viewportW = 1
  let viewportH = 1

  const measure = () => {
    viewportW = window.innerWidth
    viewportH = window.innerHeight
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75)
    renderer.setPixelRatio(pixelRatio)
    renderer.setSize(viewportW, viewportH, false)
    camera.aspect = viewportW / viewportH
    camera.updateProjectionMatrix()
    material.uniforms.uScale.value = viewportH * pixelRatio * 0.034

    const sideFor = (value: string | undefined) => (value === 'left' ? -1 : value === 'right' ? 1 : 0)
    anchors = Array.from(document.querySelectorAll<HTMLElement>('[data-stage]'))
      .map((element) => {
        const rect = element.getBoundingClientRect()
        return {
          center: rect.top + window.scrollY + rect.height / 2,
          stage: Number(element.dataset.stage),
          side: sideFor(element.dataset.object),
          dim: element.dataset.dim ? Number(element.dataset.dim) : 1,
        }
      })
      .sort((a, b) => a.center - b.center)
  }

  const target = { stage: 0, side: 0, dim: 1 }
  const current = { stage: 0, side: 0, dim: 1 }

  const readScroll = () => {
    if (anchors.length === 0) return
    const focus = window.scrollY + viewportH / 2
    let from = anchors[0]
    let to = anchors[0]
    if (focus >= anchors[anchors.length - 1].center) {
      from = to = anchors[anchors.length - 1]
    } else {
      for (let i = 0; i < anchors.length - 1; i++) {
        if (focus >= anchors[i].center && focus < anchors[i + 1].center) {
          from = anchors[i]
          to = anchors[i + 1]
          break
        }
      }
    }
    const span = to.center - from.center
    const raw = span > 0 ? Math.min(Math.max((focus - from.center) / span, 0), 1) : 0
    // Hold each formation while its section is centred, travel in between.
    const t = Math.min(Math.max((raw - 0.18) / 0.64, 0), 1)
    const eased = t * t * (3 - 2 * t)
    target.stage = lerp(from.stage, to.stage, eased)
    target.side = lerp(from.side, to.side, eased)
    target.dim = lerp(from.dim, to.dim, eased)
  }

  const pointer = { x: 0, y: 0 }
  const onPointer = (event: PointerEvent) => {
    pointer.x = (event.clientX / viewportW) * 2 - 1
    pointer.y = (event.clientY / viewportH) * 2 - 1
  }

  let frame = 0
  let last = performance.now()
  let elapsed = 0
  let reportedStage = -1
  const smoothPointer = { x: 0, y: 0 }

  const render = (now: number) => {
    frame = requestAnimationFrame(render)
    const delta = Math.min((now - last) / 1000, 0.05)
    last = now
    if (document.hidden) return
    if (!reducedMotion) elapsed += delta

    const ease = 1 - Math.exp(-delta * (reducedMotion ? 30 : 5.5))
    current.stage += (target.stage - current.stage) * ease
    current.side += (target.side - current.side) * ease
    current.dim += (target.dim - current.dim) * ease
    smoothPointer.x += (pointer.x - smoothPointer.x) * ease * 0.6
    smoothPointer.y += (pointer.y - smoothPointer.y) * ease * 0.6

    const stage = current.stage
    const wide = viewportW >= 980
    const sway = sampleByStage(SWAY, stage)
    const travel = Math.sin(Math.PI * (stage % 1)) * (stage < STAGE_COUNT - 1 ? 1 : 0)

    material.uniforms.uStage.value = stage
    material.uniforms.uTime.value = elapsed
    material.uniforms.uOpacity.value = current.dim * (wide ? 1 : 0.5)

    const baseDistance = sampleByStage(CAMERA_DISTANCE, stage)
    const halfWidth = Math.tan((camera.fov * Math.PI) / 360) * baseDistance * camera.aspect
    const fit = Math.min(Math.max(camera.aspect * 0.78, 0.5), 1)
    group.scale.setScalar(wide ? Math.min(1, halfWidth / 4.9) : fit)
    // Sit the object in the half of the screen the copy leaves free.
    group.position.x = wide ? current.side * halfWidth * 0.5 : 0
    group.position.y = wide ? 0 : 0.2
    group.rotation.y = Math.sin(elapsed * 0.16) * 0.55 * sway + smoothPointer.x * 0.22 + travel * 0.5
    group.rotation.x = Math.sin(elapsed * 0.11) * 0.16 * sway + smoothPointer.y * 0.12

    // Dolly in while travelling so each chapter feels like flying through.
    camera.position.z = baseDistance - travel * 1.5
    camera.position.x = smoothPointer.x * 0.25
    camera.position.y = -smoothPointer.y * 0.18
    camera.lookAt(group.position.x * 0.12, 0, 0)

    renderer.render(scene, camera)

    const rounded = Math.round(stage)
    if (rounded !== reportedStage) {
      reportedStage = rounded
      options.onStage?.(rounded)
    }
  }

  const onResize = () => {
    measure()
    readScroll()
  }

  measure()
  readScroll()
  current.stage = target.stage
  current.side = target.side
  current.dim = target.dim

  window.addEventListener('scroll', readScroll, { passive: true })
  window.addEventListener('resize', onResize)
  window.addEventListener('pointermove', onPointer, { passive: true })
  // Fonts and late layout shift section positions, so measure again when they settle.
  const observer = new ResizeObserver(onResize)
  observer.observe(document.body)
  frame = requestAnimationFrame(render)

  return {
    destroy: () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', readScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
