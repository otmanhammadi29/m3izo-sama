'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroParticles() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    // Check reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const container = containerRef.current;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;
    
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Create 8-pointed star geometry
    function createStarGeometry(points = 8, outerR = 1, innerR = 0.4) {
      const verts = [];
      for (let i = 0; i < points * 2; i++) {
        const angle = (i * Math.PI) / points - Math.PI / 2;
        const r = i % 2 === 0 ? outerR : innerR;
        verts.push(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      }
      verts.push(verts[0], verts[1], verts[2]); // close path
      return new Float32Array(verts);
    }

    const starShape = new THREE.Shape();
    const starPoints = createStarGeometry();
    starShape.moveTo(starPoints[0], starPoints[1]);
    for(let i=3; i<starPoints.length; i+=3) {
      starShape.lineTo(starPoints[i], starPoints[i+1]);
    }

    const geometry = new THREE.ShapeGeometry(starShape);
    
    // We'll use InstancedMesh for performance
    const count = 800;
    const material = new THREE.MeshBasicMaterial({ 
      color: 0xD4832A, // Saffron
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide
    });
    
    const instancedMesh = new THREE.InstancedMesh(geometry, material, count);
    
    const dummy = new THREE.Object3D();
    const positions: {x:number, y:number, z:number, speed:number}[] = [];

    for (let i = 0; i < count; i++) {
      const radius = 5 + Math.random() * 5;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      positions.push({ x, y, z, speed: 0.2 + Math.random() * 0.5 });
      
      dummy.position.set(x, y, z);
      // scale down
      const scale = 0.02 + Math.random() * 0.03;
      dummy.scale.set(scale, scale, scale);
      dummy.rotation.z = Math.random() * Math.PI;
      dummy.updateMatrix();
      instancedMesh.setMatrixAt(i, dummy.matrix);
    }
    
    scene.add(instancedMesh);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollProgress = 0;

    const onDocumentMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) * 0.001;
      mouseY = (event.clientY - window.innerHeight / 2) * 0.001;
    };

    const onScroll = () => {
      // rough map scroll to 0-1 based on hero height
      const scrolled = window.scrollY;
      const maxScroll = window.innerHeight * 4; // since hero is 500vh
      scrollProgress = Math.min(scrolled / maxScroll, 1);
    };

    document.addEventListener('mousemove', onDocumentMouseMove, false);
    window.addEventListener('scroll', onScroll, false);

    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);
      
      const time = clock.getElapsedTime();
      
      targetX = mouseX * 2;
      targetY = mouseY * 2;
      
      instancedMesh.rotation.y += (targetX - instancedMesh.rotation.y) * 0.02;
      instancedMesh.rotation.x += (targetY - instancedMesh.rotation.x) * 0.02;

      // Disperse scale based on scroll
      const currentScale = 1 + scrollProgress * 2;
      instancedMesh.scale.set(currentScale, currentScale, currentScale);

      // Gentle drift
      for (let i = 0; i < count; i++) {
        instancedMesh.getMatrixAt(i, dummy.matrix);
        dummy.matrix.decompose(dummy.position, dummy.quaternion, dummy.scale);
        
        dummy.position.y += Math.sin(time * positions[i].speed + i) * 0.002;
        dummy.rotation.z += 0.01 * positions[i].speed;
        
        dummy.updateMatrix();
        instancedMesh.setMatrixAt(i, dummy.matrix);
      }
      instancedMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    const onWindowResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onWindowResize, false);

    return () => {
      document.removeEventListener('mousemove', onDocumentMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onWindowResize);
      container.removeChild(renderer.domElement);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 pointer-events-none z-10" />;
}
