"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeHero() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const mount = mountRef.current;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09090b, 0.008);

    const camera = new THREE.PerspectiveCamera(
      70,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 16);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // --- 1. GALAXY PARTICLE SPHERE ---
    const galaxyCount = 2000;
    const gPos = new Float32Array(galaxyCount * 3);
    const gColor = new Float32Array(galaxyCount * 3);
    const colorA = new THREE.Color(0x8b5cf6);
    const colorB = new THREE.Color(0x06b6d4);

    for (let i = 0; i < galaxyCount; i++) {
      const radius = 4 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      gPos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      gPos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      gPos[i * 3 + 2] = radius * Math.cos(phi);

      const mixed = colorA.clone().lerp(colorB, Math.random());
      gColor[i * 3] = mixed.r;
      gColor[i * 3 + 1] = mixed.g;
      gColor[i * 3 + 2] = mixed.b;
    }
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute("position", new THREE.BufferAttribute(gPos, 3));
    gGeo.setAttribute("color", new THREE.BufferAttribute(gColor, 3));
    const gMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
    });
    const galaxy = new THREE.Points(gGeo, gMat);
    scene.add(galaxy);

    // --- 2. TORUS KNOT - Center 3D Shape ---
    const knotGeo = new THREE.TorusKnotGeometry(2.2, 0.55, 220, 32);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    knot.position.set(4.5, 0, 0);
    scene.add(knot);

    // Inner solid small sphere
    const coreGeo = new THREE.SphereGeometry(0.9, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    core.position.set(4.5, 0, 0);
    scene.add(core);

    // --- 3. FLOATING RINGS ---
    const rings: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const ringGeo = new THREE.TorusGeometry(3 + i * 1.2, 0.02, 8, 100);
      const ringMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x8b5cf6 : 0x06b6d4,
        transparent: true,
        opacity: 0.25,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.2;
      ring.position.y = -3;
      scene.add(ring);
      rings.push(ring);
    }

    // --- MOUSE ---
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      targetRotY = mouseX * 0.6;
      targetRotX = mouseY * 0.4;
    };
    window.addEventListener("mousemove", onMouseMove);

    // --- CLICK PE BLAST ---
    const onClick = () => {
      knot.scale.set(1.25, 1.25, 1.25);
      setTimeout(() => knot.scale.set(1, 1, 1), 200);
    };
    window.addEventListener("click", onClick);

    const clock = new THREE.Clock();
    let raf: number;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      galaxy.rotation.y = t * 0.08;
      galaxy.rotation.x = Math.sin(t * 0.15) * 0.2;

      knot.rotation.x = t * 0.35;
      knot.rotation.y = t * 0.45;
      knot.position.y = Math.sin(t * 0.8) * 0.4;
      // Mouse se knot hilta hai
      knot.rotation.x += (targetRotX - knot.rotation.x) * 0.02;
      knot.rotation.y += (targetRotY - knot.rotation.y) * 0.02;

      core.rotation.x = -t * 0.6;
      core.rotation.y = t * 0.7;
      core.scale.setScalar(1 + Math.sin(t * 2) * 0.12);

      rings.forEach((r, i) => {
        r.rotation.z = t * (0.1 + i * 0.05);
        r.position.y = -3 + Math.sin(t * 0.6 + i) * 0.3;
      });

      camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.02;
      camera.position.y += (mouseY * 1 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("click", onClick);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div
    ref={mountRef}
    className="pointer-events-none fixed inset-0 h-full w-full opacity-90"
  />
  );
}

