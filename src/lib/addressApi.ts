/* ================================
   VIETNAM ADDRESS API SERVICE
   Using: provinces.open-api.vn
   ================================ */

export interface Province {
    code: number;
    name: string;
    division_type: string;
    codename: string;
    phone_code: number;
}

export interface District {
    code: number;
    name: string;
    division_type: string;
    codename: string;
    province_code: number;
}

export interface Ward {
    code: number;
    name: string;
    division_type: string;
    codename: string;
    district_code: number;
}

const API_BASE = "https://provinces.open-api.vn/api";

// Cache to avoid repeated API calls
const cache: {
    provinces: Province[] | null;
    districts: Map<number, District[]>;
    wards: Map<number, Ward[]>;
} = {
    provinces: null,
    districts: new Map(),
    wards: new Map(),
};

/**
 * Fetch all provinces/cities
 */
export async function getProvinces(): Promise<Province[]> {
    if (cache.provinces) {
        return cache.provinces;
    }

    try {
        const response = await fetch(`${API_BASE}/p/`);
        if (!response.ok) throw new Error("Failed to fetch provinces");

        const data: Province[] = await response.json();
        cache.provinces = data;
        return data;
    } catch (error) {
        console.error("Error fetching provinces:", error);
        return [];
    }
}

/**
 * Fetch districts of a province
 */
export async function getDistricts(provinceCode: number): Promise<District[]> {
    if (cache.districts.has(provinceCode)) {
        return cache.districts.get(provinceCode)!;
    }

    try {
        const response = await fetch(`${API_BASE}/p/${provinceCode}?depth=2`);
        if (!response.ok) throw new Error("Failed to fetch districts");

        const data = await response.json();
        const districts: District[] = data.districts || [];
        cache.districts.set(provinceCode, districts);
        return districts;
    } catch (error) {
        console.error("Error fetching districts:", error);
        return [];
    }
}

/**
 * Fetch wards of a district
 */
export async function getWards(districtCode: number): Promise<Ward[]> {
    if (cache.wards.has(districtCode)) {
        return cache.wards.get(districtCode)!;
    }

    try {
        const response = await fetch(`${API_BASE}/d/${districtCode}?depth=2`);
        if (!response.ok) throw new Error("Failed to fetch wards");

        const data = await response.json();
        const wards: Ward[] = data.wards || [];
        cache.wards.set(districtCode, wards);
        return wards;
    } catch (error) {
        console.error("Error fetching wards:", error);
        return [];
    }
}
