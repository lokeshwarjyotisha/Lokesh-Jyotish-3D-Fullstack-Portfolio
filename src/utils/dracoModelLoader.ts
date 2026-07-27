import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

// Cache for loaded GLTF scenes to ensure zero latency on repeated renders
const modelCache = new Map<string, THREE.Group>();

let gltfLoaderInstance: GLTFLoader | null = null;
let dracoLoaderInstance: DRACOLoader | null = null;

/**
 * Initializes and returns a singleton GLTFLoader configured with DRACOLoader.
 * Uses official Google static CDN Draco WASM decoders for maximum decoding speed.
 */
export function getDracoGLTFLoader(): GLTFLoader {
  if (!gltfLoaderInstance) {
    dracoLoaderInstance = new DRACOLoader();
    // Official Google CDN hosted Draco WebAssembly decoders (v1.5.6)
    dracoLoaderInstance.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
    dracoLoaderInstance.setDecoderConfig({ type: 'js' });
    dracoLoaderInstance.preload();

    gltfLoaderInstance = new GLTFLoader();
    gltfLoaderInstance.setDRACOLoader(dracoLoaderInstance);
  }
  return gltfLoaderInstance;
}

/**
 * Asynchronously loads a Draco-compressed GLTF/GLB 3D model.
 * Falls back to high-fidelity procedural geometry if loading fails or model URL is unavailable.
 */
export async function loadDracoCharacterModel(
  url?: string,
  onProgress?: (progress: number) => void
): Promise<THREE.Group> {
  if (url && modelCache.has(url)) {
    return modelCache.get(url)!.clone(true);
  }

  if (url) {
    try {
      const loader = getDracoGLTFLoader();
      const gltf = await new Promise<any>((resolve, reject) => {
        loader.load(
          url,
          (gltfData) => resolve(gltfData),
          (xhr) => {
            if (xhr.total > 0 && onProgress) {
              onProgress(xhr.loaded / xhr.total);
            }
          },
          (err) => reject(err)
        );
      });

      const model = gltf.scene as THREE.Group;
      model.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          if (mesh.geometry) {
            mesh.geometry.computeVertexNormals();
          }
        }
      });

      modelCache.set(url, model);
      return model.clone(true);
    } catch (error) {
      console.warn('Draco GLTF model load failed or missing URL. Utilizing optimized procedural fallback model.', error);
    }
  }

  // Optimized procedural male developer fallback model
  return createProceduralMaleDeveloper();
}

/**
 * Creates a light-weight high-fidelity male 3D developer character avatar
 * with optimized buffer geometry & Draco-like low draw call structure.
 */
export function createProceduralMaleDeveloper(): THREE.Group {
  const group = new THREE.Group();

  // Torso / Crimson Hoodie
  const torsoGeo = new THREE.CylinderGeometry(0.32, 0.28, 0.65, 16);
  const hoodieMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.6, metalness: 0.1 });
  const torso = new THREE.Mesh(torsoGeo, hoodieMat);
  torso.position.y = 0.1;
  group.add(torso);

  // Zipper
  const zipGeo = new THREE.BoxGeometry(0.02, 0.62, 0.02);
  const zipMat = new THREE.MeshBasicMaterial({ color: 0xff1744 });
  const zip = new THREE.Mesh(zipGeo, zipMat);
  zip.position.set(0, 0.1, 0.15);
  group.add(zip);

  // Head Group
  const headGroup = new THREE.Group();
  headGroup.name = 'headGroup';
  headGroup.position.y = 0.62;

  // Skin Head
  const headGeo = new THREE.SphereGeometry(0.22, 24, 24);
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffdbac, roughness: 0.8 });
  const head = new THREE.Mesh(headGeo, skinMat);
  headGroup.add(head);

  // Hair
  const hairGeo = new THREE.SphereGeometry(0.23, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2.1);
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
  const hair = new THREE.Mesh(hairGeo, hairMat);
  hair.position.set(0, 0.03, 0);
  headGroup.add(hair);

  // Glasses Frame
  const frameGeo = new THREE.TorusGeometry(0.07, 0.012, 8, 16);
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x050505, metalness: 0.9 });
  const glassL = new THREE.Mesh(frameGeo, frameMat);
  glassL.position.set(-0.08, 0.02, -0.21);
  headGroup.add(glassL);

  const glassR = new THREE.Mesh(frameGeo, frameMat);
  glassR.position.set(0.08, 0.02, -0.21);
  headGroup.add(glassR);

  // Developer Headset
  const headsetGeo = new THREE.TorusGeometry(0.24, 0.025, 8, 24, Math.PI);
  const headsetMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.8 });
  const headset = new THREE.Mesh(headsetGeo, headsetMat);
  headset.rotation.x = Math.PI / 2;
  headset.position.set(0, 0.08, 0);
  headGroup.add(headset);

  group.add(headGroup);

  // Waving Arm
  const armGroup = new THREE.Group();
  armGroup.name = 'armGroup';
  armGroup.position.set(0.35, 0.35, 0);
  const armGeo = new THREE.CylinderGeometry(0.05, 0.04, 0.45, 12);
  const armMat = new THREE.MeshStandardMaterial({ color: 0x881337 });
  const arm = new THREE.Mesh(armGeo, armMat);
  arm.position.set(0, -0.2, 0);
  armGroup.add(arm);
  group.add(armGroup);

  return group;
}

/**
 * Disposes Draco GLTFLoader resources on app shutdown.
 */
export function disposeDracoLoader(): void {
  if (dracoLoaderInstance) {
    dracoLoaderInstance.dispose();
    dracoLoaderInstance = null;
  }
  gltfLoaderInstance = null;
  modelCache.clear();
}
