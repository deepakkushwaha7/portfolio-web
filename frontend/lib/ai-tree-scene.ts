/**
 * The 3D tree on /ai-learning-tree.
 *
 * Everything is generated from content/ai-learning-tree.data.ts: the trunk and
 * branches are tapered, bark-textured limbs, children spread around their
 * parent on a golden-angle spiral, and every concept, tool or course is an
 * instanced fruit hanging from its branch. Twigs and leaves are grown along the
 * branches from a fixed seed, so the tree looks the same on every visit.
 * Nothing is placed by hand, so adding a node to the data file grows the tree.
 *
 * This module is imported lazily, after the page content has painted. It makes
 * no network requests.
 */

import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Fog,
  GridHelper,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedMesh,
  LatheGeometry,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  QuadraticBezierCurve3,
  Quaternion,
  Raycaster,
  RepeatWrapping,
  SRGBColorSpace,
  Scene,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Curve,
  type Material,
} from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

import type { TreeNode } from '@/content/ai-learning-tree.data'
import { MAIN_BRANCHES, type FruitKind, type LearnState } from '@/lib/ai-tree'

export type TreeSceneOptions = {
  /** An empty, absolutely positioned element over the canvas; labels are added to it. */
  labels: HTMLElement
  reducedMotion: boolean
  onSelect: (id: string) => void
}

export type TreeSceneHandle = {
  /** Highlight a node and, unless `fly` is false, move the camera to it. */
  select: (id: string | null, fly?: boolean) => void
  setStates: (states: Record<string, LearnState>) => void
  setHidden: (kinds: FruitKind[]) => void
  /** Widths in CSS pixels covered by the controls (left) and the side panel (right), so the subject stays in view. */
  setInset: (left: number, right: number) => void
  zoom: (factor: number) => void
  reset: () => void
  destroy: () => void
}

/** The page background (app/globals.css). Fruit colours match --k-concept, --k-tool and --k-course. */
const BG = 0x06070a
const ACCENT = 0xc8ff4d
export const FRUIT_COLORS: Record<FruitKind, number> = { concept: 0xf0483a, tool: 0xffc533, course: 0x8f7bff }
/** An unripe fruit is pale; it takes its colour as the learner makes progress. */
const UNRIPE = new Color(0xd6d0ae)
const LEAF_TONES = [0x2f6a2c, 0x3f7f31, 0x558f38, 0x6fa040, 0x8aae48]

const UP = new Vector3(0, 1, 0)
const X_AXIS = new Vector3(1, 0, 0)
const Z_AXIS = new Vector3(0, 0, 1)
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const HOME = { position: new Vector3(13.6, 8.4, 22.5), target: new Vector3(0, 5.1, 0) }

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Small deterministic PRNG, so twigs and leaves are identical on every visit. */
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

/** A stable number in [0, 2π) from an id, so each branch starts its spiral differently. */
function phaseOf(id: string): number {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0
  return ((hash >>> 0) % 628) / 100
}

// ── Layout ────────────────────────────────────────────────────────────────────

type Limb = {
  id: string | null
  curve: Curve<Vector3>
  r0: number
  r1: number
  segments: number
  sides: number
  /** Extra width at the base, for the trunk's root flare. */
  flare?: number
}
type Leaf = { position: Vector3; direction: Vector3; size: number; tone: number }
type Fruit = { id: string; kind: FruitKind; position: Vector3; anchor: Vector3 }
type Spot = { position: Vector3; label: Vector3; view: number; level: 'main' | 'branch' | 'fruit'; kind?: FruitKind }

function layout() {
  const limbs: Limb[] = []
  const twigs: Limb[] = []
  const foliage: Leaf[] = []
  const fruits: Fruit[] = []
  const spots = new Map<string, Spot>()
  const rand = mulberry32(20261128)

  /** A frame around a point on a curve: the tangent and a direction pointing out of the limb at `angle`. */
  const frameAt = (curve: Curve<Vector3>, t: number, angle: number) => {
    const point = curve.getPointAt(t)
    const tangent = curve.getTangentAt(t).normalize()
    const u = new Vector3().crossVectors(tangent, Math.abs(tangent.y) > 0.9 ? X_AXIS : UP).normalize()
    const w = new Vector3().crossVectors(tangent, u).normalize()
    const radial = u.multiplyScalar(Math.cos(angle)).add(w.multiplyScalar(Math.sin(angle))).normalize()
    return { point, tangent, radial }
  }

  /** Grow leafy twigs along a limb, reaching up and out towards the light. */
  const sprout = (curve: Curve<Vector3>, from: number, radiusAt: (t: number) => number) => {
    const steps = Math.max(2, Math.round((curve.getLength() * (1 - from)) / 0.19))
    for (let step = 0; step < steps; step++) {
      const t = Math.min(1, from + ((1 - from) * (step + 0.5 + (rand() - 0.5) * 0.7)) / steps)
      const { point, tangent, radial } = frameAt(curve, t, rand() * Math.PI * 2)
      const direction = tangent
        .multiplyScalar(0.4)
        .addScaledVector(radial, 0.8)
        .add(new Vector3(0, 0.35 + rand() * 0.55, 0))
        .normalize()
      const length = 0.45 + rand() * 0.75
      const start = point.addScaledVector(radial, radiusAt(t) * 0.6)
      const end = start.clone().addScaledVector(direction, length)
      const control = start
        .clone()
        .addScaledVector(direction, length * 0.5)
        .add(new Vector3((rand() - 0.5) * 0.16, 0.1, (rand() - 0.5) * 0.16))
      const twig = new QuadraticBezierCurve3(start, control, end)
      twigs.push({ id: null, curve: twig, r0: 0.024, r1: 0.006, segments: 4, sides: 5 })

      const leaves = 14 + Math.floor(rand() * 10)
      for (let leaf = 0; leaf < leaves; leaf++) {
        const at = Math.min(1, 0.2 + (0.8 * (leaf + rand() * 0.6)) / (leaves - 1))
        const out = new Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize()
        foliage.push({
          position: twig.getPoint(at),
          direction: twig.getTangent(at).multiplyScalar(0.55).addScaledVector(out, 0.85).add(new Vector3(0, -0.12, 0)).normalize(),
          size: 0.62 + rand() * 0.5,
          tone: rand(),
        })
      }
    }
  }

  /** Hang a host's children along its curve, spiralling around it. */
  const place = (
    children: TreeNode[],
    curve: Curve<Vector3>,
    from: number,
    to: number,
    radiusAt: (t: number) => number,
    depth: number,
    sign: number,
    phase: number,
  ) => {
    children.forEach((child, index) => {
      const t = from + ((to - from) * (index + 1)) / children.length
      const { point, tangent, radial } = frameAt(curve, t, phase + index * GOLDEN_ANGLE)
      const radius = radiusAt(t)

      if (child.kind === 'branch') {
        const direction = tangent
          .clone()
          .multiplyScalar(0.5)
          .addScaledVector(radial, 0.9)
          .add(new Vector3(0, 0.32 * sign, 0))
          .normalize()
        grow(child, point.clone().addScaledVector(radial, radius * 0.5), direction, depth + 1, sign)
        return
      }

      // A fruit hangs straight down on a short stem from the side of its branch.
      const anchor = point.clone().addScaledVector(radial, radius * 0.85 + 0.12)
      const position = anchor.clone().addScaledVector(radial, 0.08)
      position.y -= 0.4
      fruits.push({ id: child.id, kind: child.kind, position, anchor })
      spots.set(child.id, {
        position,
        label: position.clone().add(new Vector3(0, -0.34, 0)),
        view: 3.6,
        level: 'fruit',
        kind: child.kind,
      })
    })
  }

  /** One branch: a gently arched, tapered limb with its children along it. */
  const grow = (node: TreeNode, start: Vector3, direction: Vector3, depth: number, sign: number, base?: number) => {
    const children = node.children ?? []
    const main = depth <= 1
    const length = (base ?? (main ? 2.3 : 1.25)) + children.length * (main ? 0.3 : 0.27)
    // An arch with a little wander, so no two limbs are the same shape.
    const wander = () => (rand() - 0.5) * length * 0.1
    const along = (share: number, lift: number) =>
      start
        .clone()
        .addScaledVector(direction, length * share)
        .add(new Vector3(wander(), sign * length * lift + wander() * 0.5, wander()))
    const curve = new CatmullRomCurve3([start, along(0.34, 0.12), along(0.68, 0.13), along(1, 0)])
    const r0 = main ? 0.27 : depth === 2 ? 0.13 : 0.07
    const r1 = r0 * 0.34
    limbs.push({ id: node.id, curve, r0, r1, segments: main ? 26 : 16, sides: main ? 12 : 8 })
    if (sign > 0) sprout(curve, main ? 0.28 : 0.15, (t) => lerp(r0, r1, t))
    spots.set(node.id, {
      position: curve.getPointAt(0.55),
      label: curve.getPointAt(main ? 0.74 : 0.5).add(new Vector3(0, sign * (main ? 0.55 : 0.3), 0)),
      view: length * 1.35 + (main ? 5.5 : 3.6),
      level: main ? 'main' : 'branch',
    })
    place(children, curve, 0.3, 1, (t) => lerp(r0, r1, t), depth, sign, phaseOf(node.id))
  }

  const trunkNode = MAIN_BRANCHES.find((node) => node.role === 'trunk')
  const rootNodes = MAIN_BRANCHES.filter((node) => node.role === 'roots')
  const crownNodes = MAIN_BRANCHES.filter((node) => node.role === 'crown')
  const sideNodes = MAIN_BRANCHES.filter((node) => !node.role)

  // The trunk: machine learning, with its own children on the lower third.
  const trunk = new CatmullRomCurve3([
    new Vector3(0, 0, 0),
    new Vector3(0.18, 2.6, 0.1),
    new Vector3(-0.12, 5.4, -0.14),
    new Vector3(0.1, 8, 0.08),
    new Vector3(0, 10.2, 0),
  ])
  const trunkRadius = (t: number) => lerp(0.64, 0.25, t)
  limbs.push({ id: trunkNode?.id ?? null, curve: trunk, r0: trunkRadius(0), r1: trunkRadius(1), segments: 56, sides: 18, flare: 0.75 })
  if (trunkNode) {
    const position = trunk.getPointAt(0.2)
    spots.set(trunkNode.id, { position, label: trunk.getPointAt(0.3).add(new Vector3(0.75, 0, 0.75)), view: 10, level: 'main' })
    place(trunkNode.children ?? [], trunk, 0.1, 0.37, trunkRadius, 1, 1, 0.6)
  }

  // The main branches, spiralling up the trunk; higher branches reach more steeply upward.
  sideNodes.forEach((node, index) => {
    const share = sideNodes.length > 1 ? index / (sideNodes.length - 1) : 0.5
    const t = 0.43 + 0.47 * share
    const angle = 1.2 + index * GOLDEN_ANGLE
    const radial = new Vector3(Math.cos(angle), 0, Math.sin(angle))
    const direction = radial.clone().add(new Vector3(0, 0.16 + 0.26 * share, 0)).normalize()
    grow(node, trunk.getPointAt(t).addScaledVector(radial, trunkRadius(t) * 0.5), direction, 1, 1)
  })

  // The crown: the leader shoot above the last branch.
  crownNodes.forEach((node, index) => {
    const lean = new Vector3(0.06 + index * 0.5, 1, 0.04).normalize()
    grow(node, trunk.getPointAt(1), lean, 1, 1, 1.5)
  })

  // The roots: a short taproot below ground with the foundations spreading from it.
  rootNodes.forEach((node, index) => {
    const lean = new Vector3(index * 0.4, -1, 0).normalize()
    grow(node, new Vector3(0, 0.3, 0), lean, 1, -1, 0.55)
  })
  // Surface roots spreading from the flare, then diving into the soil.
  for (let i = 0; i < 8; i++) {
    const angle = 0.4 + i * GOLDEN_ANGLE
    const reach = 1.7 + rand() * 1.3
    const start = new Vector3(Math.cos(angle) * 0.3, 0.3, Math.sin(angle) * 0.3)
    const end = new Vector3(Math.cos(angle) * reach, -0.5 - rand() * 0.6, Math.sin(angle) * reach)
    const control = new Vector3(Math.cos(angle) * reach * 0.55, 0.12, Math.sin(angle) * reach * 0.55)
    limbs.push({ id: null, curve: new QuadraticBezierCurve3(start, control, end), r0: 0.17, r1: 0.02, segments: 14, sides: 8 })
  }

  // Keep a clear space around every fruit, so leaves never hide what a learner is looking for.
  const clear = foliage.filter((leaf) => !fruits.some((fruit) => fruit.position.distanceToSquared(leaf.position) < 0.3))

  return { limbs, twigs, foliage: clear, fruits, spots }
}

// ── Geometry ──────────────────────────────────────────────────────────────────

/** A tapered limb with bark UVs. Ridges and a base flare keep it from reading as a plain pipe. */
function tubeGeometry(limb: Limb): BufferGeometry {
  const { curve, segments, sides } = limb
  const frames = curve.computeFrenetFrames(segments, false)
  const length = curve.getLength()
  const count = (segments + 1) * (sides + 1)
  const positions = new Float32Array(count * 3)
  const normals = new Float32Array(count * 3)
  const uvs = new Float32Array(count * 2)
  const indices: number[] = []
  const point = new Vector3()
  const around = Math.max(1, Math.round(limb.r0 * 5))
  let offset = 0
  let uv = 0
  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    curve.getPointAt(t, point)
    // The last ring closes to a point, so a branch ends in a tip instead of an open pipe.
    const taper = i === segments ? limb.r1 * 0.05 : lerp(limb.r0, limb.r1, t)
    const base = taper * (1 + (limb.flare ?? 0) * Math.exp(-t * 16))
    for (let j = 0; j <= sides; j++) {
      const turn = (j % sides) / sides
      const angle = turn * Math.PI * 2
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const nx = frames.normals[i].x * cos + frames.binormals[i].x * sin
      const ny = frames.normals[i].y * cos + frames.binormals[i].y * sin
      const nz = frames.normals[i].z * cos + frames.binormals[i].z * sin
      // Shallow ridges that drift along the limb, deeper where the trunk flares into roots.
      const ridge = Math.sin(angle * 5 + t * 9) * 0.045 + Math.sin(angle * 3 - t * 5) * (0.03 + (limb.flare ?? 0) * 0.12 * Math.exp(-t * 16))
      const radius = base * (1 + ridge)
      normals[offset] = nx
      normals[offset + 1] = ny
      normals[offset + 2] = nz
      positions[offset++] = point.x + nx * radius
      positions[offset++] = point.y + ny * radius
      positions[offset++] = point.z + nz * radius
      uvs[uv++] = (j / sides) * around
      uvs[uv++] = (t * length) / 1.6
    }
  }
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < sides; j++) {
      const a = i * (sides + 1) + j
      const b = a + sides + 1
      indices.push(a, b, a + 1, b, b + 1, a + 1)
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new BufferAttribute(normals, 3))
  geometry.setAttribute('uv', new BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  return geometry
}

/** Bark drawn once on a canvas: long vertical furrows over a warm brown. No image file is fetched. */
function barkTexture(): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 512
  const context = canvas.getContext('2d')!
  const rand = mulberry32(11)
  context.fillStyle = '#8c6547'
  context.fillRect(0, 0, 256, 512)
  for (let i = 0; i < 520; i++) {
    const x = rand() * 256
    const y = rand() * 512
    const height = 40 + rand() * 220
    const shade = rand()
    context.strokeStyle =
      shade < 0.5 ? `rgba(48, 30, 18, ${0.2 + rand() * 0.4})` : `rgba(190, 150, 110, ${0.12 + rand() * 0.25})`
    context.lineWidth = 1 + rand() * 3.5
    context.beginPath()
    context.moveTo(x, y)
    context.bezierCurveTo(x + (rand() - 0.5) * 14, y + height * 0.33, x + (rand() - 0.5) * 14, y + height * 0.66, x + (rand() - 0.5) * 10, y + height)
    context.stroke()
    // Draw again one tile up, so the furrows wrap without a seam.
    context.beginPath()
    context.moveTo(x, y - 512)
    context.lineTo(x, y - 512 + height)
    context.stroke()
  }
  const texture = new CanvasTexture(canvas)
  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

/** One leaf: a pointed oval, folded slightly along the midrib and curled at the tip, pointing along +Z. */
function leafShape(): BufferGeometry {
  const steps = 6
  const length = 0.26
  const vertices: number[] = []
  const indices: number[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const half = 0.07 * Math.sin(Math.PI * Math.pow(t, 0.75)) // widest before the middle, pointed at the tip
    const z = t * length
    const droop = -0.03 * t * t
    vertices.push(-half, 0.022 * Math.sin(Math.PI * t) + droop, z, 0, droop, z, half, 0.022 * Math.sin(Math.PI * t) + droop, z)
    if (i < steps) {
      const a = i * 3
      indices.push(a, a + 1, a + 3, a + 1, a + 4, a + 3, a + 1, a + 2, a + 4, a + 2, a + 5, a + 4)
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(vertices), 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

/** Kind is shown by shape as well as colour: apple, pear, cluster of berries. */
function fruitGeometries(): Record<FruitKind, BufferGeometry> {
  const profile = (points: [number, number][]) => new LatheGeometry(points.map(([x, y]) => new Vector2(x, y)), 22)
  const apple = profile([
    [0, -0.13],
    [0.07, -0.15],
    [0.14, -0.09],
    [0.165, 0.01],
    [0.14, 0.1],
    [0.07, 0.145],
    [0, 0.12],
  ])
  const pear = profile([
    [0, -0.17],
    [0.09, -0.165],
    [0.145, -0.09],
    [0.135, 0],
    [0.09, 0.08],
    [0.06, 0.15],
    [0.035, 0.2],
    [0, 0.21],
  ])
  const berryAt: [number, number, number][] = [
    [0, 0.07, 0],
    [0.08, 0.02, 0.03],
    [-0.07, 0.02, 0.05],
    [0, 0.01, -0.085],
    [0.04, -0.07, 0.02],
    [-0.04, -0.075, -0.03],
    [0, -0.14, 0],
  ]
  const berries = mergeGeometries(
    berryAt.map(([x, y, z]) => new IcosahedronGeometry(0.072, 1).translate(x, y, z)),
    false,
  )
  return { concept: apple, tool: pear, course: berries }
}

// ── Scene ─────────────────────────────────────────────────────────────────────

export function createTreeScene(canvas: HTMLCanvasElement, options: TreeSceneOptions): TreeSceneHandle {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.setClearColor(BG, 1)

  const scene = new Scene()
  scene.fog = new Fog(BG, 30, 82)
  const camera = new PerspectiveCamera(42, 1, 0.1, 200)
  camera.position.copy(HOME.position)

  // Sky from above, earth from below, a warm sun and a cool rim light.
  scene.add(new HemisphereLight(0xdbeaff, 0x4a3a28, 1.25))
  const key = new DirectionalLight(0xfff0d2, 2.3)
  key.position.set(7, 15, 9)
  scene.add(key)
  const fill = new DirectionalLight(0xa9c8ff, 0.7)
  fill.position.set(-9, 5, -7)
  scene.add(fill)

  const grid = new GridHelper(90, 90, 0x2b2d35, 0x15171c)
  const gridMaterial = grid.material as Material
  gridMaterial.transparent = true
  gridMaterial.opacity = 0.75
  scene.add(grid)

  const disposables: { dispose: () => void }[] = [grid.geometry, gridMaterial]
  const { limbs, twigs, foliage, fruits, spots } = layout()

  // Soil under the tree: translucent, so the roots and the foundations on them stay visible.
  const soilCanvas = document.createElement('canvas')
  soilCanvas.width = soilCanvas.height = 256
  const soilContext = soilCanvas.getContext('2d')!
  const soilFade = soilContext.createRadialGradient(128, 128, 0, 128, 128, 128)
  soilFade.addColorStop(0, 'rgba(46, 58, 30, 0.62)')
  soilFade.addColorStop(0.45, 'rgba(30, 40, 22, 0.42)')
  soilFade.addColorStop(1, 'rgba(10, 14, 10, 0)')
  soilContext.fillStyle = soilFade
  soilContext.fillRect(0, 0, 256, 256)
  const soilTexture = new CanvasTexture(soilCanvas)
  soilTexture.colorSpace = SRGBColorSpace
  const soilGeometry = new CircleGeometry(12, 56).rotateX(-Math.PI / 2)
  const soilMaterial = new MeshBasicMaterial({ map: soilTexture, transparent: true, depthWrite: false, side: DoubleSide })
  const soil = new Mesh(soilGeometry, soilMaterial)
  soil.position.y = 0.01
  scene.add(soil)
  disposables.push(soilTexture, soilGeometry, soilMaterial)

  // Trunk and branches: one mesh per limb, so each can be clicked and lit.
  const barkMap = barkTexture()
  const bark = new MeshStandardMaterial({ map: barkMap, bumpMap: barkMap, bumpScale: 1.3, roughness: 0.95, metalness: 0 })
  const barkLit = new MeshStandardMaterial({
    map: barkMap,
    bumpMap: barkMap,
    bumpScale: 1.3,
    roughness: 0.95,
    metalness: 0,
    color: 0xf4ffc0,
    emissive: ACCENT,
    emissiveIntensity: 0.42,
  })
  disposables.push(barkMap, bark, barkLit)

  // Twigs: one merged mesh. Leaves: one instanced mesh, tinted per leaf.
  if (twigs.length > 0) {
    const twigGeometry = mergeGeometries(twigs.map((twig) => tubeGeometry(twig)), false)
    const twigMesh = new Mesh(twigGeometry, bark)
    scene.add(twigMesh)
    disposables.push(twigGeometry)
  }
  const foliageGeometry = leafShape()
  const foliageMaterial = new MeshStandardMaterial({ side: DoubleSide, roughness: 0.62, metalness: 0 })
  const foliageMesh = new InstancedMesh(foliageGeometry, foliageMaterial, Math.max(foliage.length, 1))
  foliageMesh.count = foliage.length
  {
    const leafMatrix = new Matrix4()
    const leafTurn = new Quaternion()
    const leafRoll = new Quaternion()
    const leafScale = new Vector3()
    const leafColor = new Color()
    const mix = new Color()
    foliage.forEach((leaf, index) => {
      leafTurn.setFromUnitVectors(Z_AXIS, leaf.direction)
      leafRoll.setFromAxisAngle(Z_AXIS, leaf.tone * Math.PI * 2)
      leafMatrix.compose(leaf.position, leafTurn.multiply(leafRoll), leafScale.setScalar(leaf.size))
      foliageMesh.setMatrixAt(index, leafMatrix)
      const tone = leaf.tone * (LEAF_TONES.length - 1)
      leafColor.setHex(LEAF_TONES[Math.floor(tone)]).lerp(mix.setHex(LEAF_TONES[Math.ceil(tone)]), tone % 1)
      foliageMesh.setColorAt(index, leafColor)
    })
  }
  scene.add(foliageMesh)
  disposables.push(foliageGeometry, foliageMaterial, foliageMesh)
  const limbMeshes: Mesh[] = []
  const limbById = new Map<string, Mesh>()
  for (const limb of limbs) {
    const geometry = tubeGeometry(limb)
    disposables.push(geometry)
    const mesh = new Mesh(geometry, bark)
    mesh.userData.id = limb.id
    scene.add(mesh)
    if (limb.id) {
      limbMeshes.push(mesh)
      limbById.set(limb.id, mesh)
    }
  }

  // Fruits: one instanced mesh per shape, plus shared stems, leaves, halos and a hit target.
  const count = fruits.length
  const geometries = fruitGeometries()
  const fruitMaterial = new MeshStandardMaterial({ roughness: 0.32, metalness: 0.02 })
  const fruitMeshes = {} as Record<FruitKind, InstancedMesh>
  const slotOf: number[] = []
  const used: Record<FruitKind, number> = { concept: 0, tool: 0, course: 0 }
  fruits.forEach((fruit) => slotOf.push(used[fruit.kind]++))
  for (const kind of Object.keys(geometries) as FruitKind[]) {
    const mesh = new InstancedMesh(geometries[kind], fruitMaterial, Math.max(used[kind], 1))
    mesh.count = used[kind]
    fruitMeshes[kind] = mesh
    scene.add(mesh)
    disposables.push(geometries[kind])
  }
  disposables.push(fruitMaterial)

  const stemGeometry = new CylinderGeometry(0.011, 0.016, 1, 5).translate(0, 0.5, 0)
  const stemMaterial = new MeshStandardMaterial({ color: 0x5b4130, roughness: 1 })
  const stems = new InstancedMesh(stemGeometry, stemMaterial, Math.max(count, 1))
  const leafGeometry = new SphereGeometry(1, 8, 6).scale(0.1, 0.014, 0.05).translate(0.1, 0, 0)
  const leafMaterial = new MeshStandardMaterial({ color: 0x5f9a3c, roughness: 0.8, flatShading: true })
  const leaves = new InstancedMesh(leafGeometry, leafMaterial, Math.max(count, 1))
  const haloGeometry = new SphereGeometry(0.3, 14, 10)
  const haloMaterial = new MeshBasicMaterial({ transparent: true, opacity: 0.2, blending: AdditiveBlending, depthWrite: false })
  const halos = new InstancedMesh(haloGeometry, haloMaterial, Math.max(count, 1))
  const pickGeometry = new SphereGeometry(0.3, 8, 6)
  const pickMaterial = new MeshBasicMaterial({ visible: false })
  const picker = new InstancedMesh(pickGeometry, pickMaterial, Math.max(count, 1))
  for (const mesh of [stems, leaves, halos, picker]) {
    mesh.count = count
    scene.add(mesh)
  }
  disposables.push(stemGeometry, stemMaterial, leafGeometry, leafMaterial, haloGeometry, haloMaterial, pickGeometry, pickMaterial)

  // The marker around the selected fruit.
  const ringGeometry = new TorusGeometry(0.34, 0.012, 8, 56)
  const ringMaterial = new MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.95, depthTest: false })
  const ring = new Mesh(ringGeometry, ringMaterial)
  ring.visible = false
  ring.renderOrder = 5
  scene.add(ring)
  disposables.push(ringGeometry, ringMaterial)

  let states: Record<string, LearnState> = {}
  let hidden = new Set<FruitKind>()
  const matrix = new Matrix4()
  const quaternion = new Quaternion()
  const tilt = new Quaternion()
  const scale = new Vector3()
  const color = new Color()
  const ZERO = new Matrix4().makeScale(0, 0, 0)

  /** Ripeness: not started is pale and small, in progress is half colour, learned is full with a glow. */
  const paintFruits = () => {
    fruits.forEach((fruit, index) => {
      const slot = slotOf[index]
      const mesh = fruitMeshes[fruit.kind]
      if (hidden.has(fruit.kind)) {
        for (const target of [stems, leaves, halos, picker]) target.setMatrixAt(index, ZERO)
        mesh.setMatrixAt(slot, ZERO)
        return
      }
      const state = states[fruit.id] ?? 0
      const size = state === 2 ? 1.14 : state === 1 ? 0.94 : 0.76

      quaternion.setFromAxisAngle(UP, index * GOLDEN_ANGLE)
      tilt.setFromAxisAngle(X_AXIS, ((index % 5) - 2) * 0.06)
      quaternion.multiply(tilt)
      mesh.setMatrixAt(slot, matrix.compose(fruit.position, quaternion, scale.setScalar(size)))
      color.setHex(FRUIT_COLORS[fruit.kind])
      if (state < 2) color.lerp(UNRIPE, state === 1 ? 0.34 : 0.62)
      mesh.setColorAt(slot, color)

      const top = fruit.position.clone().add(new Vector3(0, 0.13 * size, 0))
      const stem = fruit.anchor.clone().sub(top)
      const stemLength = stem.length()
      quaternion.setFromUnitVectors(UP, stem.normalize())
      stems.setMatrixAt(index, matrix.compose(top, quaternion, scale.set(1, stemLength, 1)))

      quaternion.setFromAxisAngle(UP, index * GOLDEN_ANGLE * 1.7)
      tilt.setFromAxisAngle(new Vector3(0, 0, 1), 0.5)
      quaternion.multiply(tilt)
      leaves.setMatrixAt(index, matrix.compose(top, quaternion, scale.setScalar(size)))

      halos.setMatrixAt(index, state === 2 ? matrix.compose(fruit.position, quaternion.identity(), scale.setScalar(1)) : ZERO)
      halos.setColorAt(index, color.setHex(FRUIT_COLORS[fruit.kind]))
      picker.setMatrixAt(index, matrix.compose(fruit.position, quaternion.identity(), scale.setScalar(1)))
    })
    for (const mesh of [...Object.values(fruitMeshes), stems, leaves, halos, picker]) {
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
    picker.computeBoundingSphere()
  }
  paintFruits()

  // Labels: plain DOM over the canvas, so they always face the camera and stay sharp.
  type Label = { id: string; spot: Spot; element: HTMLButtonElement; on: boolean }
  const labels: Label[] = []
  const onLabelClick = (event: Event) => {
    const id = (event.currentTarget as HTMLElement).dataset.id
    if (id) options.onSelect(id)
  }
  const names = new Map<string, string>()
  const collect = (nodes: TreeNode[]) => {
    for (const node of nodes) {
      names.set(node.id, node.name)
      collect(node.children ?? [])
    }
  }
  collect(MAIN_BRANCHES)
  for (const [id, spot] of spots) {
    const element = document.createElement('button')
    element.type = 'button'
    element.tabIndex = -1
    element.className = `tree-label is-${spot.level}${spot.kind ? ` is-${spot.kind}` : ''}`
    element.dataset.id = id
    element.textContent = names.get(id) ?? id
    element.addEventListener('click', onLabelClick)
    options.labels.appendChild(element)
    labels.push({ id, spot, element, on: false })
  }

  // Camera.
  const controls = new OrbitControls(camera, canvas)
  controls.target.copy(HOME.target)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.minDistance = 1.8
  controls.maxDistance = 48
  controls.maxPolarAngle = Math.PI * 0.62
  controls.autoRotate = !options.reducedMotion
  controls.autoRotateSpeed = 0.45
  // The wheel scrolls the page until the visitor clicks into the tree.
  controls.enableZoom = false

  let flight: { position: Vector3; target: Vector3 } | null = null
  let selected: string | null = null
  let hovered: string | null = null
  let insetLeft = 0
  let insetRight = 0
  let width = 1
  let height = 1
  let homeScale = 1

  const flyTo = (position: Vector3, target: Vector3) => {
    if (options.reducedMotion) {
      camera.position.copy(position)
      controls.target.copy(target)
      controls.update()
      flight = null
    } else {
      flight = { position, target }
    }
  }

  const onControlStart = () => {
    controls.autoRotate = false
    flight = null
  }
  controls.addEventListener('start', onControlStart)

  const applyView = () => {
    camera.aspect = width / height
    // Shift the view so the subject is centred in the area the side panel leaves free.
    const shift = (insetRight - insetLeft) / 2
    if (shift !== 0 && width > (insetLeft + insetRight) * 1.4) camera.setViewOffset(width, height, shift, 0, width, height)
    else camera.clearViewOffset()
    camera.updateProjectionMatrix()
  }

  const resize = () => {
    const box = canvas.parentElement?.getBoundingClientRect()
    if (!box || box.width === 0 || box.height === 0) return
    width = box.width
    height = box.height
    renderer.setSize(width, height, false)
    // A narrow stage needs the camera further back to keep the whole tree in view.
    const next = Math.min(1.4, Math.max(1, 0.74 / (width / height)))
    if (next !== homeScale && !selected && !flight) {
      camera.position.sub(controls.target).multiplyScalar(next / homeScale).add(controls.target)
    }
    homeScale = next
    applyView()
  }
  const resizeObserver = new ResizeObserver(resize)
  if (canvas.parentElement) resizeObserver.observe(canvas.parentElement)
  resize()

  const focusLimb = (id: string | null) => {
    for (const mesh of limbMeshes) mesh.material = mesh.userData.id === id || mesh.userData.id === hovered ? barkLit : bark
  }

  const select = (id: string | null, fly = true) => {
    selected = id && spots.has(id) ? id : null
    focusLimb(selected)
    const spot = selected ? spots.get(selected) : undefined
    ring.visible = Boolean(spot && spot.level === 'fruit')
    if (!spot) return
    controls.autoRotate = false
    if (spot.level === 'fruit') ring.position.copy(spot.position)
    if (!fly) return
    const outward = new Vector3(spot.position.x, 0, spot.position.z)
    if (outward.length() < 0.7) outward.copy(camera.position).sub(controls.target).setY(0)
    outward.normalize()
    const position = spot.position.clone().addScaledVector(outward, spot.view)
    position.y = Math.max(spot.position.y + spot.view * (spot.level === 'fruit' ? 0.28 : 0.42), 0.9)
    flyTo(position, spot.position.clone())
  }

  // Picking.
  const raycaster = new Raycaster()
  const pointer = new Vector2()
  const targets = [picker, ...limbMeshes]
  const pick = (event: PointerEvent): string | null => {
    const box = canvas.getBoundingClientRect()
    pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, -((event.clientY - box.top) / box.height) * 2 + 1)
    raycaster.setFromCamera(pointer, camera)
    const hit = raycaster.intersectObjects(targets, false)[0]
    if (!hit) return null
    if (hit.object === picker) return hit.instanceId === undefined ? null : (fruits[hit.instanceId]?.id ?? null)
    return (hit.object.userData.id as string | null) ?? null
  }

  let down: { x: number; y: number } | null = null
  let pendingMove: PointerEvent | null = null
  const onPointerDown = (event: PointerEvent) => {
    down = { x: event.clientX, y: event.clientY }
    controls.enableZoom = true
  }
  const onPointerUp = (event: PointerEvent) => {
    if (!down) return
    const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y)
    down = null
    if (moved > 6) return
    const id = pick(event)
    if (id) options.onSelect(id)
  }
  const onPointerMove = (event: PointerEvent) => {
    pendingMove = event
  }
  const onPointerLeave = () => {
    pendingMove = null
    controls.enableZoom = false
    if (hovered) {
      hovered = null
      focusLimb(selected)
      canvas.style.cursor = ''
    }
  }
  canvas.addEventListener('pointerdown', onPointerDown)
  canvas.addEventListener('pointerup', onPointerUp)
  canvas.addEventListener('pointermove', onPointerMove)
  canvas.addEventListener('pointerleave', onPointerLeave)

  // Frame loop: paused while the canvas is off screen or the tab is hidden.
  const projected = new Vector3()
  let frame = 0
  let running = false
  let visible = true
  let last = performance.now()

  const updateLabels = () => {
    for (const label of labels) {
      const { spot } = label
      const distance = camera.position.distanceTo(spot.position)
      let on =
        spot.level === 'main' ||
        (spot.level === 'branch' && distance < 15) ||
        (spot.level === 'fruit' && !hidden.has(spot.kind!) && (distance < 6.2 || label.id === hovered || label.id === selected))
      if (on) {
        projected.copy(spot.label).project(camera)
        on = projected.z < 1 && Math.abs(projected.x) < 1.05 && Math.abs(projected.y) < 1.05
      }
      if (on) {
        const x = (projected.x * 0.5 + 0.5) * width
        const y = (-projected.y * 0.5 + 0.5) * height
        label.element.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
      }
      if (on !== label.on) {
        label.on = on
        label.element.classList.toggle('is-on', on)
      }
      const active = label.id === selected || label.id === hovered
      if (active !== label.element.classList.contains('is-active')) label.element.classList.toggle('is-active', active)
    }
  }

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now

    if (pendingMove) {
      const id = pick(pendingMove)
      pendingMove = null
      if (id !== hovered) {
        hovered = id
        focusLimb(selected)
        canvas.style.cursor = id ? 'pointer' : ''
      }
    }
    if (flight) {
      const k = 1 - Math.exp(-dt * 3.4)
      camera.position.lerp(flight.position, k)
      controls.target.lerp(flight.target, k)
      if (camera.position.distanceTo(flight.position) < 0.03) flight = null
    }
    controls.update()
    if (ring.visible) {
      ring.quaternion.copy(camera.quaternion)
      ring.scale.setScalar(options.reducedMotion ? 1 : 1 + Math.sin(now / 420) * 0.06)
    }
    renderer.render(scene, camera)
    updateLabels()
  }
  const setRunning = () => {
    const should = visible && !document.hidden
    if (should === running) return
    running = should
    if (running) {
      last = performance.now()
      frame = requestAnimationFrame(tick)
    } else {
      cancelAnimationFrame(frame)
    }
  }
  const intersection = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting)
    setRunning()
  })
  intersection.observe(canvas)
  document.addEventListener('visibilitychange', setRunning)
  setRunning()

  return {
    select,
    setStates(next) {
      states = next
      paintFruits()
    },
    setHidden(kinds) {
      hidden = new Set(kinds)
      paintFruits()
    },
    setInset(left, right) {
      insetLeft = left
      insetRight = right
      applyView()
    },
    zoom(factor) {
      controls.autoRotate = false
      flight = null
      const offset = camera.position.clone().sub(controls.target)
      const length = Math.min(controls.maxDistance, Math.max(controls.minDistance, offset.length() * factor))
      camera.position.copy(controls.target).add(offset.setLength(length))
    },
    reset() {
      const offset = HOME.position.clone().sub(HOME.target).multiplyScalar(homeScale)
      flyTo(HOME.target.clone().add(offset), HOME.target.clone())
    },
    destroy() {
      cancelAnimationFrame(frame)
      running = false
      intersection.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', setRunning)
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      controls.removeEventListener('start', onControlStart)
      controls.dispose()
      for (const label of labels) {
        label.element.removeEventListener('click', onLabelClick)
        label.element.remove()
      }
      for (const item of disposables) item.dispose()
      for (const mesh of [...Object.values(fruitMeshes), stems, leaves, halos, picker]) mesh.dispose()
      renderer.dispose()
    },
  }
}
