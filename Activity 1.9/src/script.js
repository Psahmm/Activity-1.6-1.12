import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/**
 * Canvas
 */
const canvas = document.querySelector('canvas.webgl')

/**
 * Scene
 */
const scene = new THREE.Scene()
scene.background = new THREE.Color(0x000000)

/**
 * Texture Loader (served from static/)
 */
const textureLoader = new THREE.TextureLoader()
const colorTexture = textureLoader.load('/textures/Snow010A_2K-JPG_Color.jpg')
const normalTexture = textureLoader.load('/textures/Snow010A_2K-JPG_NormalGL.jpg')
const roughnessTexture = textureLoader.load('/textures/Snow010A_2K-JPG_Roughness.jpg')
const aoTexture = textureLoader.load('/textures/Snow010A_2K-JPG_AmbientOcclusion.jpg')

/**
 * Geometry & Material
 */
const geometry = new THREE.SphereGeometry(1, 64, 64)
geometry.setAttribute('uv2', new THREE.BufferAttribute(geometry.attributes.uv.array, 2))

const material = new THREE.MeshStandardMaterial({
  map: colorTexture,
  normalMap: normalTexture,
  roughnessMap: roughnessTexture,
  aoMap: aoTexture,
  metalness: 0.05,
  roughness: 0.8
})

const sphere = new THREE.Mesh(geometry, material)
scene.add(sphere)

/**
 * Lights (balanced)
 */
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
scene.add(ambientLight)

const pointLight = new THREE.PointLight(0xffffff, 1)
pointLight.position.set(2, 2, 3)
scene.add(pointLight)

const pointLight2 = new THREE.PointLight(0xffffff, 0.5)
pointLight2.position.set(-3, -2, -2)
scene.add(pointLight2)

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight
}

window.addEventListener('resize', () => {
  sizes.width = window.innerWidth
  sizes.height = window.innerHeight
  camera.aspect = sizes.width / sizes.height
  camera.updateProjectionMatrix()
  renderer.setSize(sizes.width, sizes.height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(0, 0, 3)
scene.add(camera)

const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.outputEncoding = THREE.sRGBEncoding
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 0.8 // reduces brightness

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () => {
  const elapsedTime = clock.getElapsedTime()
  sphere.rotation.y = elapsedTime * 0.25

  controls.update()
  renderer.render(scene, camera)
  window.requestAnimationFrame(tick)
}

tick()
