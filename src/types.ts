export type ShopProfile = {
  id: number;
  name: string;
  description: string;
  shipsFrom: string;
  rating: number;
  reviewsCount: number;
};

export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  altImage: string;
  description: string;
  seller: ShopProfile;
};

export type CartItem = { product: Product; qty: number };
export type SellerProfile = {
  id?: number;
  description?: string;
  shipsFrom?: number | { id?: number; name?: string };
  reviewsCount?: number;
  rating?: number;
  salesCount?: number;
};
export type User = {
  name: string;
  email: string;
  role?: number | string;
  seller?: SellerProfile | null;
};
export type AuthMode = "login" | "register";
