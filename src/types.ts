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
};

export type CartItem = { product: Product; qty: number };
export type User = { name: string; email: string };
export type AuthMode = "login" | "register";
