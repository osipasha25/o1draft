// Sahne, Kamera ve Entegre Grafik İçin 60-90 FPS Optimizasyonlu Renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 340);
camera.rotation.order = "YXZ";
scene.add(camera);

const renderer = new THREE.WebGLRenderer({
  antialias: false,
  powerPreference: "low-power"
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = false;
document.body.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.92);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 0.88);
dirLight.position.set(25, 65, 20);
scene.add(dirLight);

const sharedBoxGeo = new THREE.BoxGeometry(1, 1, 1);

// Karakterin sağ kolu
const armGroup = new THREE.Group();
const armMat = new THREE.MeshLambertMaterial({ color: 0x38bdf8 });
const forearmMesh = new THREE.Mesh(sharedBoxGeo, armMat);
forearmMesh.scale.set(0.16, 0.16, 0.56);
forearmMesh.position.set(0, 0, -0.22);
armGroup.add(forearmMesh);

const handMat = new THREE.MeshLambertMaterial({ color: 0xfdba74 });
const handMesh = new THREE.Mesh(sharedBoxGeo, handMat);
handMesh.scale.set(0.18, 0.16, 0.18);
handMesh.position.set(0, -0.01, -0.54);
armGroup.add(handMesh);

armGroup.position.set(0.46, -0.34, -0.35);
camera.add(armGroup);

const themes = {
  "theme-cyber": {
    bg: 0x090e1a,
    normal: 0x10b981,
    moving: 0x38bdf8,
    ice: 0x67e8f9,
    bounce: 0xa855f7,
    boost: 0x22d3ee,
    crumble: 0xeab308,
    spinner: 0xff2a6d,
    pusher: 0xf97316,
    laser: 0xff2a6d,
    checkpoint: 0x2dd4bf,
    checkpointActive: 0x4ade80,
    goal: 0xfacc15
  },
  "theme-day": {
    bg: 0x87ceeb,
    normal: 0x22c55e,
    moving: 0xf59e0b,
    ice: 0xbaf3ff,
    bounce: 0xec4899,
    boost: 0x06b6d4,
    crumble: 0xf97316,
    spinner: 0xff1e56,
    pusher: 0xea580c,
    laser: 0xff1e56,
    checkpoint: 0x0284c7,
    checkpointActive: 0x16a34a,
    goal: 0xeab308
  },
  "theme-sunset": {
    bg: 0x29102a,
    normal: 0x34d399,
    moving: 0xfb923c,
    ice: 0xa5f3fc,
    bounce: 0xc084fc,
    boost: 0x38bdf8,
    crumble: 0xfbbf24,
    spinner: 0xff0055,
    pusher: 0xff6b35,
    laser: 0xff0055,
    checkpoint: 0xfbbf24,
    checkpointActive: 0x4ade80,
    goal: 0xfde047
  }
};

function createCheckpointSignTexture(label, active) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = active ? "#065f46" : "#0f172a";
  ctx.fillRect(0, 0, 256, 128);

  ctx.strokeStyle = active ? "#4ade80" : "#38bdf8";
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 244, 116);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 32px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 128, 46);

  ctx.fillStyle = active ? "#bbf7d0" : "#cbd5e1";
  ctx.font = "bold 19px sans-serif";
  ctx.fillText(active ? "KAYDEDİLDİ" : "CHECKPOINT", 128, 88);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

