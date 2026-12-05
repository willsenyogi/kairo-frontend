import { useEffect, useId, useRef, useState } from "react";
import {
  getCities,
  getDistricts,
  getPostalCodes,
  getProvinces,
  getRegionsByPostalCode,
  getSubdistricts,
  type LocationOption,
  type LocationSelection,
  type PostalCodeOption,
} from "../api/masterLocations";

type LocationPickerProps = {
  depth: "city" | "postal";
  onChange: (selection: LocationSelection) => void;
  required?: boolean;
  value: LocationSelection;
};

const emptySelection: LocationSelection = {
  provinceId: null,
  provinceName: "",
  cityId: null,
  cityName: "",
  districtId: null,
  districtName: "",
  subdistrictId: null,
  subdistrictName: "",
  postalCode: "",
};

function optionValue(value: string) {
  return value ? Number(value) : null;
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Unable to load location data.";
}

export function LocationPicker({ depth, onChange, required = false, value }: LocationPickerProps) {
  const errorId = useId();
  const hydratedPostalCode = useRef("");
  const [provinces, setProvinces] = useState<LocationOption[]>([]);
  const [cities, setCities] = useState<LocationOption[]>([]);
  const [districts, setDistricts] = useState<LocationOption[]>([]);
  const [subdistricts, setSubdistricts] = useState<LocationOption[]>([]);
  const [postalCodes, setPostalCodes] = useState<PostalCodeOption[]>([]);
  const [loading, setLoading] = useState({
    provinces: false,
    cities: false,
    districts: false,
    subdistricts: false,
    postalCodes: false,
  });
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading((current) => ({ ...current, provinces: true }));

    getProvinces()
      .then((options) => {
        if (active) setProvinces(options);
      })
      .catch((error: unknown) => {
        if (active) setLoadError(errorMessage(error));
      })
      .finally(() => {
        if (active) setLoading((current) => ({ ...current, provinces: false }));
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (value.provinceId === null) {
      setCities([]);
      return;
    }

    let active = true;
    setLoading((current) => ({ ...current, cities: true }));
    getCities(value.provinceId)
      .then((options) => {
        if (active) setCities(options);
      })
      .catch((error: unknown) => {
        if (active) setLoadError(errorMessage(error));
      })
      .finally(() => {
        if (active) setLoading((current) => ({ ...current, cities: false }));
      });

    return () => {
      active = false;
    };
  }, [value.provinceId]);

  useEffect(() => {
    if (depth !== "postal" || value.cityId === null) {
      setDistricts([]);
      return;
    }

    let active = true;
    setLoading((current) => ({ ...current, districts: true }));
    getDistricts(value.cityId)
      .then((options) => {
        if (active) setDistricts(options);
      })
      .catch((error: unknown) => {
        if (active) setLoadError(errorMessage(error));
      })
      .finally(() => {
        if (active) setLoading((current) => ({ ...current, districts: false }));
      });

    return () => {
      active = false;
    };
  }, [depth, value.cityId]);

  useEffect(() => {
    if (depth !== "postal" || value.districtId === null) {
      setSubdistricts([]);
      return;
    }

    let active = true;
    setLoading((current) => ({ ...current, subdistricts: true }));
    getSubdistricts(value.districtId)
      .then((options) => {
        if (active) setSubdistricts(options);
      })
      .catch((error: unknown) => {
        if (active) setLoadError(errorMessage(error));
      })
      .finally(() => {
        if (active) setLoading((current) => ({ ...current, subdistricts: false }));
      });

    return () => {
      active = false;
    };
  }, [depth, value.districtId]);

  useEffect(() => {
    if (depth !== "postal" || value.subdistrictId === null) {
      setPostalCodes([]);
      return;
    }

    let active = true;
    setLoading((current) => ({ ...current, postalCodes: true }));
    getPostalCodes(value.subdistrictId)
      .then((options) => {
        if (active) setPostalCodes(options);
      })
      .catch((error: unknown) => {
        if (active) setLoadError(errorMessage(error));
      })
      .finally(() => {
        if (active) setLoading((current) => ({ ...current, postalCodes: false }));
      });

    return () => {
      active = false;
    };
  }, [depth, value.subdistrictId]);

  useEffect(() => {
    if (
      depth !== "postal" ||
      value.provinceId !== null ||
      value.postalCode.length !== 5 ||
      hydratedPostalCode.current === value.postalCode
    ) {
      return;
    }

    let active = true;
    hydratedPostalCode.current = value.postalCode;
    getRegionsByPostalCode(value.postalCode)
      .then((regions) => {
        if (!active || regions.length === 0) return;
        const region = regions.find((item) => item.cityId === value.cityId) ?? regions[0];
        onChange({
          provinceId: region.provinceId,
          provinceName: region.provinceName,
          cityId: region.cityId,
          cityName: region.cityName,
          districtId: region.districtId,
          districtName: region.districtName,
          subdistrictId: region.subdistrictId,
          subdistrictName: region.subdistrictName,
          postalCode: region.postalCode,
        });
      })
      .catch((error: unknown) => {
        if (active) setLoadError(errorMessage(error));
      });

    return () => {
      active = false;
    };
  }, [depth, onChange, value.cityId, value.postalCode, value.provinceId]);

  function selectProvince(rawId: string) {
    const provinceId = optionValue(rawId);
    const province = provinces.find((item) => item.id === provinceId);
    setLoadError("");
    onChange({
      ...emptySelection,
      provinceId,
      provinceName: province?.name ?? "",
    });
  }

  function selectCity(rawId: string) {
    const cityId = optionValue(rawId);
    const city = cities.find((item) => item.id === cityId);
    setLoadError("");
    onChange({
      ...value,
      cityId,
      cityName: city?.name ?? "",
      districtId: null,
      districtName: "",
      subdistrictId: null,
      subdistrictName: "",
      postalCode: "",
    });
  }

  function selectDistrict(rawId: string) {
    const districtId = optionValue(rawId);
    const district = districts.find((item) => item.id === districtId);
    setLoadError("");
    onChange({
      ...value,
      districtId,
      districtName: district?.name ?? "",
      subdistrictId: null,
      subdistrictName: "",
      postalCode: "",
    });
  }

  function selectSubdistrict(rawId: string) {
    const subdistrictId = optionValue(rawId);
    const subdistrict = subdistricts.find((item) => item.id === subdistrictId);
    setLoadError("");
    onChange({
      ...value,
      subdistrictId,
      subdistrictName: subdistrict?.name ?? "",
      postalCode: "",
    });
  }

  function selectPostalCode(rawCode: string) {
    setLoadError("");
    onChange({ ...value, postalCode: rawCode });
  }

  function renderOptions(options: LocationOption[]) {
    return options.map((option) => (
      <option key={option.id} value={option.id}>
        {option.name}
      </option>
    ));
  }

  return (
    <div className={`location-picker ${depth === "city" ? "location-picker-city-only" : ""}`}>
      <label className="location-picker-field">
        Province
        <select
          required={required}
          value={value.provinceId ?? ""}
          onChange={(event) => selectProvince(event.target.value)}
          disabled={loading.provinces}
          aria-describedby={loadError ? errorId : undefined}
        >
          <option value="">{loading.provinces ? "Loading provinces..." : "Select province"}</option>
          {renderOptions(provinces)}
        </select>
      </label>

      <label className="location-picker-field">
        City / regency
        <select
          required={required}
          value={value.cityId ?? ""}
          onChange={(event) => selectCity(event.target.value)}
          disabled={!value.provinceId || loading.cities}
          aria-describedby={loadError ? errorId : undefined}
        >
          <option value="">{loading.cities ? "Loading cities..." : "Select city / regency"}</option>
          {renderOptions(cities)}
        </select>
      </label>

      {depth === "postal" && (
        <>
          <label className="location-picker-field">
            District
            <select
              required={required}
              value={value.districtId ?? ""}
              onChange={(event) => selectDistrict(event.target.value)}
              disabled={!value.cityId || loading.districts}
              aria-describedby={loadError ? errorId : undefined}
            >
              <option value="">
                {loading.districts ? "Loading districts..." : "Select district"}
              </option>
              {renderOptions(districts)}
            </select>
          </label>

          <label className="location-picker-field">
            Subdistrict
            <select
              required={required}
              value={value.subdistrictId ?? ""}
              onChange={(event) => selectSubdistrict(event.target.value)}
              disabled={!value.districtId || loading.subdistricts}
              aria-describedby={loadError ? errorId : undefined}
            >
              <option value="">
                {loading.subdistricts ? "Loading subdistricts..." : "Select subdistrict"}
              </option>
              {renderOptions(subdistricts)}
            </select>
          </label>

          <label className="location-picker-field">
            Postal code
            <select
              required={required}
              value={value.postalCode}
              onChange={(event) => selectPostalCode(event.target.value)}
              disabled={!value.subdistrictId || loading.postalCodes}
              aria-describedby={loadError ? errorId : undefined}
            >
              <option value="">
                {loading.postalCodes ? "Loading postal codes..." : "Select postal code"}
              </option>
              {postalCodes.map((option) => (
                <option key={option.id} value={option.postalCode}>
                  {option.postalCode}
                </option>
              ))}
            </select>
          </label>
        </>
      )}
      {loadError && (
        <p className="location-picker-error" id={errorId} role="alert">
          {loadError}
        </p>
      )}
    </div>
  );
}
