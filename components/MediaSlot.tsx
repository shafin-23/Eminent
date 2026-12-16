"use client";
import { useEffect, useState } from "react";
import { Sparkles, Video } from "lucide-react";

interface MediaSlotProps {
  src?: string;
  alt: string;
  slotLabel?: string;
  aspectClass?: string;
  className?: string;
  swatchHex?: string;
  accentHex?: string;
  isDark?: boolean;
  isVideo?: boolean;
}

/**
 * Displays real user photography/video from /public/photos/... (or uploaded data URLs).
 * When the image file has not yet been dropped into /public/photos/, renders a luxury
 * Cream & Champagne editorial frame showing the exact file path slot so layout never breaks.
 */
export default function MediaSlot({
  src,
  alt,
  slotLabel,
  aspectClass = "aspect-[3/4]",
  className = "",
  swatchHex = "#F3ECE2",
  accentHex = "#C8A45D",
  isDark = false,
  isVideo = false,
}: MediaSlotProps) {
  const [failed, setFailed] = useState(false);

  // Reset image error state whenever src changes (e.g. Front View <-> Back/Detail toggle)
  useEffect(() => {
    setFailed(false);
  }, [src]);

  const shouldRenderMedia = Boolean(src) && !failed;
  const videoMode = isVideo || (src ? /\.(mp4|webm|mov)$/i.test(src) : false);

  return (
    <div
      className={`relative overflow-hidden ${aspectClass} ${className}`}
      style={{
        background: isDark
          ? `radial-gradient(circle at 50% 30%, rgba(200,164,93,0.18), #161013 75%)`
          : `radial-gradient(circle at 30% 25%, ${swatchHex}, #FAF6F0 85%)`,
      }}
    >
      {shouldRenderMedia ? (
        videoMode ? (
          <video
            src={src}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <img
            key={src}
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-between p-4 text-center select-none">
          <div className="flex w-full items-center justify-between text-[10px] tracking-[0.2em] uppercase opacity-70">
            <span style={{ color: isDark ? "#DFC28C" : "#967438" }}>EQ Atelier</span>
            {videoMode ? (
              <Video className="h-3.5 w-3.5" style={{ color: accentHex }} />
            ) : (
              <Sparkles className="h-3.5 w-3.5" style={{ color: accentHex }} />
            )}
          </div>

          {/* Minimal couture arch illustration placeholder */}
          <div className="relative flex flex-col items-center justify-center my-auto">
            <svg
              viewBox="0 0 120 140"
              className="h-24 w-24 opacity-85"
              aria-hidden="true"
            >
              <path
                d="M22 128V58C22 30 39 14 60 14C81 14 98 30 98 58V128"
                fill="none"
                stroke={accentHex}
                strokeWidth="1.5"
              />
              <path
                d="M32 128V60C32 39 44 26 60 26C76 26 88 39 88 60V128"
                fill="none"
                stroke={accentHex}
                strokeWidth="0.9"
                strokeDasharray="3 3"
              />
              {/* Silhouette gown motif */}
              <path
                d="M52 46h16l4 18 14 54H34l14-54 4-18z"
                fill={swatchHex}
                stroke={accentHex}
                strokeWidth="1.2"
              />
              <circle cx="60" cy="37" r="4" fill="none" stroke={accentHex} strokeWidth="1.2" />
            </svg>
            <p
              className="mt-2 font-serif-luxury text-sm italic max-w-[180px] leading-tight"
              style={{ color: isDark ? "#F4EAE0" : "#4E413B" }}
            >
              {alt}
            </p>
          </div>

          <div
            className="w-full rounded-full border px-2.5 py-1 text-[10px] font-medium tracking-wider truncate"
            style={{
              borderColor: isDark ? "rgba(223,194,140,0.3)" : "rgba(200,164,93,0.35)",
              backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.68)",
              color: isDark ? "#DFC28C" : "#7D5E29",
            }}
            title={`Image slot: public${src || ""}`}
          >
            {slotLabel || (src ? `Slot: public${src}` : "Photo Slot Ready")}
          </div>
        </div>
      )}
    </div>
  );
}
