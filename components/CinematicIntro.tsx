"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { PHOTO_SLOTS } from "@/lib/photos";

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
  const cx = 384;
  const cy = 370;

  // Soft golden aura behind logo
  const aura = ctx.createRadialGradient(cx, cy, 30, cx, cy, 290);
  aura.addColorStop(0, "rgba(223,194,140,0.34)");
  aura.addColorStop(0.55, "rgba(245,215,220,0.18)");
  aura.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, 768, 768);

  // Ornate script 'E' with champagne gold & rose gradient matching the reference video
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

  // Outer gold metallic stroke
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.moveTo(510, 195);
  ctx.bezierCurveTo(430, 120, 270, 155, 250, 255);
  ctx.bezierCurveTo(232, 345, 345, 390, 420, 360);
  ctx.bezierCurveTo(285, 395, 210, 485, 240, 585);
  ctx.bezierCurveTo(275, 680, 465, 675, 540, 545);
  ctx.stroke();

  // Inner rose-pink ribbon stroke
  ctx.strokeStyle = roseGrad;
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(506, 200);
  ctx.bezierCurveTo(430, 130, 278, 162, 258, 255);
  ctx.bezierCurveTo(240, 340, 348, 384, 415, 358);
  ctx.bezierCurveTo(290, 395, 222, 482, 248, 578);
  ctx.bezierCurveTo(282, 668, 458, 662, 534, 542);
  ctx.stroke();

  // Hanging pearl & jewel strands
  const drops = [
    { x: 268, y1: 235, y2: 335, color: "#D66589" },
    { x: 304, y1: 215, y2: 358, color: "#C8A45D" },
    { x: 340, y1: 222, y2: 325, color: "#D66589" },
  ];
  drops.forEach((d) => {
    ctx.strokeStyle = "#C8A45D";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(d.x, d.y1);
    ctx.lineTo(d.x, d.y2);
    ctx.stroke();

    ctx.fillStyle = d.color;
    ctx.beginPath();
    ctx.arc(d.x, d.y2 + 9, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  // Floral bouquet at bottom-left curve
  const flowers = [
    { x: 255, y: 552, r: 30, fill: "#EBA6BA" },
    { x: 305, y: 582, r: 24, fill: "#B34269" },
    { x: 222, y: 588, r: 20, fill: "#FDF6EE" },
  ];
  flowers.forEach((f) => {
    ctx.fillStyle = f.fill;
    ctx.strokeStyle = "#C8A45D";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#DFC28C";
    ctx.beginPath();
    ctx.arc(f.x, f.y, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  return canvas;
}

/**
 * Renders the repeating circular brand title strip wrapped around a 3D cylinder
 * below the rotating logo during the cinematic opening sequence.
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
 * Full-screen Three.js cinematic intro displaying the 3D rotating brand logo,
 * champagne metallic lighting, circular brand ring, and smooth settle transition into the header.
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
    const duration = reducedMotion ? 1200 : isMobile ? 3400 : 4600;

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
      camera.position.set(0, 0.25, 6.2);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile, powerPreference: "high-performance" });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);

      // Warm ambient + champagne spotlighting
      const ambient = new THREE.AmbientLight(0xfff5e9, 1.8);
      scene.add(ambient);

      const keyLight = new THREE.SpotLight(0xffe6b8, 3.2, 18, Math.PI / 4, 0.5);
      keyLight.position.set(2.8, 3.6, 5.2);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xf5c8d4, 2.2, 14);
      rimLight.position.set(-3.2, -1.0, 3.5);
      scene.add(rimLight);

      const shineLight = new THREE.PointLight(0xffe4aa, 2.8, 10);
      shineLight.position.set(0, 2.5, 3);
      scene.add(shineLight);

      const backLight = new THREE.PointLight(0xfff1dc, 2.6, 12);
      backLight.position.set(0, 1.0, -4.5);
      scene.add(backLight);

      // Center 3D Logo group
      const logoGroup = new THREE.Group();
      logoGroup.position.y = 0.55;
      scene.add(logoGroup);

      const fallbackTex = new THREE.CanvasTexture(createFallbackLogoCanvas());
      fallbackTex.colorSpace = THREE.SRGBColorSpace;

      const logoMat = new THREE.MeshStandardMaterial({
        map: fallbackTex,
        emissive: new THREE.Color(0xffffff),
        emissiveMap: fallbackTex,
        emissiveIntensity: 0.45,
        transparent: true,
        roughness: 0.24,
        metalness: 0.18,
        side: THREE.DoubleSide,
      });

      const logoMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 2.55), logoMat);
      logoGroup.add(logoMesh);

      // Subtle metallic champagne gold backing halo ring
      const haloGeo = new THREE.TorusGeometry(1.18, 0.016, 16, 96);
      const haloMat = new THREE.MeshStandardMaterial({
        color: 0xd4b16a,
        metalness: 0.9,
        roughness: 0.22,
        transparent: true,
        opacity: 0.55,
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.position.z = -0.06;
      logoGroup.add(haloMesh);

      // Try loading user's original /photos/logo.png
      const loader = new THREE.TextureLoader();
      loader.load(
        PHOTO_SLOTS.logo,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          const img = tex.image as HTMLImageElement | undefined;
          if (img && img.width && img.height) {
            const aspect = img.width / img.height;
            logoMesh.scale.set(aspect >= 1 ? 1 : aspect, aspect >= 1 ? 1 / aspect : 1, 1);
          }
          logoMat.map = tex;
          logoMat.emissiveMap = tex;
          logoMat.emissiveIntensity = 0.52;
          logoMat.needsUpdate = true;
        },
        undefined,
        () => {
          // Keeps fallback ornate 'E' texture smoothly
        }
      );

      // Separate 3D Circular Rotating Brand Name Ring below the logo
      const ringTex = new THREE.CanvasTexture(createRingTextCanvas());
      ringTex.colorSpace = THREE.SRGBColorSpace;
      ringTex.wrapS = THREE.RepeatWrapping;

      const ringGeo = new THREE.CylinderGeometry(2.35, 2.35, 0.36, 72, 1, true);
      const ringMat = new THREE.MeshBasicMaterial({
        map: ringTex,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.set(0, -1.18, 0);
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
        // Smooth luxury 3D rotation
        logoGroup.rotation.y = Math.sin(t * 1.15) * 0.45 + t * 1.25;
        logoGroup.position.y = 0.55 + Math.sin(t * 1.6) * 0.06;
        // Orbiting shine light for champagne metallic reflection
        shineLight.position.x = Math.cos(t * 1.9) * 3.2;
        shineLight.position.z = 2.6 + Math.sin(t * 1.9) * 1.1;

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
      aria-label="Eminent Queen's Attire Cinematic Intro"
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

      {/* Three.js 3D Stage */}
      <div ref={mountRef} className="absolute inset-0" />

      {/* Tagline overlay centered cleanly like the reference video */}
      <div className="pointer-events-none relative z-10 mt-52 text-center px-4">
        <p className="font-serif-luxury italic text-base sm:text-lg tracking-[0.14em] text-[#5B4942]">
          never Compromise with Quality
        </p>
      </div>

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
