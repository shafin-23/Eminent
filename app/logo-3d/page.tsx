"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ArrowLeft, Download, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { PHOTO_SLOTS } from "@/lib/photos";
import { loadAndExtrudeLogo } from "@/lib/logo3d";

/**
 * Interactive 3D Logo Studio (/logo-3d) rendering the brand's original logo.png as a solid
 * metallic champagne-gold 3D sculpture with 360° drag-to-orbit, depth control, and PNG snapshot export.
 */
export default function Logo3DStudioPage() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const [depthMm, setDepthMm] = useState(0.2);
  const [bgTheme, setBgTheme] = useState<"cream" | "dark" | "transparent">("cream");
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const autoSpinRef = useRef(autoSpin);
  const resetViewRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const w = container.clientWidth || 800;
    const h = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 50);
    camera.position.set(0, 0, 5.4);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    scene.add(new THREE.AmbientLight(0xfff5e9, 1.8));
    const key = new THREE.SpotLight(0xffe6b8, 3.8, 20, Math.PI / 4, 0.5);
    key.position.set(3, 4, 5);
    scene.add(key);

    const rim = new THREE.PointLight(0xf5c8d4, 2.5, 14);
    rim.position.set(-3.5, -1.5, 3);
    scene.add(rim);

    const shine = new THREE.PointLight(0xffe4aa, 3.5, 12);
    shine.position.set(0, 2.5, 3.5);
    scene.add(shine);

    const back = new THREE.PointLight(0xfff0d8, 2.8, 12);
    back.position.set(0, 1, -4.5);
    scene.add(back);

    const holder = new THREE.Group();
    scene.add(holder);

    loadAndExtrudeLogo(
      PHOTO_SLOTS.logo,
      { baseSize: 2.95, depth: depthMm, slices: 32, maxTexDim: 1024 },
      (sculpture) => {
        holder.add(sculpture);
      }
    );

    let dragging = false;
    let px = 0;
    let py = 0;
    let rotY = 0.35;
    let rotX = -0.06;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      px = e.clientX;
      py = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      rotY += (e.clientX - px) * 0.01;
      rotX = Math.max(-0.65, Math.min(0.65, rotX + (e.clientY - py) * 0.008));
      px = e.clientX;
      py = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };

    renderer.domElement.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    resetViewRef.current = () => {
      rotY = 0.35;
      rotX = -0.06;
    };

    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (autoSpinRef.current && !dragging) {
        rotY += dt * 0.85;
      }
      holder.rotation.y = rotY;
      holder.rotation.x = rotX;
      shine.position.x = Math.cos(now * 0.002) * 3.2;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 800;
      const nh = container.clientHeight || 520;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [depthMm]);

  // Exports a crisp PNG snapshot of the current 3D angle directly to the user's device
  const handleDownloadSnapshot = () => {
    const canvas = rendererRef.current?.domElement;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "eminent-queens-attire-3d-logo.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <main className="min-h-screen marble-surface px-4 sm:px-8 py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6C30] hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to 3D Showroom
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A45D]/40 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#7D5E29]">
            <Sparkles className="h-3.5 w-3.5 text-[#C8A45D]" /> 3D Extruded Brand Logo Studio
          </span>
        </div>

        <div className="text-center space-y-1">
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#261E1B]">
            Eminent Queen&apos;s Attire — 3D Metallic Logo
          </h1>
          <p className="text-xs sm:text-sm text-[#6E625C]">
            Drag to rotate 360° and inspect the extruded metallic champagne-gold depth, or export a 3D PNG snapshot.
          </p>
        </div>

        {/* 3D Canvas Stage */}
        <div
          className="relative overflow-hidden rounded-3xl border border-[#C8A45D]/40 shadow-2xl"
          style={{
            background:
              bgTheme === "cream"
                ? "radial-gradient(circle at 50% 42%, #FFFDF9 0%, #FAF1E8 45%, #F4DFDF 82%, #EFE2D2 100%)"
                : bgTheme === "dark"
                ? "radial-gradient(circle at 50% 35%, #2B2024 0%, #130E11 80%)"
                : "repeating-conic-gradient(#eae6df 0% 25%, #f9f7f4 0% 50%) 50% / 20px 20px",
          }}
        >
          <div ref={mountRef} className="h-[420px] sm:h-[540px] w-full cursor-grab active:cursor-grabbing" />
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#C8A45D]/35 bg-[#FDFBF7] p-4 sm:p-5 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoSpin((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A45D]/45 bg-white px-4 py-2 text-xs font-semibold text-[#261E1B]"
            >
              {autoSpin ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {autoSpin ? "Pause Spin" : "Auto Spin"}
            </button>
            <button
              type="button"
              onClick={() => resetViewRef.current?.()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A45D]/45 bg-white px-4 py-2 text-xs font-semibold text-[#261E1B]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Angle
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-2 font-medium text-[#5C4938]">
              3D Depth:
              <input
                type="range"
                min={0.08}
                max={0.34}
                step={0.02}
                value={depthMm}
                onChange={(e) => setDepthMm(Number(e.target.value))}
                className="accent-[#C8A45D]"
              />
            </label>

            <div className="inline-flex rounded-full border border-[#C8A45D]/35 bg-white p-1">
              {(["cream", "dark", "transparent"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setBgTheme(t)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize ${
                    bgTheme === t ? "bg-[#C8A45D] text-[#241A13]" : "text-[#5C4938]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadSnapshot}
            className="champagne-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
          >
            <Download className="h-4 w-4" /> Download 3D PNG
          </button>
        </div>
      </div>
    </main>
  );
}
