import { getMasterData, isRecord } from "./masterData";

export type LocationOption = {
  id: number;
  code: string;
  name: string;
};

export type PostalCodeOption = {
  id: number;
  postalCode: string;
};

export type PostalCodeRegion = {
  postalCode: string;
  provinceId: number;
  provinceName: string;
  cityId: number;
  cityName: string;
  districtId: number;
  districtName: string;
  subdistrictId: number;
  subdistrictName: string;
};

export type LocationSelection = {
  provinceId: number | null;
  provinceName: string;
  cityId: number | null;
  cityName: string;
  districtId: number | null;
  districtName: string;
  subdistrictId: number | null;
  subdistrictName: string;
  postalCode: string;
};

function parseLocationOptions(data: unknown[]): LocationOption[] {
  return data.map((item) => {
    if (
      !isRecord(item) ||
      typeof item.id !== "number" ||
      typeof item.code !== "string" ||
      typeof item.name !== "string"
    ) {
      throw new Error("The server returned invalid location options.");
    }

    return { id: item.id, code: item.code, name: item.name };
  });
}

export async function getProvinces(): Promise<LocationOption[]> {
  return parseLocationOptions(await getMasterData("/master/provinces"));
}

export async function getCities(provinceId: number): Promise<LocationOption[]> {
  return parseLocationOptions(await getMasterData(`/master/provinces/${provinceId}/cities`));
}

export async function getDistricts(cityId: number): Promise<LocationOption[]> {
  return parseLocationOptions(await getMasterData(`/master/cities/${cityId}/districts`));
}

export async function getSubdistricts(districtId: number): Promise<LocationOption[]> {
  return parseLocationOptions(await getMasterData(`/master/districts/${districtId}/subdistricts`));
}

export async function getPostalCodes(subdistrictId: number): Promise<PostalCodeOption[]> {
  const data = await getMasterData(`/master/subdistricts/${subdistrictId}/postal-codes`);
  return data.map((item) => {
    if (!isRecord(item) || typeof item.id !== "number" || typeof item.postal_code !== "string") {
      throw new Error("The server returned invalid postal code options.");
    }

    return { id: item.id, postalCode: item.postal_code };
  });
}

export async function getRegionsByPostalCode(code: string): Promise<PostalCodeRegion[]> {
  const data = await getMasterData(`/master/postal-codes/${encodeURIComponent(code)}`);
  return data.map((item) => {
    if (
      !isRecord(item) ||
      typeof item.postal_code !== "string" ||
      typeof item.province_id !== "number" ||
      typeof item.province_name !== "string" ||
      typeof item.city_id !== "number" ||
      typeof item.city_name !== "string" ||
      typeof item.district_id !== "number" ||
      typeof item.district_name !== "string" ||
      typeof item.subdistrict_id !== "number" ||
      typeof item.subdistrict_name !== "string"
    ) {
      throw new Error("The server returned invalid postal code regions.");
    }

    return {
      postalCode: item.postal_code,
      provinceId: item.province_id,
      provinceName: item.province_name,
      cityId: item.city_id,
      cityName: item.city_name,
      districtId: item.district_id,
      districtName: item.district_name,
      subdistrictId: item.subdistrict_id,
      subdistrictName: item.subdistrict_name,
    };
  });
}
