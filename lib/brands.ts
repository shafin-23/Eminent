// Multi-Brand Architecture ready for RS Group Expansion
// Supports Eminent Queen's Attire today and independent domains, branding,
// catalogues, customer datasets, orders, admin roles, and analytics for future RS Group brands.

export type BrandId = "eq-attire" | "eq-jewelry";

export interface BrandConfig {
  id: BrandId;
  name: string;
  tagline: string;
  domain: string;
  parentGroup: string;
  logoPath: string;
  theme: {
    cream: string;
    ivory: string;
    powderPink: string;
    champagneGold: string;
    ink: string;
  };
  contact: {
    address: string;
    googleMapsUrl: string;
    whatsappNumbers: string[];
    email: string;
    instagramHandle: string;
    facebookUrl: string;
  };
  adminRoles: ("super_admin" | "brand_manager" | "order_operator")[];
}

export const RS_GROUP_BRANDS: Record<BrandId, BrandConfig> = {
  "eq-attire": {
    id: "eq-attire",
    name: "Eminent Queen's Attire",
    tagline: "never Compromise with Quality",
    domain: "eminentqueensattire.com",
    parentGroup: "RS Group",
    logoPath: "/photos/logo.png",
    theme: {
      cream: "#FAF6F0",
      ivory: "#FDFBF7",
      powderPink: "#F5D7DC",
      champagneGold: "#C8A45D",
      ink: "#261E1B",
    },
    contact: {
      address:
        "Shop 123, Ground Floor, Rupayan Shopping Square (Opposite of Aga Khan School), Block G, Bashundhara R/A, Dhaka-1229, Bangladesh",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Rupayan+Shopping+Square+Block+G+Bashundhara+RA+Dhaka+1229",
      whatsappNumbers: ["01993-986125", "01760-080495"],
      email: "concierge@eminentqueensattire.com",
      instagramHandle: "@eminentqueensattire",
      facebookUrl: "https://facebook.com",
    },
    adminRoles: ["super_admin", "brand_manager", "order_operator"],
  },
  "eq-jewelry": {
    id: "eq-jewelry",
    name: "Eminent Queen's Jewelry",
    tagline: "Royal Craftsmanship & Heritage",
    domain: "eminentqueensjewelry.com",
    parentGroup: "RS Group",
    logoPath: "/photos/logo-jewelry.png",
    theme: {
      cream: "#FAF6F0",
      ivory: "#FDFBF7",
      powderPink: "#F5D7DC",
      champagneGold: "#C8A45D",
      ink: "#261E1B",
    },
    contact: {
      address:
        "Shop 123, Ground Floor, Rupayan Shopping Square, Block G, Bashundhara R/A, Dhaka-1229, Bangladesh",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Rupayan+Shopping+Square+Block+G+Bashundhara+RA+Dhaka+1229",
      whatsappNumbers: ["01993-986125"],
      email: "jewelry@eminentqueensattire.com",
      instagramHandle: "@eminentqueensjewelry",
      facebookUrl: "https://facebook.com",
    },
    adminRoles: ["super_admin", "brand_manager"],
  },
};

export const ACTIVE_BRAND: BrandConfig = RS_GROUP_BRANDS["eq-attire"];
