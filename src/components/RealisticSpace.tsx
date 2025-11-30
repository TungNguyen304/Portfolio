"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface PlanetObject {
  mesh: THREE.Mesh;
  speed: number;
}

export default function RealisticSpace() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      10000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 1);
    containerRef.current.appendChild(renderer.domElement);

    // Create real star field
    const starsGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(3000);
    const starColors = new Float32Array(3000);

    for (let i = 0; i < 1000; i++) {
      const i3 = i * 3;
      const radius = Math.random() * 500 + 100;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      starPositions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPositions[i3 + 2] = radius * Math.cos(phi);

      const colorType = Math.random();
      if (colorType < 0.7) {
        const intensity = Math.random() * 0.3 + 0.7;
        starColors[i3] = intensity;
        starColors[i3 + 1] = intensity;
        starColors[i3 + 2] = intensity;
      } else if (colorType < 0.85) {
        starColors[i3] = Math.random() * 0.3 + 0.5;
        starColors[i3 + 1] = Math.random() * 0.3 + 0.5;
        starColors[i3 + 2] = 1;
      } else {
        starColors[i3] = 1;
        starColors[i3 + 1] = Math.random() * 0.4 + 0.3;
        starColors[i3 + 2] = Math.random() * 0.2;
      }
    }

    starsGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starsGeometry.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starsMaterial = new THREE.PointsMaterial({
      size: 1.5,
      vertexColors: true,
      sRGBColorSpace: true,
    });

    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // Create planets
    const planets: PlanetObject[] = [];

    const earthGeometry = new THREE.SphereGeometry(25, 64, 64);
    const earthMaterial = new THREE.MeshPhongMaterial({
      color: 0x2196f3,
      emissive: 0x1976d2,
      shininess: 5,
    });
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    earth.position.set(80, -30, -100);
    planets.push({ mesh: earth, speed: 0.0005 });
    scene.add(earth);

    const marsGeometry = new THREE.SphereGeometry(18, 64, 64);
    const marsMaterial = new THREE.MeshPhongMaterial({
      color: 0xe27b58,
      emissive: 0xc24632,
    });
    const mars = new THREE.Mesh(marsGeometry, marsMaterial);
    mars.position.set(-120, 50, -150);
    planets.push({ mesh: mars, speed: 0.0003 });
    scene.add(mars);

    const jupiterGeometry = new THREE.SphereGeometry(40, 64, 64);
    const jupiterMaterial = new THREE.MeshPhongMaterial({
      color: 0xdaa520,
      emissive: 0xb8860b,
    });
    const jupiter = new THREE.Mesh(jupiterGeometry, jupiterMaterial);
    jupiter.position.set(150, -80, -200);
    planets.push({ mesh: jupiter, speed: 0.0002 });
    scene.add(jupiter);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 0.8);
    pointLight.position.set(100, 100, 100);
    scene.add(pointLight);

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      planets.forEach((planet) => {
        planet.mesh.rotation.x += 0.001;
        planet.mesh.rotation.y += planet.speed;
      });

      stars.rotation.y += 0.00005;
      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      starsGeometry.dispose();
      starsMaterial.dispose();
      earthGeometry.dispose();
      earthMaterial.dispose();
      marsGeometry.dispose();
      marsMaterial.dispose();
      jupiterGeometry.dispose();
      jupiterMaterial.dispose();
      if (containerRef.current?.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 z-0" />;
}
