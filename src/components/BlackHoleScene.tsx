'use client';

import { useEffect, useRef, useState } from 'react';
import type { Scene } from 'three';
import styles from './BlackHoleScene.module.css';

type SceneStatus = 'loading' | 'ready' | 'unavailable';

export function BlackHoleScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<SceneStatus>('loading');

  useEffect(() => {
    const container = sceneRef.current;
    if (!container) return;

    let disposed = false;
    let cleanupScene: (() => void) | undefined;

    void mountScene(container)
      .then((cleanup) => {
        if (disposed) {
          cleanup();
          return;
        }

        cleanupScene = cleanup;
        setStatus('ready');
      })
      .catch((error: unknown) => {
        if (disposed) return;

        console.error('Unable to initialize the Three.js black-hole scene.', error);
        setStatus('unavailable');
      });

    return () => {
      disposed = true;
      cleanupScene?.();
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      className={styles.scene}
      data-state={status}
      role="img"
      aria-label={
        status === 'unavailable'
          ? 'The Three.js black-hole visualization could not be rendered.'
          : 'A procedural 3D black hole surrounded by a rotating monochrome accretion disk.'
      }
    />
  );
}

async function mountScene(container: HTMLDivElement) {
  const THREE = await import('three');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  const timer = new THREE.Timer();
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const blackHole = createBlackHole(THREE);
  const starField = createStarField(THREE);
  const resizeObserver = new ResizeObserver(resizeScene);
  const intersectionObserver = new IntersectionObserver(handleIntersection);

  let isVisible = true;
  let elapsed = 0;
  let originX = 0;
  let originY = 0;

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.setAttribute('role', 'presentation');
  container.replaceChildren(renderer.domElement);

  scene.add(starField, blackHole.group);
  timer.connect(document);
  resizeObserver.observe(container);
  intersectionObserver.observe(container);
  mediaQuery.addEventListener('change', updateAnimation);
  document.addEventListener('visibilitychange', updateAnimation);
  resizeScene();
  updateAnimation();

  function resizeScene() {
    const { width, height } = container.getBoundingClientRect();
    if (width === 0 || height === 0) return;

    const isPortrait = width < height;
    camera.aspect = width / height;
    camera.position.z = isPortrait ? 12.4 : 8.2;
    originX = isPortrait ? 0 : 0.8;
    originY = isPortrait ? -0.65 : 0;
    blackHole.group.position.set(originX, originY, 0);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  }

  function renderFrame() {
    timer.update();
    const delta = Math.min(timer.getDelta(), 1 / 30);
    elapsed += delta;
    blackHole.diskMaterial.uniforms.uTime.value = elapsed;
    blackHole.group.rotation.z += delta * 0.025;
    blackHole.particles.rotation.z += delta * 0.08;
    blackHole.group.position.x = originX + Math.sin(elapsed * 0.12) * 0.035;
    blackHole.group.position.y = originY + Math.sin(elapsed * 0.09) * 0.025;
    starField.rotation.y += delta * 0.004;
    starField.rotation.z += delta * 0.0015;
    renderer.render(scene, camera);
  }

  function updateAnimation() {
    if (mediaQuery.matches || document.hidden || !isVisible) {
      renderer.setAnimationLoop(null);
      renderer.render(scene, camera);
      return;
    }

    timer.reset();
    renderer.setAnimationLoop(renderFrame);
  }

  function handleIntersection(entries: IntersectionObserverEntry[]) {
    isVisible = entries.some((entry) => entry.isIntersecting);
    updateAnimation();
  }

  return () => {
    renderer.setAnimationLoop(null);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    mediaQuery.removeEventListener('change', updateAnimation);
    document.removeEventListener('visibilitychange', updateAnimation);
    timer.dispose();
    disposeSceneObjects(THREE, scene);
    renderer.dispose();
    renderer.domElement.remove();
  };
}

function createBlackHole(THREE: typeof import('three')) {
  const group = new THREE.Group();
  const diskMaterial = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      varying float vRadius;
      varying float vAngle;

      void main() {
        vRadius = length(position.xy);
        vAngle = atan(position.y, position.x);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying float vRadius;
      varying float vAngle;

      void main() {
        float radius = clamp((vRadius - 1.04) / 1.36, 0.0, 1.0);
        float turbulence = 0.5 + 0.5 * sin(vAngle * 18.0 - uTime * 2.2 + radius * 21.0);
        float streams = pow(max(0.0, sin(vAngle * 31.0 - uTime * 2.8 + radius * 13.0)), 18.0);
        float innerHeat = exp(-radius * 13.0);
        float brightness = clamp(0.12 + innerHeat * 0.75 + turbulence * 0.16 + streams * 0.36, 0.0, 1.0);
        float edgeFade = 1.0 - smoothstep(0.76, 1.0, radius);
        float alpha = edgeFade * (0.18 + innerHeat * 0.42 + streams * 0.28);
        gl_FragColor = vec4(vec3(brightness), alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });

  const disk = new THREE.Mesh(
    new THREE.RingGeometry(1.04, 2.4, 256, 48),
    diskMaterial
  );
  const horizon = new THREE.Mesh(
    new THREE.SphereGeometry(0.92, 80, 80),
    new THREE.MeshBasicMaterial({ color: 0x000000 })
  );
  const photonRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.99, 0.022, 10, 256),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const lensingRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.09, 0.06, 14, 256),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const particles = createAccretionParticles(THREE);

  group.rotation.x = 1.22;
  group.add(disk, particles, horizon, photonRing, lensingRing);

  return { group, diskMaterial, particles };
}

function createAccretionParticles(THREE: typeof import('three')) {
  const particleCount = 620;
  const positions = new Float32Array(particleCount * 3);

  for (let index = 0; index < particleCount; index += 1) {
    const angle = seededRandom(index + 1) * Math.PI * 2;
    const radius = 1.12 + seededRandom(index + particleCount) * 1.3;
    const offset = index * 3;

    positions[offset] = Math.cos(angle) * radius;
    positions[offset + 1] = Math.sin(angle) * radius;
    positions[offset + 2] = (seededRandom(index + particleCount * 2) - 0.5) * 0.035;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.023,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.54,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
}

function createStarField(THREE: typeof import('three')) {
  const starCount = 900;
  const positions = new Float32Array(starCount * 3);

  for (let index = 0; index < starCount; index += 1) {
    const offset = index * 3;
    positions[offset] = (seededRandom(index + 3) - 0.5) * 34;
    positions[offset + 1] = (seededRandom(index + 5) - 0.5) * 20;
    positions[offset + 2] = -5 - seededRandom(index + 7) * 24;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.026,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    })
  );
}

function disposeSceneObjects(
  THREE: typeof import('three'),
  scene: Scene
) {
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh || object instanceof THREE.Points)) return;

    object.geometry.dispose();
    const materials = Array.isArray(object.material)
      ? object.material
      : [object.material];
    materials.forEach((material) => material.dispose());
  });
}

function seededRandom(seed: number) {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
}
