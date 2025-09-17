import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import GUI from "lil-gui";
import gsap from "gsap";

let sc = new THREE.Scene();

let texture = new THREE.TextureLoader();

// let box = new THREE.BoxGeometry(1,1,1)
// let boxMaterial = new THREE.MeshBasicMaterial({color:'red'})
// let boxMesh = new THREE.Mesh(box,boxMaterial)
// sc.add(boxMesh)

let tx = texture.load("textures/particles/3.png");

let particles = new THREE.BufferGeometry();
let particlesMaterial = new THREE.PointsMaterial({
  color: "lightblue",
  size: 0.1,
  sizeAttenuation: true,
  transparent: true,
  alphaMap: tx,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  vertexColors: true,
});
let cnt = 5000;
let positions = new Float32Array(cnt * 3);
let colors = new Float32Array(cnt * 3);
for (let i = 0; i < cnt; ++i) {
  positions[i] = (Math.random() - 0.5) * 10;
  colors[i] = Math.random();
}

particles.setAttribute("position", new THREE.BufferAttribute(positions, 3));
particles.setAttribute("color", new THREE.BufferAttribute(colors, 3));

let particlesMesh = new THREE.Points(particles, particlesMaterial);
sc.add(particlesMesh);

let size = {
  width: window.innerWidth,
  height: window.innerHeight,
};

window.addEventListener("resize", () => {
  size.width = window.innerWidth;
  size.height = window.innerHeight;
  camera.aspect = size.width / size.height;
  camera.updateProjectionMatrix();
  renderer.setSize(size.width, size.height);
});

let camera = new THREE.PerspectiveCamera(75, size.width / size.height);
camera.position.set(0, 0, 2);

let canvas = document.querySelector(".web");
let renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
});

renderer.setSize(size.width, size.height);

// اضافه کردن کنترل‌های موس
let controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

let clock = new THREE.Clock();
let animation = () => {
  let elaps = clock.getElapsedTime();
  // به‌روزرسانی کنترل‌ها
  controls.update();
  // particlesMesh.rotation.y = elaps / 4

  for (let i = 0; i < cnt; ++i) {
    let i3 = i * 3;
    let z = particles.attributes.position.array[i3 + 2];
    let x = particles.attributes.position.array[i3 + 0];
    particles.attributes.position.array[i3 + 1] = Math.sin(elaps * 2 + x + z);
    particles.attributes.position.needsUpdate = true;
  }

  renderer.render(sc, camera);
  window.requestAnimationFrame(animation);
};
animation();
