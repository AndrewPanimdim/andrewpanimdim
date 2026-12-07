
import * as THREE from 'three'

export function setupFlower(
  containerId = 'flower'
): () => void {
  const container = document.getElementById(containerId)

  if (!container) {
    console.error(`Missing #${containerId} container`)
    return () => {}
  }

  // Scene
  const scene = new THREE.Scene()

  // Camera
  const camera = new THREE.PerspectiveCamera(
    40,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  )

  camera.position.set(0, 0, 8)

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  })

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(container.clientWidth, container.clientHeight)
  renderer.outputColorSpace = THREE.SRGBColorSpace

  container.appendChild(renderer.domElement)

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 1.8))

  const light = new THREE.DirectionalLight(0xffffff, 3)
  light.position.set(3, 5, 5)
  scene.add(light)

  // Flower group
  const flower = new THREE.Group()
  scene.add(flower)

  // Materials
  const petalMaterial = new THREE.MeshStandardMaterial({
    color: 0xf28bb5,
    roughness: 0.55,
    side: THREE.DoubleSide
  })

  const centerMaterial = new THREE.MeshStandardMaterial({
    color: 0xffc857,
    roughness: 0.7
  })

  const stemMaterial = new THREE.MeshStandardMaterial({
    color: 0x438b55,
    roughness: 0.8
  })

  // Petals
  const petalGeometry = new THREE.SphereGeometry(
    0.65,
    24,
    16
  )

  const petals = new THREE.Group()
  flower.add(petals)

  const petalCount = 8

  for (let i = 0; i < petalCount; i++) {
    const angle = (i / petalCount) * Math.PI * 2

    const petal = new THREE.Mesh(
      petalGeometry,
      petalMaterial
    )

    petal.scale.set(0.65, 0.35, 0.18)

    petal.position.set(
      Math.cos(angle) * 0.65,
      Math.sin(angle) * 0.65,
      0
    )

    petal.rotation.z = angle

    petals.add(petal)
  }

  // Flower center
  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 32, 32),
    centerMaterial
  )

  center.position.z = 0.2
  flower.add(center)

  // Stem
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.09, 2.8, 16),
    stemMaterial
  )

  stem.position.set(0, -1.8, 0)
  flower.add(stem)

  // Leaves
  const leafGeometry = new THREE.SphereGeometry(
    0.55,
    20,
    12
  )

  const leafMaterial = new THREE.MeshStandardMaterial({
    color: 0x55a866,
    roughness: 0.8
  })

  const leafLeft = new THREE.Mesh(
    leafGeometry,
    leafMaterial
  )

  leafLeft.scale.set(1, 0.35, 0.15)
  leafLeft.position.set(-0.4, -1.4, 0)
  leafLeft.rotation.z = 0.5
  flower.add(leafLeft)

  const leafRight = leafLeft.clone()

  leafRight.position.set(0.4, -2, 0)
  leafRight.rotation.z = -0.5
  flower.add(leafRight)

  // Animation
  let animationId = 0
  let destroyed = false

  const animate = () => {
    if (destroyed) return

    animationId = requestAnimationFrame(animate)

    flower.rotation.y += 0.003
    flower.rotation.z = Math.sin(performance.now() * 0.001) * 0.04

    renderer.render(scene, camera)
  }

  animate()

  // Responsive sizing
  const resizeObserver = new ResizeObserver(() => {
    const width = container.clientWidth
    const height = container.clientHeight

    if (!width || !height) return

    camera.aspect = width / height
    camera.updateProjectionMatrix()

    renderer.setSize(width, height)
  })

  resizeObserver.observe(container)

  // Cleanup
  return () => {
    destroyed = true
    cancelAnimationFrame(animationId)

    resizeObserver.disconnect()

    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose()

        if (Array.isArray(object.material)) {
          object.material.forEach((material) => material.dispose())
        } else {
          object.material.dispose()
        }
      }
    })

    renderer.dispose()
    renderer.domElement.remove()
  }
}
