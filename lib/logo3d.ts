import * as THREE from "three";

/**
 * Generates a brushed metallic champagne-gold silhouette canvas matching the exact alpha mask
 * of the provided source image, so every thin chain, petal, and letter extrudes cleanly in 3D.
 */
function createGoldExtrusionTexture(sourceCanvas: HTMLCanvasElement): THREE.CanvasTexture {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;
  const goldCanvas = document.createElement("canvas");
  goldCanvas.width = w;
  goldCanvas.height = h;
  const ctx = goldCanvas.getContext("2d");

  if (ctx) {
    ctx.drawImage(sourceCanvas, 0, 0);
    ctx.globalCompositeOperation = "source-in";

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#B48B3E");
    grad.addColorStop(0.28, "#F2DCAA");
    grad.addColorStop(0.55, "#C8A45D");
    grad.addColorStop(0.8, "#8F6A2B");
    grad.addColorStop(1, "#E5C98B");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
  }

  const tex = new THREE.CanvasTexture(goldCanvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Rasterizes an HTMLImageElement onto a square/proportional canvas for crisp WebGL sampling.
 */
function imageToCanvas(img: HTMLImageElement, maxDim = 1024): HTMLCanvasElement {
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || maxDim, img.naturalHeight || maxDim));
  const w = Math.max(64, Math.round((img.naturalWidth || maxDim) * scale));
  const h = Math.max(64, Math.round((img.naturalHeight || maxDim) * scale));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (ctx) ctx.drawImage(img, 0, 0, w, h);
  return c;
}

export interface ExtrudedLogoOptions {
  baseSize?: number;
  depth?: number;
  slices?: number;
  maxTexDim?: number;
}

/**
 * Converts a 2D transparent PNG canvas (or loaded image) into a solid 3D extruded metallic-gold
 * sculpture group in Three.js, preserving 100% of the original shape, typography, and colours.
 */
export function buildExtrudedLogoGroup(
  sourceCanvas: HTMLCanvasElement,
  opts: ExtrudedLogoOptions = {}
): THREE.Group {
  const baseSize = opts.baseSize ?? 2.65;
  const depth = opts.depth ?? 0.14;
  const slices = opts.slices ?? 26;

  const aspect = sourceCanvas.width / Math.max(1, sourceCanvas.height);
  const planeW = aspect >= 1 ? baseSize : baseSize * aspect;
  const planeH = aspect >= 1 ? baseSize / aspect : baseSize;

  const group = new THREE.Group();

  const faceTex = new THREE.CanvasTexture(sourceCanvas);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  faceTex.anisotropy = 8;

  const goldEdgeTex = createGoldExtrusionTexture(sourceCanvas);

  // Solid 3D champagne-gold extruded side wall layers
  const edgeMat = new THREE.MeshStandardMaterial({
    map: goldEdgeTex,
    metalness: 0.88,
    roughness: 0.22,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
  });

  const sharedGeo = new THREE.PlaneGeometry(planeW, planeH);
  const halfDepth = depth / 2;

  for (let i = 0; i < slices; i++) {
    const t = slices === 1 ? 0 : i / (slices - 1) - 0.5;
    const sliceMesh = new THREE.Mesh(sharedGeo, edgeMat);
    sliceMesh.position.z = t * depth;
    group.add(sliceMesh);
  }

  // Front & back glossy enamel original-artwork caps
  const faceMat = new THREE.MeshStandardMaterial({
    map: faceTex,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: faceTex,
    emissiveIntensity: 0.42,
    roughness: 0.2,
    metalness: 0.14,
    alphaTest: 0.22,
    transparent: false,
  });

  const frontCap = new THREE.Mesh(sharedGeo, faceMat);
  frontCap.position.z = halfDepth + 0.004;
  group.add(frontCap);

  const backCap = new THREE.Mesh(sharedGeo, faceMat);
  backCap.position.z = -(halfDepth + 0.004);
  backCap.rotation.y = Math.PI;
  group.add(backCap);

  return group;
}

/**
 * Asynchronously loads an image URL and invokes onReady with a solid 3D extruded sculpture group.
 */
export function loadAndExtrudeLogo(
  url: string,
  opts: ExtrudedLogoOptions,
  onReady: (group: THREE.Group) => void,
  onError?: () => void
): void {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    const canvas = imageToCanvas(img, opts.maxTexDim ?? 1024);
    onReady(buildExtrudedLogoGroup(canvas, opts));
  };
  img.onerror = () => onError?.();
  img.src = url;
}
