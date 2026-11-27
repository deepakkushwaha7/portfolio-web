/**
 * The 3D tree on /ai-learning-tree.
 *
 * Everything is generated from content/ai-learning-tree.data.ts: the trunk and
 * branches are tapered tubes, children spread around their parent on a
 * golden-angle spiral, and every concept, tool or course is an instanced fruit.
 * Nothing is placed by hand, so adding a node to the data file grows the tree.
 *
 * This module is imported lazily, after the page content has painted. It makes
 * no network requests.
 */

import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DirectionalLight,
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

/** The page colours (app/globals.css): fruit colours are the only strong ones. */
const BG = 0x06070a
const BARK = 0xb9b6ab
const BARK_LIT = 0xe4ff9a
const ACCENT = 0xc8ff4d
export const FRUIT_COLORS: Record<FruitKind, number> = { concept: 0xff6b5b, tool: 0xc8ff4d, course: 0x8f8bff }
const UNRIPE = new Color(0xa9a69d)

const UP = new Vector3(0, 1, 0)
const X_AXIS = new Vector3(1, 0, 0)
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const HOME = { position: new Vector3(13.6, 8.4, 22.5), target: new Vector3(0, 5.1, 0) }

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** A stable number in [0, 2π) from an id, so each branch starts its spiral differently. */
function phaseOf(id: string): number {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0
  return ((hash >>> 0) % 628) / 100
}

// ── Layout ────────────────────────────────────────────────────────────────────

type Limb = { id: string | null; curve: Curve<Vector3>; r0: number; r1: number; segments: number }
type Fruit = { id: string; kind: FruitKind; position: Vector3; anchor: Vector3 }
type Spot = { position: Vector3; label: Vector3; view: number; level: 'main' | 'branch' | 'fruit'; kind?: FruitKind }

function layout() {
  const limbs: Limb[] = []
  const fruits: Fruit[] = []
  const spots = new Map<string, Spot>()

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
      const point = curve.getPointAt(t)
      const tangent = curve.getTangentAt(t).normalize()
      const u = new Vector3().crossVectors(tangent, Math.abs(tangent.y) > 0.9 ? X_AXIS : UP).normalize()
      const w = new Vector3().crossVectors(tangent, u).normalize()
      const angle = phase + index * GOLDEN_ANGLE
      const radial = u.multiplyScalar(Math.cos(angle)).add(w.multiplyScalar(Math.sin(angle))).normalize()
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

      const position = point.clone().addScaledVector(radial, radius + 0.34)
      position.y -= 0.26
      fruits.push({ id: child.id, kind: child.kind, position, anchor: point.clone().addScaledVector(radial, radius * 0.8) })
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
    const end = start.clone().addScaledVector(direction, length)
    const control = start.clone().addScaledVector(direction, length * 0.5).add(new Vector3(0, sign * length * 0.16, 0))
    const curve = new QuadraticBezierCurve3(start, control, end)
    const r0 = main ? 0.2 : depth === 2 ? 0.1 : 0.06
    const r1 = r0 * 0.4
    limbs.push({ id: node.id, curve, r0, r1, segments: main ? 22 : 14 })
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
  const trunkRadius = (t: number) => lerp(0.46, 0.2, t)
  limbs.push({ id: trunkNode?.id ?? null, curve: trunk, r0: trunkRadius(0), r1: trunkRadius(1), segments: 44 })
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
  for (let i = 0; i < 5; i++) {
    const angle = 0.4 + i * GOLDEN_ANGLE
    const start = new Vector3(Math.cos(angle) * 0.2, 0.25, Math.sin(angle) * 0.2)
    const end = new Vector3(Math.cos(angle) * 1.9, -0.75 - (i % 2) * 0.3, Math.sin(angle) * 1.9)
    const control = new Vector3(Math.cos(angle) * 1.1, 0.05, Math.sin(angle) * 1.1)
    limbs.push({ id: null, curve: new QuadraticBezierCurve3(start, control, end), r0: 0.15, r1: 0.025, segments: 12 })
  }

  return { limbs, fruits, spots }
}

// ── Geometry ──────────────────────────────────────────────────────────────────

function tubeGeometry(limb: Limb, sides = 10): BufferGeometry {
  const { curve, segments } = limb
  const frames = curve.computeFrenetFrames(segments, false)
  const positions = new Float32Array((segments + 1) * (sides + 1) * 3)
  const normals = new Float32Array(positions.length)
  const indices: number[] = []
  const point = new Vector3()
  let offset = 0
  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    curve.getPointAt(t, point)
    // The last ring closes to a point, so a branch ends in a tip instead of an open pipe.
    const radius = i === segments ? limb.r1 * 0.05 : lerp(limb.r0, limb.r1, t)
    for (let j = 0; j <= sides; j++) {
      const angle = (j / sides) * Math.PI * 2
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const nx = frames.normals[i].x * cos + frames.binormals[i].x * sin
      const ny = frames.normals[i].y * cos + frames.binormals[i].y * sin
      const nz = frames.normals[i].z * cos + frames.binormals[i].z * sin
      normals[offset] = nx
      normals[offset + 1] = ny
      normals[offset + 2] = nz
      positions[offset++] = point.x + nx * radius
      positions[offset++] = point.y + ny * radius
      positions[offset++] = point.z + nz * radius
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
  geometry.setIndex(indices)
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

  scene.add(new HemisphereLight(0xffffff, 0x6d6f76, 1.25))
  const key = new DirectionalLight(0xffffff, 1.5)
  key.position.set(6, 14, 9)
  scene.add(key)
  const fill = new DirectionalLight(0xffffff, 0.35)
  fill.position.set(-8, 3, -6)
  scene.add(fill)

  const grid = new GridHelper(90, 90, 0x2b2d35, 0x15171c)
  const gridMaterial = grid.material as Material
  gridMaterial.transparent = true
  gridMaterial.opacity = 0.75
  scene.add(grid)

  const disposables: { dispose: () => void }[] = [grid.geometry, gridMaterial]
  const { limbs, fruits, spots } = layout()

  // Trunk and branches: one mesh per limb, so each can be clicked and lit.
  const bark = new MeshStandardMaterial({ color: BARK, roughness: 1, metalness: 0 })
  const barkLit = new MeshStandardMaterial({ color: BARK_LIT, roughness: 1, metalness: 0, emissive: 0x2c3a08 })
  disposables.push(bark, barkLit)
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
  const fruitMaterial = new MeshStandardMaterial({ roughness: 0.42, metalness: 0.05 })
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
  const stemMaterial = new MeshStandardMaterial({ color: 0x8a877e, roughness: 1 })
  const stems = new InstancedMesh(stemGeometry, stemMaterial, Math.max(count, 1))
  const leafGeometry = new SphereGeometry(1, 8, 6).scale(0.1, 0.014, 0.05).translate(0.1, 0, 0)
  const leafMaterial = new MeshStandardMaterial({ color: 0xbdbaae, roughness: 0.9, flatShading: true })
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
      if (state < 2) color.lerp(UNRIPE, state === 1 ? 0.4 : 0.74)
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
