import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Eminent Queen's Attire — Luxury Pakistani Couture & 3D Digital Showroom",
    template: "%s | Eminent Queen's Attire",
  },
  description:
    "Eminent Queen's Attire at Rupayan Shopping Square, Bashundhara R/A, Dhaka. Explore our interactive 3D showroom, Pakistani Bridal, Party Wear, Luxury Unstitched & Stitched, Jewellery, Shoes & Clutch Bags.",
  keywords: [
    "Eminent Queen's Attire",
    "Pakistani Bridal Dhaka",
    "Pakistani Party Wear Bangladesh",
    "Rupayan Shopping Square Bashundhara",
    "Luxury Unstitched Lawn",
    "Pakistani Jewellery Dhaka",
    "RS Group Fashion",
  ],
  openGraph: {
    title: "Eminent Queen's Attire — Luxury Digital Showroom",
    description: "Never Compromise with Quality. Step inside Shop 123, Bashundhara R/A in 3D.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF6F0",
};

/**
 * Root App Router layout loading luxury Google Fonts (Cinzel, Cormorant Garamond, Inter Tight)
 * and applying global metadata & viewport defaults.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/next-env */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter+Tight:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
