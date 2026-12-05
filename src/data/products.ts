import slingImage from "../assets/kairo-sling.png";
import {
  aoiListeningRoom,
  hikariObjects,
  kairoStudio,
  mizuTableworks,
  namiAtelier,
  nekoArchive,
} from "./sellers";
import type { Product } from "../types";

export const products: Product[] = [
  {
    id: 1,
    name: "Kumo Utility Sling",
    category: "Lifestyle",
    price: 89_000,
    rating: 4.9,
    reviews: 128,
    badge: "NEW",
    image: slingImage,
    altImage: slingImage,
    description:
      "A compact everyday sling inspired by Tokyo commutes. Water-resistant shell, sculpted back panel, and thoughtful pockets for all your essentials.",
    seller: kairoStudio,
  },
  {
    id: 2,
    name: "Aoi Studio Headphones",
    category: "Tech",
    price: 149_000,
    rating: 4.8,
    reviews: 86,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    altImage:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=85",
    description:
      "Immersive over-ear headphones tuned for warm, detailed sound with all-day comfort and a minimal silhouette.",
    seller: aoiListeningRoom,
  },
  {
    id: 3,
    name: "Shiro Overshirt",
    category: "Apparel",
    price: 118_000,
    rating: 4.7,
    reviews: 64,
    image:
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85",
    altImage:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",
    description:
      "A crisp, relaxed overshirt cut from structured cotton. Designed for effortless layering through every season.",
    seller: namiAtelier,
  },
  {
    id: 4,
    name: "Mizu Glass Set",
    category: "Lifestyle",
    price: 42_000,
    rating: 4.9,
    reviews: 102,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85",
    altImage:
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85",
    description:
      "Hand-finished drinking glasses with soft blue accents, inspired by light moving across still water.",
    seller: mizuTableworks,
  },
  {
    id: 5,
    name: "Neko Vinyl Figure",
    category: "Collectibles",
    price: 56_000,
    rating: 4.8,
    reviews: 215,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?auto=format&fit=crop&w=900&q=85",
    altImage:
      "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=900&q=85",
    description:
      "A limited-run character figure made for desks, shelves, and anywhere that needs a little more personality.",
    seller: nekoArchive,
  },
  {
    id: 6,
    name: "Sora Desk Lamp",
    category: "Tech",
    price: 74_000,
    rating: 4.6,
    reviews: 48,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    altImage:
      "https://images.unsplash.com/photo-1534281304886-4a0dca1b457d?auto=format&fit=crop&w=900&q=85",
    description:
      "A softly diffused desk light with three warmth settings and an elegant, space-saving profile.",
    seller: hikariObjects,
  },
];
