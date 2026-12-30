import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface CelestialSculptureProps {
  className?: string;
}

const _pointerTarget = { x: 0, y: 0 };

export function CelestialSculpture({ className = '' }: CelestialSculptureProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 8.2);

    // Studio PBR environment reflections for brushed gold and glass
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced warm key + cool royal indigo fill + rim highlight
    const hemiLight = new THREE.HemisphereLight(0x8ea4ff, 0x1d1138, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe6b0, 2.2);
    keyLight.position.set(6, 5, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8266ff, 1.35);
    rimLight.position.set(-7, -3, -5);
    scene.add(rimLight);

    // Composite 10+ part celestial armillary sphere sculpture
    const root = new THREE.Group();
    scene.add(root);

    const brushedGold = new THREE.MeshStandardMaterial({
      color: 0xd9b54a,
      metalness: 0.94,
      roughness: 0.22,
    });

    const antiqueBronze = new THREE.MeshStandardMaterial({
      color: 0x9b7c2d,
      metalness: 0.86,
      roughness: 0.48,
    });

    const deepSapphire = new THREE.MeshPhysicalMaterial({
      color: 0x192356,
      metalness: 0.15,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.88,
    });

    const ivoryPearl = new THREE.MeshStandardMaterial({
      color: 0xf4efe3,
      metalness: 0.25,
      roughness: 0.32,
      emissive: 0x3f2e10,
      emissiveIntensity: 0.35,
    });

    const violetGlass = new THREE.MeshStandardMaterial({
      color: 0x5c3eb8,
      metalness: 0.35,
      roughness: 0.24,
      emissive: 0x2a1861,
      emissiveIntensity: 0.45,
    });

    // Core celestial sphere (primary silhouette)
    const coreGeo = new THREE.IcosahedronGeometry(0.68, 2);
    const coreMesh = new THREE.Mesh(coreGeo, deepSapphire);
    root.add(coreMesh);

    // Subtle geodesic gold lattice shell around core
    const latticeGeo = new THREE.IcosahedronGeometry(0.74, 1);
    const latticeMat = new THREE.MeshBasicMaterial({
      color: 0xe6c86e,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
    root.add(latticeMesh);

    // Outer meridian ring
    const outerRingGeo = new THREE.TorusGeometry(2.35, 0.045, 24, 128);
    const outerRing = new THREE.Mesh(outerRingGeo, brushedGold);
    outerRing.rotation.x = Math.PI * 0.14;
    outerRing.rotation.y = Math.PI * 0.08;
    root.add(outerRing);

    // Equatorial bronze band
    const midRingGroup = new THREE.Group();
    const midRingGeo = new THREE.TorusGeometry(1.92, 0.032, 20, 112);
    const midRing = new THREE.Mesh(midRingGeo, antiqueBronze);
    midRing.rotation.x = Math.PI / 2;
    midRingGroup.add(midRing);

    // Inner ecliptic ring with subtle degree tick markers
    const innerRingGeo = new THREE.TorusGeometry(1.48, 0.022, 16, 96);
    const innerRing = new THREE.Mesh(innerRingGeo, brushedGold);
    innerRing.rotation.x = Math.PI * 0.36;
    innerRing.rotation.z = -Math.PI * 0.18;
    midRingGroup.add(innerRing);

    // Degree studs via InstancedMesh along outer ring
    const tickGeo = new THREE.BoxGeometry(0.025, 0.12, 0.045);
    const tickCount = 36;
    const tickInstances = new THREE.InstancedMesh(
      tickGeo,
      brushedGold,
      tickCount
    );
    const dummy = new THREE.Object3D();
    for (let i = 0; i < tickCount; i += 1) {
      const angle = (i / tickCount) * Math.PI * 2;
      const r = 2.35;
      dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      dummy.rotation.set(0, 0, angle + Math.PI / 2);
      const scaleY = i % 3 === 0 ? 1.5 : 0.72;
      dummy.scale.set(1, scaleY, 1);
      dummy.updateMatrix();
      tickInstances.setMatrixAt(i, dummy.matrix);
    }
    tickInstances.instanceMatrix.needsUpdate = true;
    tickInstances.computeBoundingSphere();
    outerRing.add(tickInstances);

    root.add(midRingGroup);

    // Diagonal polar axis rod with finials
    const axisGeo = new THREE.CylinderGeometry(0.018, 0.018, 5.4, 16);
    const axisRod = new THREE.Mesh(axisGeo, antiqueBronze);
    axisRod.rotation.z = THREE.MathUtils.degToRad(23.4);
    root.add(axisRod);

    const finialGeo = new THREE.OctahedronGeometry(0.095, 0);
    const northFinial = new THREE.Mesh(finialGeo, brushedGold);
    northFinial.position.set(0, 2.75, 0);
    axisRod.add(northFinial);
    const southFinial = new THREE.Mesh(finialGeo, brushedGold);
    southFinial.position.set(0, -2.75, 0);
    axisRod.add(southFinial);

    // Orbiting planetary nodes (satellite accents)
    const moonA = new THREE.Group();
    const moonAMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 24, 24),
      ivoryPearl
    );
    moonAMesh.position.set(1.92, 0, 0);
    moonA.add(moonAMesh);
    midRingGroup.add(moonA);

    const moonB = new THREE.Group();
    const moonBMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.145, 24, 24),
      violetGlass
    );
    moonBMesh.position.set(-2.35, 0, 0);
    moonB.add(moonBMesh);
    outerRing.add(moonB);

    const moonC = new THREE.Group();
    const moonCMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 20, 20),
      brushedGold
    );
    moonCMesh.position.set(1.48, 0, 0);
    moonC.add(moonCMesh);
    innerRing.add(moonC);

    // Delicate orbital starfield particles
    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.6 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xf4df9c,
      size: 0.032,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      _pointerTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      _pointerTarget.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onResize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.ALREADY_SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const renderFrame = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const speed = prefersReducedMotion ? 0 : 1;

      root.rotation.x = THREE.MathUtils.damp(
        root.rotation.x,
        0.16 + _pointerTarget.y * 0.14,
        2.6,
        delta || 0.016
      );
      root.rotation.y = THREE.MathUtils.damp(
        root.rotation.y,
        _pointerTarget.x * 0.24,
        2.6,
        delta || 0.016
      );

      outerRing.rotation.z += delta * 0.09 * speed;
      midRingGroup.rotation.y += delta * 0.18 * speed;
      innerRing.rotation.x -= delta * 0.22 * speed;
      latticeMesh.rotation.y -= delta * 0.12 * speed;
      coreMesh.rotation.y += delta * 0.08 * speed;
      moonA.rotation.y += delta * 0.55 * speed;
      moonB.rotation.z -= delta * 0.35 * speed;
      moonC.rotation.y += delta * 0.72 * speed;
      stars.rotation.y += delta * 0.025 * speed;

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(renderFrame);
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.InstancedMesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
