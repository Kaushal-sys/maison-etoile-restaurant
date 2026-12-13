export type MenuCategory =
  | "Amuse-Bouche"
  | "Starters"
  | "Main Courses"
  | "Desserts"
  | "Signature Beverages";

export interface DishItem {
  id: string;
  name: string;
  frenchSubtitle: string;
  category: MenuCategory;
  description: string;
  price: string;
  dietary?: string[];
  pairingNote: string;
  image: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Culinary" | "Preparation" | "Artisans" | "Interiors" | "Atmosphere";
  caption: string;
  image: string;
  aspect: "tall" | "wide" | "square";
}

export const RESTAURANT_INFO = {
  brandName: "MAISON ÉTOILE",
  tagline: "An extraordinary experience, thoughtfully crafted.",
  address: {
    street: "18 Place Vendôme, Cour d'Honneur",
    city: "75001 Paris",
    country: "France",
    full: "18 Place Vendôme, 75001 Paris, France",
  },
  phone: "+33 1 42 68 90 12",
  email: "concierge@maison-etoile.fr",
  instagram: "https://instagram.com",
  mapsUrl: "https://maps.google.com/?q=18+Place+Vendome+75001+Paris+France",
  coordinates: { lat: 48.8675, lng: 2.3294 },
  hours: [
    { days: "Wednesday — Friday", time: "18:30 — 23:00" },
    { days: "Saturday — Sunday", time: "12:30 — 15:00  |  18:30 — 23:30" },
    { days: "Monday — Tuesday", time: "Private Salons Only" },
  ],
  tastingPrice: "€295 per guest",
  pairingPrice: "€175 Sommelier Reserve Pairing",
};

export const STORY_BEATS = [
  {
    id: "hero",
    range: [0, 0.15] as [number, number],
    label: "AN EXTRAORDINARY DINING EXPERIENCE",
    headline: "MAISON ÉTOILE",
    subtitle: "Where culinary art meets timeless elegance.",
    supporting: "An extraordinary experience, thoughtfully crafted.",
    align: "center" as const,
  },
  {
    id: "ingredients",
    range: [0.15, 0.4] as [number, number],
    label: "01 — THE ART OF INGREDIENTS",
    headline: "Exceptional ingredients. Endless possibilities.",
    supporting:
      "Every exceptional dish begins with the finest ingredients. We celebrate seasonality, thoughtful sourcing, and the natural beauty of every element.",
    align: "left" as const,
  },
  {
    id: "craft",
    range: [0.4, 0.65] as [number, number],
    label: "02 — THE CULINARY CRAFT",
    headline: "Crafted with passion. Perfected with precision.",
    points: [
      "Seasonal ingredients selected with intention.",
      "Techniques inspired by culinary artistry.",
      "Every plate composed with extraordinary attention to detail.",
    ],
    align: "right" as const,
  },
  {
    id: "presentation",
    range: [0.65, 0.85] as [number, number],
    label: "03 — THE ART OF PRESENTATION",
    headline: "Every detail tells a story.",
    supporting:
      "From the balance of flavours to the final presentation, every creation reflects our commitment to making dining an unforgettable experience.",
    align: "left" as const,
  },
  {
    id: "reassembly",
    range: [0.85, 1.0] as [number, number],
    label: "04 — THE SIGNATURE CREATION",
    headline: "An experience beyond the ordinary.",
    supporting:
      "Discover MAISON ÉTOILE. Where every detail is designed to delight.",
    align: "center" as const,
  },
];

export const MENU_CATEGORIES: {
  name: MenuCategory;
  mood: string;
  subtitle: string;
}[] = [
  {
    name: "Amuse-Bouche",
    mood: "Opening Notes",
    subtitle: "Delicate single-bite preludes awakening the palate",
  },
  {
    name: "Starters",
    mood: "Coastal & Garden",
    subtitle: "First expressions of terroir, sea, and heirloom harvest",
  },
  {
    name: "Main Courses",
    mood: "Signature Creations",
    subtitle: "Precision-crafted compositions celebrating peak seasonality",
  },
  {
    name: "Desserts",
    mood: "Haute Pâtisserie",
    subtitle: "Sculptural sweet finales balanced with botanical warmth",
  },
  {
    name: "Signature Beverages",
    mood: "Cellar & Alchemy",
    subtitle: "Rare vintages, house infusions, and aromatic elixirs",
  },
];

export const MENU_ITEMS: DishItem[] = [
  {
    id: "amuse-1",
    name: "Caviar & Buckwheat Tartlet",
    frenchSubtitle: "Tartelette Sarrasin, Caviar Oscietra",
    category: "Amuse-Bouche",
    description:
      "Crisp roasted buckwheat shell, smoked crème fraîche, Imperial Oscietra caviar, and chive blossom oil.",
    price: "Included in Tasting",
    dietary: ["Signature"],
    pairingNote: "Blanc de Blancs Grand Cru, Brut Nature",
    image: "/images/dish-amuse.jpg",
    featured: true,
  },
  {
    id: "amuse-2",
    name: "Comté Soufflé & Black Truffle",
    frenchSubtitle: "Gougère Soufflée au Comté 36 Mois",
    category: "Amuse-Bouche",
    description:
      "Warm airy choux crowned with 36-month aged Comté mousseline and shaved Périgord black truffle.",
    price: "Included in Tasting",
    dietary: ["V"],
    pairingNote: "Jura Savagnin Sous Voile, 2018",
    image: "/images/dish-amuse.jpg",
  },
  {
    id: "starter-1",
    name: "Brittany Langoustine & Charred Leek",
    frenchSubtitle: "Langoustine Rôtie, Poireau Cendré",
    category: "Starters",
    description:
      "Line-caught Brittany langoustine gently kissed by binchotan embers, saffron beurre blanc, and nasturtium.",
    price: "€68",
    dietary: ["GF", "Signature"],
    pairingNote: "Puligny-Montrachet 1er Cru, 2020",
    image: "/images/dish-starter.jpg",
    featured: true,
  },
  {
    id: "starter-2",
    name: "Heirloom Beetroot & Smoked Eel",
    frenchSubtitle: "Betterave Confite, Anguille Fumée",
    category: "Starters",
    description:
      "Salt-baked heritage beetroot ribbons, glazed Loire eel, horseradish snow, and aged balsamic reduction.",
    price: "€54",
    dietary: ["GF", "DF"],
    pairingNote: "Sancerre Chêne Marchand, 2021",
    image: "/images/dish-starter.jpg",
  },
  {
    id: "main-1",
    name: "Seared Hokkaido Scallops & Truffle",
    frenchSubtitle: "Saint-Jacques Dorées, Truffe Noire",
    category: "Main Courses",
    description:
      "Caramelized diver scallops over silky celeriac mousseline, Champagne beurre blanc, saffron coral tuile, and winter truffle.",
    price: "€115",
    dietary: ["GF", "Signature"],
    pairingNote: "Meursault Les Perrières, 2019",
    image: "/images/dish-main.jpg",
    featured: true,
  },
  {
    id: "main-2",
    name: "Dry-Aged Limousin Duck Breast",
    frenchSubtitle: "Magret de Canard Maturé, Cerise Noire",
    category: "Main Courses",
    description:
      "14-day crown-aged duck roasted over vine clippings, spiced black cherry jus, caramelized salsify, and wild thyme.",
    price: "€124",
    dietary: ["GF", "DF"],
    pairingNote: "Gevrey-Chambertin Vieilles Vignes, 2018",
    image: "/images/dish-main.jpg",
  },
  {
    id: "dessert-1",
    name: "Valrhona Guanaja & Praline Sphere",
    frenchSubtitle: "Sphère Chocolat Grand Cru, Noisette",
    category: "Desserts",
    description:
      "Tempered 70% dark chocolate dome concealing Piedmont hazelnut praline mousse, warm Tonka bean caramel, and gold leaf.",
    price: "€42",
    dietary: ["V", "Signature"],
    pairingNote: "Banyuls Rimage Vintage, 2017",
    image: "/images/dish-dessert.jpg",
    featured: true,
  },
  {
    id: "dessert-2",
    name: "Poached Williams Pear & Cardamom",
    frenchSubtitle: "Poire Pochée au Safran, Cardamome",
    category: "Desserts",
    description:
      "Saffron-infused pear delicate mille-feuille, burnt honey ice cream, and crisp almond lace.",
    price: "€38",
    dietary: ["V"],
    pairingNote: "Sauternes 1er Cru Classé, 2015",
    image: "/images/dish-dessert.jpg",
  },
  {
    id: "bev-1",
    name: "L'Étoile Nocturne",
    frenchSubtitle: "Cognac XO, Smoked Rosemary & Fig",
    category: "Signature Beverages",
    description:
      "Grande Champagne Cognac, black fig reduction, charred rosemary smoke, and Champagne Brut float.",
    price: "€36",
    dietary: ["Signature"],
    pairingNote: "Served tableside under hand-blown cloche",
    image: "/images/beverage-cocktail.jpg",
    featured: true,
  },
  {
    id: "bev-2",
    name: "Jardin d'Hiver (Zero-Proof)",
    frenchSubtitle: "Botanical Verjus & White Tea Elixir",
    category: "Signature Beverages",
    description:
      "Cold-pressed green grape verjus, Silver Needle white tea distillate, Douglas fir needle, and sparkling mineral water.",
    price: "€26",
    dietary: ["V", "GF", "DF"],
    pairingNote: "Crafted non-alcoholic gastronomic pairing",
    image: "/images/beverage-cocktail.jpg",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Saint-Jacques Dorées",
    category: "Culinary",
    caption:
      "Our signature seared Hokkaido scallop composition with black truffle and saffron coral tuile.",
    image: "/images/dish-main.jpg",
    aspect: "tall",
  },
  {
    id: "gal-2",
    title: "The Main Salon",
    category: "Interiors",
    caption:
      "Nero Marquina marble tables beneath sculpted alabaster pendants and fluted walnut paneling.",
    image: "/images/interior-dining.jpg",
    aspect: "wide",
  },
  {
    id: "gal-3",
    title: "Precision at the Pass",
    category: "Artisans",
    caption:
      "Chef Laurent Delacroix placing final micro-botanicals seconds before service.",
    image: "/images/chef-story.jpg",
    aspect: "square",
  },
  {
    id: "gal-4",
    title: "Imperial Oscietra Prelude",
    category: "Culinary",
    caption:
      "Roasted buckwheat tartlet crowned with Oscietra caviar and edible gold leaf.",
    image: "/images/dish-amuse.jpg",
    aspect: "square",
  },
  {
    id: "gal-5",
    title: "The Hearth & Copper Pass",
    category: "Preparation",
    caption:
      "Our open travertine kitchen where French classical discipline meets luminous warmth.",
    image: "/images/interior-kitchen.jpg",
    aspect: "wide",
  },
  {
    id: "gal-6",
    title: "Grand Cru Finale",
    category: "Culinary",
    caption:
      "Hand-tempered Valrhona sphere glazed tableside with warm Tonka caramel.",
    image: "/images/dish-dessert.jpg",
    aspect: "tall",
  },
  {
    id: "gal-7",
    title: "L'Étoile Nocturne",
    category: "Atmosphere",
    caption:
      "Candlelit alchemy from our cellar bar — rare vintages and botanical infusions.",
    image: "/images/beverage-cocktail.jpg",
    aspect: "square",
  },
];
