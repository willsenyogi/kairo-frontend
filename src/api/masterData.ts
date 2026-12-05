type ApiRecord = Record<string, unknown>;

const apiBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

export function isRecord(value: unknown): value is ApiRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function getMasterData(path: string): Promise<unknown[]> {
  if (!apiBaseUrl) {
    throw new Error("API URL is not configured. Set VITE_API_URL to load master data.");
  }

  const response = await fetch(`${apiBaseUrl}${path}`);
  const result: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message = isRecord(result) && typeof result.message === "string" ? result.message : "";
    throw new Error(message || "We couldn't load master data. Please try again.");
  }

  if (!isRecord(result) || !Array.isArray(result.data)) {
    throw new Error("The server returned an invalid master data response.");
  }

  return result.data;
}
