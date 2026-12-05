import type { AuthMode, SellerProfile, User } from "../types";

type AuthCredentials = {
  email: string;
  password: string;
  name?: string;
};

type ApiRecord = Record<string, unknown>;

const apiBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

function isRecord(value: unknown): value is ApiRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function normalizeShipsFrom(value: unknown): SellerProfile["shipsFrom"] | undefined {
  if (typeof value === "number") return value;
  if (!isRecord(value)) return undefined;

  const id = value.id ?? value.ID;
  const name = value.name ?? value.Name;
  return {
    ...(typeof id === "number" ? { id } : {}),
    ...(typeof name === "string" ? { name } : {}),
  };
}

function normalizeSeller(value: unknown): SellerProfile | null | undefined {
  if (value === null) return null;
  if (!isRecord(value)) return undefined;

  const id = value.id ?? value.ID;
  const shopName = value.shopName ?? value.ShopName;
  const description = value.description ?? value.Description;
  const shipsFrom = value.shipsFrom ?? value.ShipsFrom;
  const masterCity = value.masterCity ?? value.MasterCity;
  const shipsFromCityName =
    value.shipsFromCityName ??
    value.ShipsFromCityName ??
    (isRecord(masterCity) ? (masterCity.name ?? masterCity.Name) : undefined);
  const shipsFromProvinceId = value.shipsFromProvinceId ?? value.ShipsFromProvinceID;
  const shipsFromProvinceName = value.shipsFromProvinceName ?? value.ShipsFromProvinceName;
  const reviewsCount = value.reviewsCount ?? value.ReviewsCount;
  const rating = value.rating ?? value.Rating;
  const salesCount = value.salesCount ?? value.SalesCount;
  const normalizedShipsFrom = normalizeShipsFrom(shipsFrom);

  return {
    ...(typeof id === "number" ? { id } : {}),
    ...(typeof shopName === "string" ? { shopName } : {}),
    ...(typeof description === "string" ? { description } : {}),
    ...(normalizedShipsFrom !== undefined ? { shipsFrom: normalizedShipsFrom } : {}),
    ...(typeof shipsFromCityName === "string" ? { shipsFromCityName } : {}),
    ...(typeof shipsFromProvinceId === "number" ? { shipsFromProvinceId } : {}),
    ...(typeof shipsFromProvinceName === "string" ? { shipsFromProvinceName } : {}),
    ...(typeof reviewsCount === "number" ? { reviewsCount } : {}),
    ...(typeof rating === "number" ? { rating } : {}),
    ...(typeof salesCount === "number" ? { salesCount } : {}),
  };
}

export async function authenticateUser(
  mode: AuthMode,
  credentials: AuthCredentials,
): Promise<User> {
  if (!apiBaseUrl) {
    throw new Error("API URL is not configured. Set VITE_API_URL to sign in.");
  }

  const endpoint =
    mode === "register"
      ? `${apiBaseUrl}/auth/users/new-user/register`
      : `${apiBaseUrl}/auth/users/login/validate-creds`;
  const body =
    mode === "register"
      ? {
          name: credentials.name,
          email: credentials.email,
          password: credentials.password,
        }
      : { email: credentials.email, password: credentials.password };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const result: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message = isRecord(result)
      ? readString(result.message) || readString(result.error)
      : undefined;
    throw new Error(message || "We couldn’t complete that request.");
  }

  if (!isRecord(result)) {
    throw new Error("The server returned an invalid authentication response.");
  }

  const returnedValue = result.user ?? result.data ?? result;
  if (!isRecord(returnedValue)) {
    throw new Error("The server returned an invalid user.");
  }

  const name =
    readString(returnedValue.name) ||
    readString(returnedValue.Name) ||
    credentials.name ||
    credentials.email.split("@")[0];
  const email =
    readString(returnedValue.email) || readString(returnedValue.Email) || credentials.email;
  const id = returnedValue.id ?? returnedValue.ID;
  const avatarUrl = returnedValue.avatarUrl ?? returnedValue.AvatarURL;
  const createdAt = returnedValue.createdAt ?? returnedValue.CreatedAt;
  const role = returnedValue.role ?? returnedValue.Role;
  const seller = normalizeSeller(returnedValue.seller ?? returnedValue.Seller);

  return {
    name,
    email,
    ...(typeof id === "number" ? { id } : {}),
    ...(typeof avatarUrl === "string" ? { avatarUrl } : {}),
    ...(typeof createdAt === "string" ? { createdAt } : {}),
    ...(typeof role === "number" || typeof role === "string" ? { role } : {}),
    ...(seller !== undefined ? { seller } : {}),
  };
}
