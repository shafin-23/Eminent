// Central Image & Video Slot Manifest for Eminent Queen's Attire.
// Uploaded editorial photography is mapped to its matching slots below; remaining slots
// automatically display a luxury framed placeholder until the corresponding file is added.

export const PHOTO_SLOTS = {
  // Brand Logo (used in 3D Intro, Header, Marble Pillars, Footer)
  logo: "/photos/logo.png",

  // Hero & Editorial Banners (mapped to renamed editorial couture shots)
  heroBanner: "/photos/products/EQ-ST-011-1.jpg",
  bridalSpotlightBanner: "/photos/products/EQ-UN-008-1.jpg",
  partyWearBanner: "/photos/products/EQ-ST-010-1.jpg",

  // Physical Showroom Photos (Shop 123, Rupayan Shopping Square, Bashundhara R/A)
  showroomExterior: "/photos/showroom-exterior.jpg",
  showroomInteriorMain: "/photos/showroom-interior-1.jpg",
  showroomInteriorArch: "/photos/showroom-interior-2.jpg",
  showroomDisplayCabinet: "/photos/showroom-cabinet.jpg",

  // Category Covers (all backed by real photography)
  catBridal: "/photos/products/EQ-BR-001-1.jpg",
  catParty: "/photos/products/EQ-PW-005-1.jpg",
  catLawn: "/photos/products/EQ-LN-012-1.jpg",
  catUnstitched: "/photos/products/EQ-PW-004-1.jpg",
  catStitched: "/photos/products/EQ-SB-003-1.jpg",
  catJewellery: "/photos/products/EQ-JW-013-1.jpg",
  catShoes: "/photos/products/EQ-SH-015-1.jpg",
  catClutch: "/photos/products/EQ-BG-016-1.jpg",
  catPanjabi: "/photos/products/EQ-PJ-017-1.jpg",

  // Instagram Gallery (6 square editorial showcase slots)
  instagram: [
    "/photos/products/EQ-BR-001-1.jpg",
    "/photos/products/EQ-BR-002-1.jpg",
    "/photos/products/EQ-SB-003-1.jpg",
    "/photos/products/EQ-PW-004-1.jpg",
    "/photos/products/EQ-PW-005-1.jpg",
    "/photos/products/EQ-UN-008-1.jpg",
  ],
} as const;

export const PHOTOS = PHOTO_SLOTS;
