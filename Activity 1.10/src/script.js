import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'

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
 * Textures
 */
const textureLoader = new THREE.TextureLoader()
const colorTexture = textureLoader.load('/textures/Snow010A_2K-JPG_Color.jpg')
const normalTexture = textureLoader.load('/textures/Snow010A_2K-JPG_NormalGL.jpg')
const roughnessTexture = textureLoader.load('/textures/Snow010A_2K-JPG_Roughness.jpg')
const aoTexture = textureLoader.load('/textures/Snow010A_2K-JPG_AmbientOcclusion.jpg')

/**
 * Geometry + Material
 */
const geometry = new THREE.SphereGeometry(1, 64, 64)
geometry.setAttribute('uv2', new THREE.BufferAttribute(geometry.attributes.uv.array, 2))

const material = new THREE.MeshStandardMaterial({
  map: colorTexture,
  normalMap: normalTexture,
  roughnessMap: roughnessTexture,
  aoMap: aoTexture,
  metalness: 0.1,
  roughness: 0.6,
  color: 0xffffff
})

const sphere = new THREE.Mesh(geometry, material)
scene.add(sphere)

/**
 * Lights
 */
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
scene.add(ambientLight)

const pointLight = new THREE.PointLight(0xffffff, 1.5)
pointLight.position.set(2, 2, 3)
scene.add(pointLight)

/**
 * GUI Debug Controls
 */
const gui = new GUI({ width: 300 })

// Material controls
const materialFolder = gui.addFolder('Material')
materialFolder.add(material, 'metalness').min(0).max(1).step(0.01)
materialFolder.add(material, 'roughness').min(0).max(1).step(0.01)
materialFolder.addColor(material, 'color').name('Snow Color')

// Light controls
const lightFolder = gui.addFolder('Lights')
lightFolder.add(ambientLight, 'intensity').min(0).max(2).step(0.01).name('Ambient Intensity')
lightFolder.add(pointLight, 'intensity').min(0).max(3).step(0.01).name('Point Intensity')
lightFolder.add(pointLight.position, 'x').min(-5).max(5).step(0.1).name('Light X')
lightFolder.add(pointLight.position, 'y').min(-5).max(5).step(0.1).name('Light Y')
lightFolder.add(pointLight.position, 'z').min(-5).max(5).step(0.1).name('Light Z')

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
renderer.toneMappingExposure = 0.9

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
