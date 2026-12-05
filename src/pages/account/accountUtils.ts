import type { OrderStatus } from "../../types";

export const orderStatusLabels: Record<OrderStatus, string> = {
  1: "Pending",
  2: "Confirmed",
  3: "Shipped",
  4: "Delivered",
};

export function formatAccountDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}
