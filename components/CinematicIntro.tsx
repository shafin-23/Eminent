"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { PHOTO_SLOTS } from "@/lib/photos";
import { buildExtrudedLogoGroup, loadAndExtrudeLogo } from "@/lib/logo3d";

export const INTRO_DONE_EVENT = "eq:intro-done";

/**
 * Generates an offscreen canvas fallback texture of the ornate champagne-gold & rose 'E'
 * emblem so the 3D intro still renders accurately if /photos/logo.png fails to load.
 */
function createFallbackLogoCanvas(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, 768, 768);

  const goldGrad = ctx.createLinearGradient(220, 120, 560, 610);
  goldGrad.addColorStop(0, "#F5E2B8");
  goldGrad.addColorStop(0.4, "#C8A45D");
  goldGrad.addColorStop(0.75, "#9C7838");
  goldGrad.addColorStop(1, "#DFC28C");

  const roseGrad = ctx.createLinearGradient(230, 140, 540, 590);
  roseGrad.addColorStop(0, "#F3A3B8");
  roseGrad.addColorStop(0.5, "#D9577F");
  roseGrad.addColorStop(1, "#A62853");

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.moveTo(510, 195);
  ctx.bezierCurveTo(430, 120, 270, 155, 250, 255);
  ctx.bezierCurveTo(232, 345, 345, 390, 420, 360);
  ctx.bezierCurveTo(285, 395, 210, 485, 240, 585);
  ctx.bezierCurveTo(275, 680, 465, 675, 540, 545);
  ctx.stroke();

  ctx.strokeStyle = roseGrad;
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(506, 200);
  ctx.bezierCurveTo(430, 130, 278, 162, 258, 255);
  ctx.bezierCurveTo(240, 340, 348, 384, 415, 358);
  ctx.bezierCurveTo(290, 395, 222, 482, 248, 578);
  ctx.bezierCurveTo(282, 668, 458, 662, 534, 542);
  ctx.stroke();

  return canvas;
}

/**
 * Renders the repeating circular brand title strip wrapped around a 3D cylinder
 * below the rotating 3D extruded logo during the cinematic opening sequence.
 */
function createRingTextCanvas(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = '600 54px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, "#9E7B3D");
  grad.addColorStop(0.25, "#D9BC84");
  grad.addColorStop(0.5, "#8E6C30");
  grad.addColorStop(0.75, "#DFC28C");
  grad.addColorStop(1, "#9E7B3D");

  ctx.fillStyle = grad;
  const text = "EMINENT QUEEN'S ATTIRE  •  EMINENT QUEEN'S ATTIRE  •  EMINENT QUEEN'S ATTIRE  •  ";
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  return canvas;
}

/**
 * Full-screen Three.js cinematic intro displaying the solid 3D metallic-gold extruded brand logo,
 * champagne spotlighting, circular rotating brand ring, and smooth settle transition into the header.
 */
export default function CinematicIntro() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"playing" | "docking" | "done">("playing");
  const skippedRef = useRef(false);

  // Smoothly docks the intro overlay into the permanent navbar and unlocks page scroll
  const finishIntro = () => {
    if (skippedRef.current) return;
    skippedRef.current = true;
    setPhase("docking");
    document.body.classList.remove("intro-lock");
    window.dispatchEvent(new Event(INTRO_DONE_EVENT));
    setTimeout(() => {
      setPhase("done");
    }, 950);
  };

  useEffect(() => {
    document.body.classList.add("intro-lock");
    const isMobile = window.innerWidth < 768;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion ? 1200 : isMobile ? 3500 : 4800;

    const autoTimer = setTimeout(() => finishIntro(), duration);

    const container = mountRef.current;
    if (!container) {
      return () => {
        clearTimeout(autoTimer);
        document.body.classList.remove("intro-lock");
      };
    }

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(0, 0.2, 6.4);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile, powerPreference: "high-performance" });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);

      // Warm ambient + champagne metallic spotlighting for crisp 3D gold edges
      scene.add(new THREE.AmbientLight(0xfff5e9, 1.8));

      const keyLight = new THREE.SpotLight(0xffe6b8, 3.6, 18, Math.PI / 4, 0.5);
      keyLight.position.set(2.8, 3.6, 5.2);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xf5c8d4, 2.4, 14);
      rimLight.position.set(-3.2, -1.0, 3.5);
      scene.add(rimLight);

      const shineLight = new THREE.PointLight(0xffe4aa, 3.4, 12);
      shineLight.position.set(0, 2.5, 3);
      scene.add(shineLight);

      const backLight = new THREE.PointLight(0xfff1dc, 2.8, 12);
      backLight.position.set(0, 1.0, -4.5);
      scene.add(backLight);

      // Center 3D Extruded Logo Sculpture group
      const logoGroup = new THREE.Group();
      logoGroup.position.y = 0.42;
      scene.add(logoGroup);

      const extrudeOpts = {
        baseSize: isMobile ? 2.45 : 2.85,
        depth: 0.16,
        slices: isMobile ? 16 : 28,
        maxTexDim: isMobile ? 512 : 1024,
      };

      // Instant extruded fallback while /photos/logo.png loads
      let activeSculpture = buildExtrudedLogoGroup(createFallbackLogoCanvas(), extrudeOpts);
      logoGroup.add(activeSculpture);

      // Swap in exact extruded 3D sculpture of user's /photos/logo.png
      loadAndExtrudeLogo(PHOTO_SLOTS.logo, extrudeOpts, (realSculpture) => {
        logoGroup.remove(activeSculpture);
        activeSculpture = realSculpture;
        logoGroup.add(activeSculpture);
      });

      // Separate 3D Circular Rotating Brand Name Ring below the 3D logo
      const ringTex = new THREE.CanvasTexture(createRingTextCanvas());
      ringTex.colorSpace = THREE.SRGBColorSpace;
      ringTex.wrapS = THREE.RepeatWrapping;

      const ringGeo = new THREE.CylinderGeometry(2.35, 2.35, 0.34, 72, 1, true);
      const ringMat = new THREE.MeshBasicMaterial({
        map: ringTex,
        transparent: true,
        opacity: 0.88,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.set(0, -1.32, 0);
      ringMesh.rotation.x = 0.22;
      scene.add(ringMesh);

      // Powder pink & champagne bokeh particles
      const count = isMobile ? 28 : 64;
      const pGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 11;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1.2;
      }
      pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        size: isMobile ? 0.08 : 0.11,
        color: 0xebd0d7,
        transparent: true,
        opacity: 0.55,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      const start = performance.now();
      const animate = (now: number) => {
        const t = (now - start) / 1000;
        // Showcase the 3D extruded metallic-gold sides smoothly during rotation
        logoGroup.rotation.y = Math.sin(t * 1.1) * 0.55 + t * 1.35;
        logoGroup.rotation.x = Math.sin(t * 0.9) * 0.08;
        logoGroup.position.y = 0.42 + Math.sin(t * 1.6) * 0.05;

        // Orbiting shine light for metallic champagne gold reflection across extruded edges
        shineLight.position.x = Math.cos(t * 2.0) * 3.4;
        shineLight.position.z = 2.6 + Math.sin(t * 2.0) * 1.2;

        // Separate 3D circular text rotation
        ringMesh.rotation.y = -t * 0.55;
        particles.rotation.y = t * 0.04;

        renderer?.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };
      rafId = requestAnimationFrame(animate);

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", handleResize);

      return () => {
        clearTimeout(autoTimer);
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", handleResize);
        document.body.classList.remove("intro-lock");
        if (renderer && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
        renderer?.dispose();
      };
    } catch {
      return () => {
        clearTimeout(autoTimer);
        document.body.classList.remove("intro-lock");
      };
    }
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-label="Eminent Queen's Attire 3D Logo Intro"
      className={`fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-hidden transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "docking"
          ? "opacity-0 -translate-y-16 scale-75 pointer-events-none"
          : "opacity-100 translate-y-0 scale-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 42%, #FFFDF9 0%, #FAF1E8 42%, #F4DFDF 78%, #EFE2D2 100%)",
      }}
    >
      {/* Subtle bokeh glow accents */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#F5D7DC]/45 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-[#E4CB96]/35 blur-3xl" />

      {/* Three.js 3D Extruded Logo Stage */}
      <div ref={mountRef} className="absolute inset-0" />

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={finishIntro}
        className="fixed bottom-7 right-7 z-20 rounded-full border border-[#C8A45D]/40 bg-[#FDFBF7]/90 px-5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase text-[#4B3D37] shadow-lg backdrop-blur-md transition hover:border-[#C8A45D] hover:bg-white"
      >
        Skip intro
      </button>
    </div>
  );
}
