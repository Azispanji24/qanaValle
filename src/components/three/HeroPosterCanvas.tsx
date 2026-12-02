import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroPosterCanvasProps {
  ariaLabel: string;
}

function isWebGLSupported(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Architectural 3D Perspective Floor Stage for the Hero Poster.
 * Projects Signal Yellow monolith floor stripes and subtle registration grid
 * without placing vertical bars behind the QANAVALLE typography.
 */
export default function HeroPosterCanvas({ ariaLabel }: HeroPosterCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState<boolean>(() => isWebGLSupported());

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !webglReady) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setWebglReady(false));
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 1.35, isMobile ? 9.4 : 7.6);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // 1. Perspective Floor Projection Stripes (Signal Yellow #F5E900)
    const floorGroup = new THREE.Group();
    floorGroup.position.set(0, -1.7, 0);
    floorGroup.rotation.x = -Math.PI / 2;
    stageGroup.add(floorGroup);

    const stripeCount = isMobile ? 6 : 9;
    const stripeMat = new THREE.MeshBasicMaterial({
      color: '#F5E900',
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
    });
    const stripeGeos: THREE.PlaneGeometry[] = [];

    for (let i = 0; i < stripeCount; i++) {
      const t = i / (stripeCount - 1) - 0.5;
      const w = i % 2 === 0 ? 0.58 : 0.32;
      const geo = new THREE.PlaneGeometry(w, 12.0);
      stripeGeos.push(geo);
      const mesh = new THREE.Mesh(geo, stripeMat);
      mesh.position.set(t * 7.8, -1.9, 0);
      mesh.rotation.z = t * 0.26;
      floorGroup.add(mesh);
    }

    // 2. Subtle Horizon Registration Grid on Floor Only
    const gridHelper = new THREE.GridHelper(18, isMobile ? 12 : 20, '#111111', '#111111');
    gridHelper.position.set(0, -1.69, 0);
    const gridMaterials = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMaterials.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.2;
    });
    stageGroup.add(gridHelper);

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      const mobileNow = nextW < 768;
      camera.aspect = nextW / nextH;
      camera.position.z = mobileNow ? 9.4 : 7.6;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    };
    window.addEventListener('resize', handleResize);

    let frameId = 0;

    const animate = () => {
      current.x += (target.x - current.x) * 0.055;
      current.y += (target.y - current.y) * 0.055;

      if (!prefersReducedMotion) {
        stageGroup.rotation.y = current.x * 0.12;
        stageGroup.rotation.x = current.y * 0.035;
      }

      camera.position.x = current.x * 0.4;
      camera.position.y = 1.35 + current.y * 0.18;
      camera.lookAt(0, -0.4, 0);

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      stripeGeos.forEach((g) => g.dispose());
      stripeMat.dispose();
      gridHelper.geometry.dispose();
      gridMaterials.forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglReady]);

  if (!webglReady) {
    return (
      <div
        aria-label={ariaLabel}
        role="img"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[40vh] overflow-hidden"
        style={{ perspective: '680px' }}
      >
        <div
          className="mx-auto flex h-[140%] w-[130%] -translate-x-[10%] origin-top justify-around opacity-90"
          style={{ transform: 'rotateX(62deg)' }}
        >
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-full bg-[#F5E900]"
              style={{ width: i % 2 === 0 ? '7%' : '4%' }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label={ariaLabel}
      role="img"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
