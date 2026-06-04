"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import * as THREE from "three";

const nodes = [
  { label: "Website", x: "18%", y: "24%" },
  { label: "CRM", x: "66%", y: "18%" },
  { label: "Automation", x: "48%", y: "48%" },
  { label: "Analytics", x: "22%", y: "70%" },
  { label: "Revenue", x: "72%", y: "72%" }
];

export function HeroEcosystem() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.z = 4.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.IcosahedronGeometry(1.25, 1);
    const material = new THREE.MeshStandardMaterial({ color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.22 });
    const core = new THREE.Mesh(geometry, material);
    group.add(core);

    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 320;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 6;
      positions[i + 1] = (Math.random() - 0.5) * 4.6;
      positions[i + 2] = (Math.random() - 0.5) * 4;
    }
    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particlesGeometry,
      new THREE.PointsMaterial({ color: 0xd4af37, size: 0.018, transparent: true, opacity: 0.8 })
    );
    scene.add(particles);

    const light = new THREE.PointLight(0x00d4ff, 2.5, 10);
    light.position.set(1.5, 2, 3);
    scene.add(light, new THREE.AmbientLight(0xffffff, 0.9));

    const handleResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      group.rotation.x += 0.0025;
      group.rotation.y += 0.004;
      particles.rotation.y -= 0.0015;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      particlesGeometry.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="premium-border glass-panel relative h-[34rem] overflow-hidden rounded-[2rem] lg:h-[42rem]">
      <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.1),transparent_48%)]" />
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="flow" x1="0" x2="1">
            <stop stopColor="#00D4FF" stopOpacity="0.15" />
            <stop offset="0.55" stopColor="#00D4FF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#D4AF37" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <path d="M130 130 C280 60 360 220 520 110" stroke="url(#flow)" strokeWidth="2" fill="none" strokeDasharray="10 14">
          <animate attributeName="stroke-dashoffset" from="0" to="-120" dur="4s" repeatCount="indefinite" />
        </path>
        <path d="M175 365 C315 245 395 335 560 375" stroke="url(#flow)" strokeWidth="2" fill="none" strokeDasharray="10 14">
          <animate attributeName="stroke-dashoffset" from="0" to="-120" dur="5s" repeatCount="indefinite" />
        </path>
      </svg>
      {nodes.map((node, index) => (
        <motion.div
          key={node.label}
          className="absolute rounded-2xl border border-white/15 bg-slate-950/70 px-4 py-3 shadow-2xl backdrop-blur-xl"
          style={{ left: node.x, top: node.y }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4 + index * 0.35, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary shadow-[0_0_18px_#00d4ff]" />
          <span className="text-sm font-medium text-white">{node.label}</span>
        </motion.div>
      ))}
      <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/10 bg-slate-950/70 p-4 backdrop-blur-xl">
        <div className="mb-3 flex items-center justify-between text-xs text-muted">
          <span>System Throughput</span>
          <span className="text-primary">Live orchestration</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" animate={{ x: ["-35%", "0%", "35%"] }} transition={{ duration: 3, repeat: Infinity, repeatType: "mirror" }} style={{ width: "72%" }} />
        </div>
      </div>
    </div>
  );
}
