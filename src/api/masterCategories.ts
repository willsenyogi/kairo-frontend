import { getMasterData, isRecord } from "./masterData";

export type MasterCategory = {
  id: number;
  name: string;
};

export async function getMasterCategories(): Promise<MasterCategory[]> {
  const data = await getMasterData("/master/categories");
  return data
    .map((item) => {
      if (!isRecord(item)) {
        throw new Error("The server returned invalid product categories.");
      }

      const id = item.id ?? item.ID;
      const name = item.name ?? item.Name;
      if (typeof id !== "number" || typeof name !== "string" || !name.trim()) {
        throw new Error("The server returned invalid product categories.");
      }

      return { id, name: name.trim() };
    })
    .sort((left, right) => left.name.localeCompare(right.name));
}
