import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

export const GeometricSculpture = () => {
  const mountRef = useRef(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;

    // Dimensions
    let width = container.clientWidth || 380;
    let height = container.clientHeight || 380;

    // Scene, Camera, Renderer
    let scene, camera, renderer, animationFrameId;
    let outerGroup, innerMesh, vertexPoints;

    // Mouse tracking with smooth lerp
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    try {
      scene = new THREE.Scene();

      camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.z = 5.2;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      // Main container group
      outerGroup = new THREE.Group();
      scene.add(outerGroup);

      // --- Layer 1: Outer Refined Geodesic Wireframe (Icosahedron Detail 1) ---
      const outerGeo = new THREE.IcosahedronGeometry(1.9, 1);
      const wireframeGeo = new THREE.WireframeGeometry(outerGeo);
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x252C26,
        transparent: true,
        opacity: 0.85,
        linewidth: 1
      });
      const outerLines = new THREE.LineSegments(wireframeGeo, lineMaterial);
      outerGroup.add(outerLines);

      // --- Layer 2: Glowing Lime Vertex Nodes ---
      // Get unique vertices from outer geometry
      const positionAttr = outerGeo.getAttribute('position');
      const uniquePointsMap = new Map();
      for (let i = 0; i < positionAttr.count; i++) {
        const x = positionAttr.getX(i);
        const y = positionAttr.getY(i);
        const z = positionAttr.getZ(i);
        const key = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
        if (!uniquePointsMap.has(key)) {
          uniquePointsMap.set(key, new THREE.Vector3(x, y, z));
        }
      }

      const pointsArray = Array.from(uniquePointsMap.values());
      const pointsGeo = new THREE.BufferGeometry().setFromPoints(pointsArray);
      
      // Node particle texture
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, '#B7F36B');
      grad.addColorStop(0.4, 'rgba(183, 243, 107, 0.8)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
      const pointTexture = new THREE.CanvasTexture(canvas);

      const pointsMat = new THREE.PointsMaterial({
        size: 0.08,
        map: pointTexture,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      vertexPoints = new THREE.Points(pointsGeo, pointsMat);
      outerGroup.add(vertexPoints);

      // --- Layer 3: Inner Concentric Octahedron Core ---
      const innerGeo = new THREE.OctahedronGeometry(1.05, 0);
      const innerWireGeo = new THREE.WireframeGeometry(innerGeo);
      const innerLineMat = new THREE.LineBasicMaterial({
        color: 0x4C6332,
        transparent: true,
        opacity: 0.45
      });
      innerMesh = new THREE.LineSegments(innerWireGeo, innerLineMat);
      outerGroup.add(innerMesh);

      // --- Layer 4: Central Subtle Point Node ---
      const coreGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0)]);
      const coreMat = new THREE.PointsMaterial({
        size: 0.12,
        color: 0xB7F36B,
        transparent: true,
        opacity: 0.6
      });
      const corePoint = new THREE.Points(coreGeo, coreMat);
      outerGroup.add(corePoint);

      // Soft ambient light
      const ambientLight = new THREE.AmbientLight(0xF1F4EE, 0.5);
      scene.add(ambientLight);

      // Soft lime rim directional light
      const dirLight = new THREE.DirectionalLight(0xB7F36B, 0.7);
      dirLight.position.set(3, 4, 3);
      scene.add(dirLight);

      // Pointer event handlers (desktop only)
      const handleMouseMove = (e) => {
        if (isMobile || prefersReducedMotion) return;
        const rect = container.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        targetX = x * 0.45;
        targetY = y * 0.45;
      };

      const handleMouseLeave = () => {
        targetX = 0;
        targetY = 0;
      };

      if (!isMobile && !prefersReducedMotion) {
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        container.addEventListener('mouseleave', handleMouseLeave);
      }

      // Responsive Resize Observer
      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const newW = entry.contentRect.width;
          const newH = entry.contentRect.height;
          if (newW > 0 && newH > 0 && renderer && camera) {
            camera.aspect = newW / newH;
            camera.updateProjectionMatrix();
            renderer.setSize(newW, newH);
          }
        }
      });
      resizeObserver.observe(container);

      // Animation Loop
      let clock = new THREE.Clock();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);

        const delta = clock.getDelta();

        if (!prefersReducedMotion) {
          // Slow, continuous idle rotation
          outerGroup.rotation.y += 0.0022;
          outerGroup.rotation.x += 0.0011;

          // Inner core slight counter-rotation
          if (innerMesh) {
            innerMesh.rotation.y -= 0.0035;
            innerMesh.rotation.z += 0.0018;
          }

          // Gentle pointer-responsive tilt (smooth lerp damping)
          mouseX += (targetX - mouseX) * 0.06;
          mouseY += (targetY - mouseY) * 0.06;

          outerGroup.position.x = mouseX * 0.35;
          outerGroup.position.y = mouseY * 0.35;
          outerGroup.rotation.y += mouseX * 0.015;
          outerGroup.rotation.x -= mouseY * 0.015;
        }

        renderer.render(scene, camera);
      };

      if (prefersReducedMotion) {
        // Render single static frame at pleasant isometric angle
        outerGroup.rotation.set(0.35, 0.55, 0);
        renderer.render(scene, camera);
      } else {
        animate();
      }

      // Cleanup
      return () => {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        resizeObserver.disconnect();
        window.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);

        // Dispose Three.js objects
        outerGeo.dispose();
        wireframeGeo.dispose();
        lineMaterial.dispose();
        pointsGeo.dispose();
        pointsMat.dispose();
        pointTexture.dispose();
        innerGeo.dispose();
        innerWireGeo.dispose();
        innerLineMat.dispose();
        coreGeo.dispose();
        coreMat.dispose();

        if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
          renderer.dispose();
        }
      };
    } catch (err) {
      console.warn('[ThreeJS] WebGL initialization failed, using static fallback:', err);
      setWebglSupported(false);
    }
  }, []);

  return (
    <div className="relative w-full max-w-[420px] aspect-square mx-auto flex items-center justify-center select-none">
      {/* 3D WebGL Canvas Container */}
      <div 
        ref={mountRef} 
        className="w-full h-full flex items-center justify-center cursor-default"
        aria-label="Interactive 3D geometric technical sculpture"
        role="img"
      />

      {/* Fallback SVG if WebGL is disabled or unsupported */}
      {!webglSupported && (
        <svg viewBox="0 0 200 200" className="w-64 h-64 text-[#252C26] animate-[spin_40s_linear_infinite]">
          <polygon points="100,20 180,80 150,170 50,170 20,80" fill="none" stroke="currentColor" strokeWidth="1" />
          <polygon points="100,50 160,95 140,155 60,155 40,95" fill="none" stroke="#39443A" strokeWidth="1" />
          <circle cx="100" cy="20" r="3" fill="#B7F36B" />
          <circle cx="180" cy="80" r="3" fill="#B7F36B" />
          <circle cx="150" cy="170" r="3" fill="#B7F36B" />
          <circle cx="50" cy="170" r="3" fill="#B7F36B" />
          <circle cx="20" cy="80" r="3" fill="#B7F36B" />
        </svg>
      )}

      {/* Subtle depth vignette behind the 3D object */}
      <div 
        className="absolute inset-8 rounded-full pointer-events-none -z-10 blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, #B7F36B 0%, transparent 70%)' }}
      />
    </div>
  );
};

export default GeometricSculpture;
