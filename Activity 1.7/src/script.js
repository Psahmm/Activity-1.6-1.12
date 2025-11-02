import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/**
 * Canvas & Scene
 */
const canvas = document.querySelector('canvas.webgl')
const scene = new THREE.Scene()

/**
 * Built-in Geometries
 */
const material = new THREE.MeshNormalMaterial() // colorful normals

const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), material)
box.position.x = -2

const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 32), material)

const torus = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.25, 16, 100), material)
torus.position.x = 2

scene.add(box, sphere, torus)

/**
 * Custom Geometry (triangle)
 */
const customGeometry = new THREE.BufferGeometry()
const vertices = new Float32Array([
    0, 0, 0,   // vertex 1
    0, 1, 0,   // vertex 2
    1, 0, 0    // vertex 3
])
const positionAttribute = new THREE.BufferAttribute(vertices, 3)
customGeometry.setAttribute('position', positionAttribute)
const customMaterial = new THREE.MeshBasicMaterial({ color: 0xff00ff, wireframe: true })
const triangle = new THREE.Mesh(customGeometry, customMaterial)
triangle.position.y = -1.5
scene.add(triangle)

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
 * Camera & Controls
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 4
scene.add(camera)

const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () => {
    const t = clock.getElapsedTime()

    box.rotation.y = t * 0.3
    sphere.rotation.x = t * 0.2
    torus.rotation.z = t * 0.25

    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}
tick()
