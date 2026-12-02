import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroOrbitalSceneProps {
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
 * Interactive 3D orbital sculpture for Qanavalle's Hero section.
 * Features a dark metallic torus-knot core, electric-blue & cyan orbital rings,
 * subtle particle lattice, pointer parallax, mobile LOD, and WebGL fallback.
 */
export default function HeroOrbitalScene({ ariaLabel }: HeroOrbitalSceneProps) {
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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 7.6 : 6.4);

    // Master sculpture group positioned slightly right on desktop for editorial asymmetry
    const masterGroup = new THREE.Group();
    masterGroup.position.set(isMobile ? 0 : 1.55, isMobile ? 0.35 : 0, 0);
    scene.add(masterGroup);

    // Lighting — Dark Luxury + Electric Blue + Cyan rim
    const ambientLight = new THREE.AmbientLight('#94A3B8', 0.72);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#F8FAFC', 2.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const electricRim = new THREE.PointLight('#2563FF', 30, 20, 1.4);
    electricRim.position.set(-3.5, 2.2, 3.2);
    scene.add(electricRim);

    const cyanAccent = new THREE.PointLight('#67E8F9', 18, 18, 1.5);
    cyanAccent.position.set(3.8, -2.6, 2.5);
    scene.add(cyanAccent);

    // 1. Core Sculptural Twisted TorusKnot (Dark Metallic Obsidian)
    const knotGeo = new THREE.TorusKnotGeometry(
      1.15,
      0.34,
      isMobile ? 110 : 180,
      isMobile ? 20 : 32,
      2,
      3
    );
    const knotMat = new THREE.MeshStandardMaterial({
      color: '#111C33',
      metalness: 0.88,
      roughness: 0.16,
      emissive: '#102A66',
      emissiveIntensity: 0.55,
    });
    const coreMesh = new THREE.Mesh(knotGeo, knotMat);
    masterGroup.add(coreMesh);

    // 2. Subtle Electric Wireframe Cage wrapping the core
    const cageGeo = new THREE.IcosahedronGeometry(1.78, isMobile ? 1 : 2);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: '#3B82F6',
      transparent: true,
      opacity: 0.24,
    });
    const cageLines = new THREE.LineSegments(cageEdges, cageMat);
    masterGroup.add(cageLines);

    // 3. Precision Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(2.22, 0.012, 12, isMobile ? 72 : 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: '#3B82F6',
      transparent: true,
      opacity: 0.65,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI / 3.2, Math.PI / 6, 0);
    masterGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.58, 0.008, 12, isMobile ? 72 : 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: '#67E8F9',
      transparent: true,
      opacity: 0.38,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI / 2.6, Math.PI / 4, 0.4);
    masterGroup.add(ring2);

    // 4. Orbiting Satellite Nodes
    const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: '#67E8F9',
      emissive: '#2563FF',
      emissiveIntensity: 1.4,
      metalness: 0.5,
      roughness: 0.2,
    });
    const sat1 = new THREE.Mesh(nodeGeo, nodeMat);
    sat1.position.set(2.22, 0, 0);
    ring1.add(sat1);

    const sat2 = new THREE.Mesh(nodeGeo, nodeMat);
    sat2.position.set(-2.58, 0, 0);
    ring2.add(sat2);

    // 5. Ambient Dust Particle Field
    const particleCount = isMobile ? 90 : 210;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.0 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: '#67E8F9',
      size: isMobile ? 0.035 : 0.028,
      transparent: true,
      opacity: 0.48,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    masterGroup.add(particles);

    // Pointer parallax state
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetPointer.x = nx;
      targetPointer.y = ny;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      const mobileNow = nextW < 768;

      camera.aspect = nextW / nextH;
      camera.position.z = mobileNow ? 7.6 : 6.4;
      camera.updateProjectionMatrix();

      masterGroup.position.set(mobileNow ? 0 : 1.55, mobileNow ? 0.35 : 0, 0);
      renderer.setSize(nextW, nextH);
    };

    window.addEventListener('resize', handleResize);

    // Entrance scale-in
    let entranceProgress = prefersReducedMotion ? 1 : 0;
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (entranceProgress < 1) {
        entranceProgress = Math.min(1, entranceProgress + 0.025);
      }
      const easedScale = 0.82 + 0.18 * (1 - Math.pow(1 - entranceProgress, 3));
      masterGroup.scale.setScalar(easedScale);

      // Smooth pointer inertia
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;

      if (!prefersReducedMotion) {
        coreMesh.rotation.x = elapsed * 0.18 + currentPointer.y * 0.25;
        coreMesh.rotation.y = elapsed * 0.26 + currentPointer.x * 0.35;

        cageLines.rotation.y = -elapsed * 0.1;
        cageLines.rotation.z = elapsed * 0.07;

        ring1.rotation.z = elapsed * 0.24;
        ring2.rotation.z = -elapsed * 0.18;

        particles.rotation.y = elapsed * 0.04;
        masterGroup.position.y =
          (window.innerWidth < 768 ? 0.35 : 0) + Math.sin(elapsed * 0.9) * 0.1;
      }

      // Subtle camera parallax
      camera.position.x = currentPointer.x * 0.32;
      camera.position.y = currentPointer.y * 0.22;
      camera.lookAt(masterGroup.position.x * 0.35, 0, 0);

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    // Initial render
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      knotGeo.dispose();
      knotMat.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglReady]);

  if (!webglReady) {
    // Graceful ambient fallback when WebGL is disabled/unavailable
    return (
      <div
        aria-label={ariaLabel}
        role="img"
        className="pointer-events-none absolute inset-0 flex items-center justify-center md:justify-end md:pr-[12%]"
      >
        <div className="relative h-72 w-72 sm:h-96 sm:w-96">
          <div className="animate-pulse-slow absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,255,0.28),rgba(103,232,249,0.08)_45%,transparent_72%)] blur-2xl" />
          <svg viewBox="0 0 400 400" className="relative h-full w-full opacity-80">
            <circle
              cx="200"
              cy="200"
              r="145"
              fill="none"
              stroke="#3B82F6"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="6 8"
            />
            <ellipse
              cx="200"
              cy="200"
              rx="165"
              ry="68"
              transform="rotate(-24 200 200)"
              fill="none"
              stroke="#67E8F9"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <ellipse
              cx="200"
              cy="200"
              rx="150"
              ry="72"
              transform="rotate(32 200 200)"
              fill="none"
              stroke="#2563FF"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <circle
              cx="200"
              cy="200"
              r="58"
              fill="#090E17"
              stroke="#3B82F6"
              strokeOpacity="0.6"
              strokeWidth="2"
            />
          </svg>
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
