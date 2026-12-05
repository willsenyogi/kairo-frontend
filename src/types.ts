export type ShopProfile = {
  id: number;
  shopName: string;
  description: string;
  shipsFrom: string;
  rating: number;
  reviewsCount: number;
};

export type OrderStatus = 1 | 2 | 3 | 4;

export type AccountAddress = {
  id: number;
  userId: number;
  label: string;
  street: string;
  cityId: number;
  cityName: string;
  zipCode: string;
  provinceId?: number;
  provinceName?: string;
  districtId?: number;
  districtName?: string;
  subdistrictId?: number;
  subdistrictName?: string;
};

export type AccountAddressInput = Omit<AccountAddress, "id" | "userId"> & {
  id?: number;
};

export type OrderItem = {
  id: number;
  product: Product;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
};

export type OrderPayment = {
  amount: number;
  method: { id: number; name: string };
  status: string;
  transactionId: string;
  paymentDate: string;
};

export type AccountOrder = {
  id: number;
  userId: number;
  sellerId: number;
  status: OrderStatus;
  subTotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  shippingAddressId: number;
  shippingAddress: AccountAddress;
  transactionId: string;
  createdAt: string;
  orderDetails: OrderItem[];
  payment: OrderPayment;
};

export type ProductReview = {
  id: number;
  productId: number;
  userId: number;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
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
  shopName?: string;
  description?: string;
  shipsFrom?: number | { id?: number; name?: string };
  shipsFromCityName?: string;
  shipsFromProvinceId?: number;
  shipsFromProvinceName?: string;
  reviewsCount?: number;
  rating?: number;
  salesCount?: number;
};

export type SellerOrigin = {
  provinceId: number;
  provinceName: string;
  cityId: number;
  cityName: string;
};
export type User = {
  id?: number;
  name: string;
  email: string;
  avatarUrl?: string;
  createdAt?: string;
  role?: number | string;
  seller?: SellerProfile | null;
};
export type AuthMode = "login" | "register";
