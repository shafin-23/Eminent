"use client";
import { useState } from "react";
import { PHOTO_SLOTS } from "@/lib/photos";

interface BrandMarkProps {
  className?: string;
  size?: number;
}

/**
 * Renders the user's Original Brand Logo from /public/photos/logo.png without distorting
 * aspect ratio or colours. Falls back cleanly to the ornate script 'E' emblem seen in the
 * reference prototype until the logo file is placed in /public/photos/logo.png.
 */
export default function BrandMark({ className = "", size = 44 }: BrandMarkProps) {
  const [imgMissing, setImgMissing] = useState(false);

  if (!imgMissing) {
    return (
      <img
        src={PHOTO_SLOTS.logo}
        alt="Eminent Queen's Attire Original Logo"
        onError={() => setImgMissing(true)}
        style={{ height: size, width: "auto", objectFit: "contain" }}
        className={`select-none ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 120 140"
      style={{ height: size, width: "auto" }}
      className={`select-none ${className}`}
      aria-label="Eminent Queen's Attire Emblem"
    >
      <defs>
        <linearGradient id="eqGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4DFB0" />
          <stop offset="45%" stopColor="#C8A45D" />
          <stop offset="100%" stopColor="#936E31" />
        </linearGradient>
        <linearGradient id="eqPink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5B8C8" />
          <stop offset="55%" stopColor="#D75A80" />
          <stop offset="100%" stopColor="#A62B54" />
        </linearGradient>
      </defs>
      {/* Ornate ribbon script E matching reference prototype */}
      <path
        d="M84 26c-14-12-40-8-46 10-5 15 10 26 26 24-22 6-38 24-34 45 4 22 30 30 52 17 10-6 16-16 17-24-4 11-16 17-29 14-16-4-25-20-19-34 5-12 21-18 35-14 8 2 14-4 12-10-2-7-14-8-26-4"
        fill="none"
        stroke="url(#eqGold)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M82 28c-12-10-36-7-41 9-4 13 9 23 23 21-20 6-34 22-30 41 4 19 27 26 47 15"
        fill="none"
        stroke="url(#eqPink)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Hanging pearl/jewel drops */}
      <g stroke="url(#eqGold)" strokeWidth="1.2">
        <line x1="40" y1="34" x2="40" y2="54" />
        <line x1="48" y1="31" x2="48" y2="60" />
        <line x1="56" y1="33" x2="56" y2="52" />
      </g>
      <circle cx="40" cy="56" r="2.6" fill="#D47495" />
      <circle cx="48" cy="63" r="3" fill="#C8A45D" />
      <circle cx="56" cy="54" r="2.4" fill="#D47495" />
      {/* Floral bouquet accent */}
      <circle cx="38" cy="108" r="7" fill="#E8A9BB" stroke="url(#eqGold)" strokeWidth="1.2" />
      <circle cx="49" cy="114" r="5.5" fill="#B64B73" stroke="url(#eqGold)" strokeWidth="1" />
      <circle cx="33" cy="116" r="4.5" fill="#FAF0E6" stroke="url(#eqGold)" strokeWidth="1" />
      <circle cx="38" cy="108" r="2.2" fill="#DFC28C" />
    </svg>
  );
}
