"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Compass, Eye, RotateCcw, Sparkles, Camera } from "lucide-react";
import { PHOTO_SLOTS } from "@/lib/photos";
import MediaSlot from "./MediaSlot";
import { INTRO_DONE_EVENT } from "./CinematicIntro";

type HotspotId = "exterior" | "bridal-arch" | "party-arch" | "interior-cabinet";

const SHOWROOM_HOTSPOTS: {
  id: HotspotId;
  title: string;
  subtitle: string;
  detail: string;
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
}[] = [
  {
    id: "exterior",
    title: "Shop 123 Front",
    subtitle: "Rupayan Shopping Square",
    detail: "Real Shop No-123 storefront facade with central glass entrance doors.",
    cameraPos: [0, 1.75, 7.6],
    lookAt: [0, 1.85, 0],
  },
  {
    id: "bridal-arch",
    title: "Left Interior Gallery",
    subtitle: "Bridal Arch & Salon",
    detail: "Inside view of our arched couture display alcoves.",
    cameraPos: [-1.1, 1.65, -2.1],
    lookAt: [-4.5, 1.8, -3.9],
  },
  {
    id: "party-arch",
    title: "Right Interior Gallery",
    subtitle: "Party & Couture Salon",
    detail: "Inside view of our festive & party wear boutique salon.",
    cameraPos: [1.1, 1.65, -2.1],
    lookAt: [4.5, 1.8, -3.9],
  },
  {
    id: "interior-cabinet",
    title: "Inner Salon & Counter",
    subtitle: "Main Couture & Jewellery",
    detail: "Center marble counter, crystal chandelier & arched boutique showcase.",
    cameraPos: [0, 1.68, -1.6],
    lookAt: [0, 1.72, -6.8],
  },
];

/**
 * Crops a normalized sub-rectangle (u0..u1, v0..v1) from an HTMLImageElement
 * into a crisp Three.js CanvasTexture so the real storefront photo splits cleanly
 * into seamless surround wings and sliding glass entrance doors.
 */
function createCroppedPhotoTexture(
  img: HTMLImageElement,
  u0: number,
  v0: number,
  u1: number,
  v1: number
): THREE.CanvasTexture {
  const sx = Math.round(u0 * img.naturalWidth);
  const sy = Math.round(v0 * img.naturalHeight);
  const sw = Math.max(1, Math.round((u1 - u0) * img.naturalWidth));
  const sh = Math.max(1, Math.round((v1 - v0) * img.naturalHeight));

  const canvas = document.createElement("canvas");
  canvas.width = sw;
  canvas.height = sh;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Interactive Three.js 3D Virtual Showroom using the real Shop 123 exterior photo as the entry facade.
 * Waits for the 3D Logo Intro to settle into the header, then slides open the real storefront glass doors
 * and smoothly glides the camera through the doorway into the 3D showroom interior.
 */
export default function VirtualShowroom3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [stageState, setStageState] = useState<"exterior" | "entering" | "interior">("exterior");
  const [activeSpot, setActiveSpot] = useState<HotspotId>("exterior");
  const [showRealPhotos, setShowRealPhotos] = useState(false);

  const controlsRef = useRef<{
    replayEntrance: () => void;
    focusSpot: (spot: HotspotId) => void;
  } | null>(null);

  // Replays the exterior-to-interior glass door entrance walk-in animation
  const handleEnterAgain = useCallback(() => {
    controlsRef.current?.replayEntrance();
  }, []);

  // Moves the 3D camera smoothly to the selected showroom hotspot zone
  const handleSelectSpot = useCallback((id: HotspotId) => {
    setActiveSpot(id);
    controlsRef.current?.focusSpot(id);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 560;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xf6efe6);
      scene.fog = new THREE.Fog(0xf6efe6, 14, 30);

      const camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 50);
      camera.position.set(0, 1.75, 7.6);

      renderer = new THREE.WebGLRenderer({ antialias: !isMobile, powerPreference: "high-performance" });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.8));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      container.appendChild(renderer.domElement);

      const texLoader = new THREE.TextureLoader();

      // Helper to load showroom interior & logo textures onto warmly lit 3D frames
      const createPhotoMaterial = (url: string, fallbackColor = 0xf5ede3, emissiveStrength = 0.62) => {
        const mat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.32,
          metalness: 0.04,
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: emissiveStrength,
        });
        texLoader.load(
          url,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            mat.map = tex;
            mat.emissiveMap = tex;
            mat.needsUpdate = true;
          },
          undefined,
          () => {
            mat.color.setHex(fallbackColor);
            mat.emissive.setHex(0x000000);
          }
        );
        return mat;
      };

      const creamMarble = new THREE.MeshStandardMaterial({ color: 0xf4ede3, roughness: 0.24, metalness: 0.05 });
      const ivoryWall = new THREE.MeshStandardMaterial({ color: 0xfbf7f0, roughness: 0.4 });
      const champagneGold = new THREE.MeshStandardMaterial({ color: 0xc8a45d, metalness: 0.88, roughness: 0.22 });
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.16,
        roughness: 0.05,
        metalness: 0.08,
      });

      // Warm ambient + boutique spotlighting
      scene.add(new THREE.AmbientLight(0xfff7ec, 1.65));

      const exteriorLight = new THREE.DirectionalLight(0xfff5e4, 1.5);
      exteriorLight.position.set(0, 4, 8);
      scene.add(exteriorLight);

      const interiorWarm = new THREE.PointLight(0xffe2b5, 3.2, 18);
      interiorWarm.position.set(0, 3.5, -3.8);
      scene.add(interiorWarm);

      // Floor extending smoothly from exterior mall tiles into the boutique salon
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 26), creamMarble);
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);

      // 1. REAL STOREFRONT EXTERIOR FACADE (Built from /photos/showroom-exterior.jpg!)
      // Doorway normalized UV coordinates matching the central glass doors in showroom-exterior.jpg
      const W = 10.8;
      const H = 5.4;
      const Y_CENTER = 2.38;
      const U_DOOR_L = 0.382;
      const U_DOOR_MID = 0.518;
      const U_DOOR_R = 0.654;
      const V_DOOR_TOP = 0.21;
      const V_DOOR_BOT = 0.94;

      const facadeLeftMat = new THREE.MeshBasicMaterial({ color: 0xf4ede3 });
      const facadeRightMat = new THREE.MeshBasicMaterial({ color: 0xf4ede3 });
      const facadeTopMat = new THREE.MeshBasicMaterial({ color: 0xf4ede3 });
      const doorLeftMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92 });
      const doorRightMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92 });

      // Load real showroom-exterior.jpg and slice seamlessly into facade wings + sliding glass doors
      const exteriorImg = new Image();
      exteriorImg.src = PHOTO_SLOTS.showroomExterior;
      exteriorImg.onload = () => {
        facadeLeftMat.map = createCroppedPhotoTexture(exteriorImg, 0, 0, U_DOOR_L, 1);
        facadeLeftMat.color.setHex(0xffffff);
        facadeLeftMat.needsUpdate = true;

        facadeRightMat.map = createCroppedPhotoTexture(exteriorImg, U_DOOR_R, 0, 1, 1);
        facadeRightMat.color.setHex(0xffffff);
        facadeRightMat.needsUpdate = true;

        facadeTopMat.map = createCroppedPhotoTexture(exteriorImg, U_DOOR_L, 0, U_DOOR_R, V_DOOR_TOP);
        facadeTopMat.color.setHex(0xffffff);
        facadeTopMat.needsUpdate = true;

        doorLeftMat.map = createCroppedPhotoTexture(exteriorImg, U_DOOR_L, V_DOOR_TOP, U_DOOR_MID, V_DOOR_BOT);
        doorLeftMat.needsUpdate = true;

        doorRightMat.map = createCroppedPhotoTexture(exteriorImg, U_DOOR_MID, V_DOOR_TOP, U_DOOR_R, V_DOOR_BOT);
        doorRightMat.needsUpdate = true;
      };

      // Left Storefront Wing
      const leftWingW = U_DOOR_L * W;
      const leftWing = new THREE.Mesh(new THREE.PlaneGeometry(leftWingW, H), facadeLeftMat);
      leftWing.position.set((-0.5 + U_DOOR_L / 2) * W, Y_CENTER, 0.04);
      scene.add(leftWing);

      // Right Storefront Wing
      const rightWingW = (1 - U_DOOR_R) * W;
      const rightWing = new THREE.Mesh(new THREE.PlaneGeometry(rightWingW, H), facadeRightMat);
      rightWing.position.set((0.5 - (1 - U_DOOR_R) / 2) * W, Y_CENTER, 0.04);
      scene.add(rightWing);

      // Top Signboard Bridge over the Glass Entrance
      const topBridgeW = (U_DOOR_R - U_DOOR_L) * W;
      const topBridgeH = V_DOOR_TOP * H;
      const topBridge = new THREE.Mesh(new THREE.PlaneGeometry(topBridgeW, topBridgeH), facadeTopMat);
      topBridge.position.set(
        ((U_DOOR_L + U_DOOR_R) / 2 - 0.5) * W,
        Y_CENTER + H / 2 - topBridgeH / 2,
        0.04
      );
      scene.add(topBridge);

      // Sliding Left & Right Glass Entrance Doors (sliced directly from showroom-exterior.jpg!)
      const doorH = (V_DOOR_BOT - V_DOOR_TOP) * H;
      const doorY = Y_CENTER + H / 2 - (V_DOOR_TOP + (V_DOOR_BOT - V_DOOR_TOP) / 2) * H;

      const doorLeftW = (U_DOOR_MID - U_DOOR_L) * W;
      const doorLeftHomeX = ((U_DOOR_L + U_DOOR_MID) / 2 - 0.5) * W;
      const doorLeftMesh = new THREE.Mesh(new THREE.PlaneGeometry(doorLeftW, doorH), doorLeftMat);
      doorLeftMesh.position.set(doorLeftHomeX, doorY, 0.01);
      scene.add(doorLeftMesh);

      const doorRightW = (U_DOOR_R - U_DOOR_MID) * W;
      const doorRightHomeX = ((U_DOOR_MID + U_DOOR_R) / 2 - 0.5) * W;
      const doorRightMesh = new THREE.Mesh(new THREE.PlaneGeometry(doorRightW, doorH), doorRightMat);
      doorRightMesh.position.set(doorRightHomeX, doorY, 0.01);
      scene.add(doorRightMesh);

      // 2. SHOWROOM INTERIOR SALON (Revealed as the real storefront doors open!)
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(10.8, 4.6, 0.25), ivoryWall);
      backWall.position.set(0, 2.3, -7.4);
      scene.add(backWall);

      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4.6, 7.6), ivoryWall);
      leftWall.position.set(-5.25, 2.3, -3.6);
      scene.add(leftWall);

      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4.6, 7.6), ivoryWall);
      rightWall.position.set(5.25, 2.3, -3.6);
      scene.add(rightWall);

      const innerCeiling = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 7.6), ivoryWall);
      innerCeiling.rotation.x = Math.PI / 2;
      innerCeiling.position.set(0, 4.55, -3.6);
      scene.add(innerCeiling);

      // Helper to frame interior boutique photos along salon walls
      const addFramedPhoto = (
        url: string,
        width: number,
        height: number,
        pos: [number, number, number],
        rotY = 0
      ) => {
        const group = new THREE.Group();
        const frame = new THREE.Mesh(
          new THREE.BoxGeometry(width + 0.1, height + 0.1, 0.05),
          champagneGold
        );
        const photo = new THREE.Mesh(
          new THREE.PlaneGeometry(width, height),
          createPhotoMaterial(url, 0xf3e7da, 0.68)
        );
        photo.position.z = 0.03;
        group.add(frame, photo);
        group.position.set(...pos);
        group.rotation.y = rotY;
        scene.add(group);
      };

      // Interior Chandelier Rings
      [0.85, 0.55, 0.3].forEach((r, idx) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.025, 12, 48), champagneGold);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(0, 4.05 - idx * 0.22, -4.0);
        scene.add(ring);
      });

      // Back Focal Salon Wall: Real Interior Panorama + Arch & Cabinet Views
      addFramedPhoto(PHOTO_SLOTS.showroomInteriorMain, 4.0, 2.8, [0, 2.1, -7.18], 0);
      addFramedPhoto(PHOTO_SLOTS.showroomInteriorArch, 2.4, 2.1, [-3.55, 2.0, -7.18], 0);
      addFramedPhoto(PHOTO_SLOTS.showroomDisplayCabinet, 2.4, 2.1, [3.55, 2.0, -7.18], 0);

      // Left & Right Interior Salon Walls (strictly Shop Interior & Cabinet photos!)
      addFramedPhoto(PHOTO_SLOTS.showroomInteriorArch, 3.0, 2.1, [-5.04, 2.0, -2.5], Math.PI / 2);
      addFramedPhoto(PHOTO_SLOTS.showroomInteriorMain, 2.8, 2.1, [-5.04, 2.0, -5.6], Math.PI / 2);

      addFramedPhoto(PHOTO_SLOTS.showroomDisplayCabinet, 3.0, 2.1, [5.04, 2.0, -2.5], -Math.PI / 2);
      addFramedPhoto(PHOTO_SLOTS.showroomInteriorArch, 2.8, 2.1, [5.04, 2.0, -5.6], -Math.PI / 2);

      // Center Glass Jewellery & Display Counter inside the Salon
      const cabinetBase = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 1.05), creamMarble);
      cabinetBase.position.set(0, 0.425, -4.1);
      scene.add(cabinetBase);

      const cabinetTopPhoto = new THREE.Mesh(
        new THREE.PlaneGeometry(1.95, 0.9),
        createPhotoMaterial(PHOTO_SLOTS.showroomDisplayCabinet, 0xf5e8dc, 0.62)
      );
      cabinetTopPhoto.rotation.x = -Math.PI / 2;
      cabinetTopPhoto.position.set(0, 0.86, -4.1);
      scene.add(cabinetTopPhoto);

      const cabinetFrontLogo = new THREE.Mesh(
        new THREE.PlaneGeometry(0.68, 0.68),
        createPhotoMaterial(PHOTO_SLOTS.logo, 0xffffff, 0.55)
      );
      cabinetFrontLogo.position.set(0, 0.43, -3.56);
      scene.add(cabinetFrontLogo);

      const cabinetGlass = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.45, 1.0), glassMat);
      cabinetGlass.position.set(0, 1.08, -4.1);
      scene.add(cabinetGlass);

      // Animation timing — waits for 3D Logo Intro to finish so the user sees the full Shop 123 Front Entry!
      let entryStarted = false;
      let animTime = 0;
      let mode: "waiting_intro" | "intro_walk" | "free" | "focus" = "waiting_intro";
      const targetCamPos = new THREE.Vector3(0, 1.75, 7.6);
      const targetLook = new THREE.Vector3(0, 1.85, 0);
      const currentLook = new THREE.Vector3(0, 1.85, 0);

      const beginEntrySequence = () => {
        if (entryStarted) return;
        entryStarted = true;
        animTime = 0;
        mode = "intro_walk";
      };

      window.addEventListener(INTRO_DONE_EVENT, beginEntrySequence);
      const fallbackStartTimer = setTimeout(beginEntrySequence, 5000);

      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      let yawOffset = 0;
      let pitchOffset = 0;

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        if (mode === "intro_walk" && animTime > 2.6) mode = "free";
      };
      const onPointerMove = (e: PointerEvent) => {
        if (!isDragging) return;
        yawOffset -= (e.clientX - prevX) * 0.004;
        pitchOffset = Math.max(-0.35, Math.min(0.35, pitchOffset - (e.clientY - prevY) * 0.003));
        prevX = e.clientX;
        prevY = e.clientY;
        mode = "free";
      };
      const onPointerUp = () => {
        isDragging = false;
      };

      renderer.domElement.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);

      controlsRef.current = {
        replayEntrance: () => {
          entryStarted = true;
          animTime = 0;
          yawOffset = 0;
          pitchOffset = 0;
          mode = "intro_walk";
          setStageState("exterior");
          setActiveSpot("exterior");
          camera.position.set(0, 1.75, 7.6);
        },
        focusSpot: (spotId) => {
          const spot = SHOWROOM_HOTSPOTS.find((s) => s.id === spotId);
          if (!spot) return;
          mode = "focus";
          yawOffset = 0;
          pitchOffset = 0;
          targetCamPos.set(...spot.cameraPos);
          targetLook.set(...spot.lookAt);
          setStageState(spotId === "exterior" ? "exterior" : "interior");
        },
      };

      let lastTs = performance.now();
      const renderLoop = (now: number) => {
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        lastTs = now;

        if (mode === "intro_walk") {
          animTime += dt;
        }

        // Slide the real Shop 123 glass doors open smoothly to both sides
        const doorProgress =
          mode === "waiting_intro"
            ? 0
            : mode === "intro_walk"
            ? Math.max(0, Math.min(1, (animTime - 1.1) / 1.5))
            : activeSpot === "exterior"
            ? 0
            : 1;

        const easedDoor = 1 - Math.pow(1 - doorProgress, 3);
        doorLeftMesh.position.x = doorLeftHomeX - easedDoor * 1.48;
        doorRightMesh.position.x = doorRightHomeX + easedDoor * 1.48;

        if (mode === "waiting_intro") {
          targetCamPos.set(0, 1.75, 7.6);
          targetLook.set(0, 1.85, 0);
        } else if (mode === "intro_walk") {
          if (animTime < 1.35) {
            setStageState("exterior");
            targetCamPos.set(0, 1.75, 7.6 - animTime * 0.35);
            targetLook.set(0, 1.82, 0);
          } else if (animTime < 4.9) {
            setStageState("entering");
            const walkT = (animTime - 1.35) / 3.55;
            const smooth = walkT * walkT * (3 - 2 * walkT);
            targetCamPos.set(0, 1.7, 7.12 - smooth * 8.75);
            targetLook.set(0, 1.74, -6.8);
          } else {
            setStageState("interior");
            setActiveSpot("interior-cabinet");
            mode = "free";
          }
        }

        camera.position.lerp(targetCamPos, 0.06);

        if (mode === "free") {
          const lookDir = new THREE.Vector3(
            Math.sin(yawOffset) * 5,
            1.68 + Math.sin(pitchOffset) * 3,
            camera.position.z - Math.cos(yawOffset) * 5
          );
          currentLook.lerp(lookDir, 0.08);
        } else {
          currentLook.lerp(targetLook, 0.08);
        }

        camera.lookAt(currentLook);
        renderer?.render(scene, camera);
        rafId = requestAnimationFrame(renderLoop);
      };

      rafId = requestAnimationFrame(renderLoop);

      const handleResize = () => {
        if (!container || !renderer) return;
        const nw = container.clientWidth || 1200;
        const nh = container.clientHeight || 560;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };
      window.addEventListener("resize", handleResize);

      return () => {
        clearTimeout(fallbackStartTimer);
        window.removeEventListener(INTRO_DONE_EVENT, beginEntrySequence);
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", handleResize);
        renderer?.domElement.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        if (renderer && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
        renderer?.dispose();
      };
    } catch {
      return undefined;
    }
  }, [activeSpot]);

  return (
    <section id="home" className="relative overflow-hidden border-b border-[#C8A45D]/20 marble-surface">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 pt-6 pb-10">
        {/* Three.js Interactive 3D Virtual Showroom Stage */}
        <div className="relative overflow-hidden rounded-3xl border border-[#C8A45D]/35 bg-[#F4ECE2] shadow-[0_24px_65px_rgba(120,90,42,0.14)]">
          <div ref={mountRef} className="h-[320px] sm:h-[480px] lg:h-[580px] w-full cursor-grab active:cursor-grabbing" />

          {/* Top Left Showroom Status Badge */}
          <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A45D]/40 bg-[#FDFBF7]/90 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#5C4938] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#C8A45D]" />
              Interactive 3D Showroom • Shop 123
            </span>
            <span className="rounded-full bg-[#261E1B]/75 px-3 py-1.5 text-[11px] text-[#FDFBF7] backdrop-blur-md">
              {stageState === "exterior"
                ? "Shop 123 Front Entrance"
                : stageState === "entering"
                ? "Opening Glass Door & Entering..."
                : "Inside Showroom — Drag to Look Around"}
            </span>
          </div>

          {/* Top Right View Toggle: 3D vs Real Showroom Photos */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowRealPhotos((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A45D]/45 bg-[#FDFBF7]/95 px-3.5 py-1.5 text-xs font-medium text-[#3F312A] shadow-sm backdrop-blur-md transition hover:bg-white"
            >
              <Camera className="h-3.5 w-3.5 text-[#967438]" />
              {showRealPhotos ? "Back to 3D View" : "Actual Showroom Photos"}
            </button>
          </div>

          {/* Optional Actual Showroom Photos Overlay */}
          {showRealPhotos && (
            <div className="absolute inset-0 z-20 flex flex-col justify-between bg-[#FAF6F0]/95 p-6 backdrop-blur-md overflow-y-auto">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#967438]">Real Flagship Boutique</p>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#261E1B]">
                    Shop 123 — Rupayan Shopping Square, Bashundhara R/A
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRealPhotos(false)}
                  className="rounded-full border border-[#C8A45D]/40 bg-white px-4 py-1.5 text-xs font-medium text-[#261E1B]"
                >
                  Return to 3D Walkthrough
                </button>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <MediaSlot src={PHOTO_SLOTS.showroomExterior} alt="Real Showroom Exterior Facade (Shop 123)" slotLabel="public/photos/showroom-exterior.jpg" aspectClass="aspect-[4/3] rounded-2xl border border-[#C8A45D]/30" />
                <MediaSlot src={PHOTO_SLOTS.showroomInteriorMain} alt="Showroom Interior Main View" slotLabel="public/photos/showroom-interior-1.jpg" aspectClass="aspect-[4/3] rounded-2xl border border-[#C8A45D]/30" />
                <MediaSlot src={PHOTO_SLOTS.showroomInteriorArch} alt="Dome Arch Display & Hangers" slotLabel="public/photos/showroom-interior-2.jpg" aspectClass="aspect-[4/3] rounded-2xl border border-[#C8A45D]/30" />
                <MediaSlot src={PHOTO_SLOTS.showroomDisplayCabinet} alt="Glass Jewellery Cabinet" slotLabel="public/photos/showroom-cabinet.jpg" aspectClass="aspect-[4/3] rounded-2xl border border-[#C8A45D]/30" />
              </div>
            </div>
          )}

          {/* Bottom Interactive Camera Hotspot Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 border-t border-[#C8A45D]/25 bg-[#FDFBF7]/90 px-3 sm:px-6 py-2.5 sm:py-3 backdrop-blur-md">
            <div className="flex w-full sm:w-auto flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-0">
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#7D5E29] mr-1">
                <Compass className="h-3.5 w-3.5" /> Zone:
              </span>
              {SHOWROOM_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleSelectSpot(spot.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                    activeSpot === spot.id
                      ? "bg-[#C8A45D] text-[#241A13] shadow-sm"
                      : "border border-[#C8A45D]/35 bg-white/80 text-[#4F4039] hover:border-[#C8A45D]"
                  }`}
                >
                  {spot.title}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#6E625C] hidden lg:block">
              {SHOWROOM_HOTSPOTS.find((s) => s.id === activeSpot)?.detail}
            </p>
          </div>
        </div>

        {/* Hero Headline & Action Strip directly beneath 3D Showroom */}
        <div className="mt-7 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#967438]">
              RUPAYAN SHOPPING SQUARE, BASHUNDHARA R/A • SHOP 123
            </p>
            <h1 className="mt-1.5 font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#261E1B]">
              Step into the showroom
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#6E625C]">
              Enter directly through our real Shop 123 glass doors into the interactive 3D boutique salon, explore our arched interior displays, and curate your couture look.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleEnterAgain}
              className="inline-flex items-center gap-2 rounded-full border border-[#C8A45D]/50 bg-[#FDFBF7] px-5 py-3 text-sm font-medium text-[#261E1B] shadow-sm transition hover:border-[#C8A45D] hover:bg-white"
            >
              <RotateCcw className="h-4 w-4 text-[#967438]" />
              Enter again
            </button>
            <a
              href="#collections"
              className="champagne-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <Eye className="h-4 w-4" />
              Shop the collections
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
