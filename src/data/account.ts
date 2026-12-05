import { products } from "./products";
import type { AccountAddress, AccountOrder, ProductReview } from "../types";

export const sampleAddress: AccountAddress = {
  id: 1,
  userId: 1,
  label: "Home",
  street: "Jl. Senopati No. 24",
  cityId: 1,
  cityName: "South Jakarta",
  zipCode: "12190",
};

const deliveredAddress: AccountAddress = {
  ...sampleAddress,
  street: "Jl. Kemang Raya No. 18",
  cityName: "South Jakarta",
  zipCode: "12730",
};

export const sampleOrders: AccountOrder[] = [
  {
    id: 8101,
    userId: 1,
    sellerId: 1,
    status: 4,
    subTotal: 131_000,
    shippingCost: 15_000,
    tax: 14_410,
    total: 160_410,
    shippingAddressId: deliveredAddress.id,
    shippingAddress: deliveredAddress,
    transactionId: "KR-2026-11801",
    createdAt: "2026-11-18T10:10:00+07:00",
    orderDetails: [
      {
        id: 1,
        product: products[0],
        unitPrice: 89_000,
        quantity: 1,
        totalPrice: 89_000,
      },
      {
        id: 2,
        product: products[3],
        unitPrice: 42_000,
        quantity: 1,
        totalPrice: 42_000,
      },
    ],
    payment: {
      amount: 160_410,
      method: { id: 1, name: "Bank transfer" },
      status: "Paid",
      transactionId: "KR-2026-11801",
      paymentDate: "2026-11-18T10:12:00+07:00",
    },
  },
  {
    id: 8102,
    userId: 1,
    sellerId: 1,
    status: 3,
    subTotal: 205_000,
    shippingCost: 0,
    tax: 22_550,
    total: 227_550,
    shippingAddressId: sampleAddress.id,
    shippingAddress: sampleAddress,
    transactionId: "KR-2026-12002",
    createdAt: "2026-12-01T14:35:00+07:00",
    orderDetails: [
      {
        id: 3,
        product: products[1],
        unitPrice: 149_000,
        quantity: 1,
        totalPrice: 149_000,
      },
      {
        id: 4,
        product: products[4],
        unitPrice: 56_000,
        quantity: 1,
        totalPrice: 56_000,
      },
    ],
    payment: {
      amount: 227_550,
      method: { id: 2, name: "Credit card" },
      status: "Paid",
      transactionId: "KR-2026-12002",
      paymentDate: "2026-12-01T14:36:00+07:00",
    },
  },
];

export const sampleProductReviews: ProductReview[] = [
  {
    id: 1,
    productId: products[0].id,
    userId: 21,
    userName: "Mina K.",
    rating: 5,
    comment:
      "Beautifully made and even better in person. It has become part of my everyday routine.",
    createdAt: "2026-11-26T09:30:00+07:00",
  },
  {
    id: 2,
    productId: products[0].id,
    userId: 22,
    userName: "Aria W.",
    rating: 4,
    comment: "Thoughtful pockets and a comfortable fit. The small details make it feel special.",
    createdAt: "2026-11-22T11:15:00+07:00",
  },
  {
    id: 3,
    productId: products[1].id,
    userId: 23,
    userName: "Dimas R.",
    rating: 5,
    comment: "Comfortable for long listening sessions, with a warm and balanced sound.",
    createdAt: "2026-11-20T15:40:00+07:00",
  },
  {
    id: 4,
    productId: products[3].id,
    userId: 24,
    userName: "Sari P.",
    rating: 5,
    comment: "Lovely glassware. The blue detail catches the light beautifully.",
    createdAt: "2026-11-17T13:05:00+07:00",
  },
];
