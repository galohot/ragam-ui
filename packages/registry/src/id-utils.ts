export const PROVINCE_CODES: Record<string, string> = {
  "11": "Aceh",
  "12": "Sumatera Utara",
  "13": "Sumatera Barat",
  "14": "Riau",
  "15": "Jambi",
  "16": "Sumatera Selatan",
  "17": "Bengkulu",
  "18": "Lampung",
  "19": "Kepulauan Bangka Belitung",
  "21": "Kepulauan Riau",
  "31": "DKI Jakarta",
  "32": "Jawa Barat",
  "33": "Jawa Tengah",
  "34": "DI Yogyakarta",
  "35": "Jawa Timur",
  "36": "Banten",
  "51": "Bali",
  "52": "Nusa Tenggara Barat",
  "53": "Nusa Tenggara Timur",
  "61": "Kalimantan Barat",
  "62": "Kalimantan Tengah",
  "63": "Kalimantan Selatan",
  "64": "Kalimantan Timur",
  "65": "Kalimantan Utara",
  "71": "Sulawesi Utara",
  "72": "Sulawesi Tengah",
  "73": "Sulawesi Selatan",
  "74": "Sulawesi Tenggara",
  "75": "Gorontalo",
  "76": "Sulawesi Barat",
  "81": "Maluku",
  "82": "Maluku Utara",
  "91": "Papua",
  "92": "Papua Barat",
  "93": "Papua Selatan",
  "94": "Papua Tengah",
  "95": "Papua Pegunungan",
  "96": "Papua Barat Daya",
};

export interface ParsedNik {
  raw: string;
  formatted: string;
  valid: boolean;
  error?: string;
  provinceCode?: string;
  provinceName?: string;
  regencyCode?: string;
  districtCode?: string;
  birthDate?: string;
  gender?: "Laki-laki" | "Perempuan";
  sequence?: string;
}

export function formatNik(input: string): string {
  const digits = input.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

export function parseNik(input: string): ParsedNik {
  const digits = input.replace(/\D/g, "");
  const formatted = formatNik(digits);

  if (digits.length === 0) {
    return { raw: digits, formatted, valid: false };
  }
  if (digits.length !== 16) {
    return {
      raw: digits,
      formatted,
      valid: false,
      error: `NIK harus tepat 16 digit (${digits.length}/16).`,
    };
  }

  const provinceCode = digits.slice(0, 2);
  const provinceName = PROVINCE_CODES[provinceCode];
  if (!provinceName) {
    return {
      raw: digits,
      formatted,
      valid: false,
      provinceCode,
      error: `Kode provinsi "${provinceCode}" tidak terdaftar di Kemendagri.`,
    };
  }

  const regencyCode = digits.slice(0, 4);
  const districtCode = digits.slice(0, 6);
  let day = parseInt(digits.slice(6, 8), 10);
  const month = parseInt(digits.slice(8, 10), 10);
  const year2 = parseInt(digits.slice(10, 12), 10);
  const sequence = digits.slice(12, 16);

  let gender: "Laki-laki" | "Perempuan" = "Laki-laki";
  if (day > 40) {
    gender = "Perempuan";
    day -= 40;
  }

  if (day < 1 || day > 31 || month < 1 || month > 12) {
    return {
      raw: digits,
      formatted,
      valid: false,
      provinceCode,
      provinceName,
      error: "Tanggal lahir pada digit ke-7 sampai ke-12 tidak valid.",
    };
  }

  const currentYear2 = new Date().getFullYear() % 100;
  const fullYear = year2 <= currentYear2 ? 2000 + year2 : 1900 + year2;
  const birthDate = `${String(day).padStart(2, "0")}-${String(month).padStart(2, "0")}-${fullYear}`;

  return {
    raw: digits,
    formatted,
    valid: true,
    provinceCode,
    provinceName,
    regencyCode,
    districtCode,
    birthDate,
    gender,
    sequence,
  };
}

export interface ParsedNpwp {
  raw: string;
  formatted: string;
  kind: "15-digit" | "16-digit-nik" | "incomplete";
  valid: boolean;
}

export function parseNpwp(input: string): ParsedNpwp {
  const digits = input.replace(/\D/g, "").slice(0, 16);
  if (digits.length === 16) {
    return {
      raw: digits,
      formatted: digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim(),
      kind: "16-digit-nik",
      valid: true,
    };
  }
  const p1 = digits.slice(0, 2);
  const p2 = digits.slice(2, 5);
  const p3 = digits.slice(5, 8);
  const p4 = digits.slice(8, 9);
  const p5 = digits.slice(9, 12);
  const p6 = digits.slice(12, 15);
  let formatted = p1;
  if (p2) formatted += `.${p2}`;
  if (p3) formatted += `.${p3}`;
  if (p4) formatted += `.${p4}`;
  if (p5) formatted += `-${p5}`;
  if (p6) formatted += `.${p6}`;

  return {
    raw: digits,
    formatted,
    kind: digits.length === 15 ? "15-digit" : "incomplete",
    valid: digits.length === 15,
  };
}

export function formatRupiah(amount: number, withPrefix = true): string {
  const safe = Number.isFinite(amount) ? Math.trunc(amount) : 0;
  const sign = safe < 0 ? "-" : "";
  const formatted = Math.abs(safe)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}${withPrefix ? "Rp " : ""}${formatted}`;
}

export function parseRupiah(input: string): number {
  const clean = input.replace(/[^\d-]/g, "");
  if (!clean || clean === "-") return 0;
  const num = parseInt(clean, 10);
  return Number.isNaN(num) ? 0 : num;
}

const SATUAN = [
  "",
  "satu",
  "dua",
  "tiga",
  "empat",
  "lima",
  "enam",
  "tujuh",
  "delapan",
  "sembilan",
  "sepuluh",
  "sebelas",
];

function terbilangCore(n: number): string {
  if (n < 12) return SATUAN[n] ?? "";
  if (n < 20) return `${terbilangCore(n - 10)} belas`;
  if (n < 100) {
    const rest = n % 10;
    return `${terbilangCore(Math.floor(n / 10))} puluh${rest ? ` ${terbilangCore(rest)}` : ""}`;
  }
  if (n < 200) {
    const rest = n - 100;
    return `seratus${rest ? ` ${terbilangCore(rest)}` : ""}`;
  }
  if (n < 1000) {
    const rest = n % 100;
    return `${terbilangCore(Math.floor(n / 100))} ratus${rest ? ` ${terbilangCore(rest)}` : ""}`;
  }
  if (n < 2000) {
    const rest = n - 1000;
    return `seribu${rest ? ` ${terbilangCore(rest)}` : ""}`;
  }
  if (n < 1_000_000) {
    const rest = n % 1000;
    return `${terbilangCore(Math.floor(n / 1000))} ribu${rest ? ` ${terbilangCore(rest)}` : ""}`;
  }
  if (n < 1_000_000_000) {
    const rest = n % 1_000_000;
    return `${terbilangCore(Math.floor(n / 1_000_000))} juta${rest ? ` ${terbilangCore(rest)}` : ""}`;
  }
  if (n < 1_000_000_000_000) {
    const rest = n % 1_000_000_000;
    return `${terbilangCore(Math.floor(n / 1_000_000_000))} miliar${rest ? ` ${terbilangCore(rest)}` : ""}`;
  }
  const rest = n % 1_000_000_000_000;
  return `${terbilangCore(Math.floor(n / 1_000_000_000_000))} triliun${rest ? ` ${terbilangCore(rest)}` : ""}`;
}

export function terbilang(amount: number, withRupiahSuffix = true): string {
  if (!Number.isFinite(amount)) return "";
  const safe = Math.trunc(amount);
  if (safe === 0) return withRupiahSuffix ? "nol rupiah" : "nol";
  const prefix = safe < 0 ? "minus " : "";
  const words = terbilangCore(Math.abs(safe)).replace(/\s+/g, " ").trim();
  return `${prefix}${words}${withRupiahSuffix ? " rupiah" : ""}`;
}

export interface ParsedPhoneId {
  e164: string;
  display: string;
  valid: boolean;
  operator?: string;
}

export function formatPhoneId(input: string): ParsedPhoneId {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    digits = `62${digits.slice(1)}`;
  } else if (digits.startsWith("8")) {
    digits = `62${digits}`;
  }
  const local = digits.startsWith("62") ? digits.slice(2, 14) : digits.slice(0, 12);
  const e164 = local ? `+62${local}` : "";
  const p1 = local.slice(0, 3);
  const p2 = local.slice(3, 7);
  const p3 = local.slice(7, 12);
  let display = local ? `+62 ${p1}` : "";
  if (p2) display += `-${p2}`;
  if (p3) display += `-${p3}`;

  let operator: string | undefined;
  const prefix4 = `0${local.slice(0, 3)}`;
  if (/^08(11|12|13|21|22|23|51|52|53)/.test(prefix4)) operator = "Telkomsel";
  else if (/^08(14|15|16|55|56|57|58)/.test(prefix4)) operator = "Indosat Ooredoo";
  else if (/^08(17|18|19|59|77|78)/.test(prefix4)) operator = "XL Axiata";
  else if (/^08(31|32|33|38)/.test(prefix4)) operator = "AXIS";
  else if (/^08(95|96|97|98|99)/.test(prefix4)) operator = "Tri (3)";
  else if (/^08(81|82|83|84|85|86|87|88|89)/.test(prefix4)) operator = "Smartfren";

  return {
    e164,
    display,
    valid: local.length >= 9 && local.length <= 13 && local.startsWith("8"),
    operator,
  };
}

export interface WilayahDistrict {
  code: string;
  name: string;
}

export interface WilayahRegency {
  code: string;
  name: string;
  districts: WilayahDistrict[];
}

export interface WilayahProvince {
  code: string;
  name: string;
  regencies: WilayahRegency[];
}

export const WILAYAH_SAMPLE: WilayahProvince[] = [
  {
    code: "31",
    name: "DKI Jakarta",
    regencies: [
      {
        code: "31.71",
        name: "Kota Adm. Jakarta Pusat",
        districts: [
          { code: "31.71.01", name: "Gambir" },
          { code: "31.71.06", name: "Menteng" },
          { code: "31.71.07", name: "Tanah Abang" },
        ],
      },
      {
        code: "31.74",
        name: "Kota Adm. Jakarta Selatan",
        districts: [
          { code: "31.74.01", name: "Tebet" },
          { code: "31.74.02", name: "Setiabudi" },
          { code: "31.74.07", name: "Kebayoran Baru" },
        ],
      },
    ],
  },
  {
    code: "32",
    name: "Jawa Barat",
    regencies: [
      {
        code: "32.73",
        name: "Kota Bandung",
        districts: [
          { code: "32.73.02", name: "Coblong" },
          { code: "32.73.09", name: "Bandung Wetan" },
          { code: "32.73.19", name: "Sumur Bandung" },
        ],
      },
      {
        code: "32.71",
        name: "Kota Bogor",
        districts: [
          { code: "32.71.03", name: "Bogor Tengah" },
          { code: "32.71.05", name: "Bogor Utara" },
        ],
      },
    ],
  },
  {
    code: "34",
    name: "DI Yogyakarta",
    regencies: [
      {
        code: "34.71",
        name: "Kota Yogyakarta",
        districts: [
          { code: "34.71.03", name: "Gondokusuman" },
          { code: "34.71.06", name: "Gondomanan" },
          { code: "34.71.10", name: "Kraton" },
        ],
      },
      {
        code: "34.04",
        name: "Kab. Sleman",
        districts: [
          { code: "34.04.07", name: "Depok" },
          { code: "34.04.06", name: "Mlati" },
        ],
      },
    ],
  },
  {
    code: "35",
    name: "Jawa Timur",
    regencies: [
      {
        code: "35.78",
        name: "Kota Surabaya",
        districts: [
          { code: "35.78.07", name: "Genteng" },
          { code: "35.78.08", name: "Gubeng" },
          { code: "35.78.09", name: "Sukolilo" },
        ],
      },
      {
        code: "35.73",
        name: "Kota Malang",
        districts: [
          { code: "35.73.02", name: "Klojen" },
          { code: "35.73.05", name: "Lowokwaru" },
        ],
      },
    ],
  },
  {
    code: "51",
    name: "Bali",
    regencies: [
      {
        code: "51.71",
        name: "Kota Denpasar",
        districts: [
          { code: "51.71.01", name: "Denpasar Selatan" },
          { code: "51.71.03", name: "Denpasar Barat" },
        ],
      },
      {
        code: "51.04",
        name: "Kab. Gianyar",
        districts: [
          { code: "51.04.05", name: "Ubud" },
          { code: "51.04.03", name: "Gianyar" },
        ],
      },
    ],
  },
  {
    code: "64",
    name: "Kalimantan Timur",
    regencies: [
      {
        code: "64.71",
        name: "Kota Balikpapan",
        districts: [
          { code: "64.71.05", name: "Balikpapan Selatan" },
          { code: "64.71.06", name: "Balikpapan Kota" },
        ],
      },
      {
        code: "64.09",
        name: "Kab. Penajam Paser Utara",
        districts: [
          { code: "64.09.04", name: "Sepaku (IKN)" },
          { code: "64.09.01", name: "Penajam" },
        ],
      },
    ],
  },
  {
    code: "73",
    name: "Sulawesi Selatan",
    regencies: [
      {
        code: "73.71",
        name: "Kota Makassar",
        districts: [
          { code: "73.71.03", name: "Makassar" },
          { code: "73.71.09", name: "Panakkukang" },
        ],
      },
    ],
  },
  {
    code: "11",
    name: "Aceh",
    regencies: [
      {
        code: "11.71",
        name: "Kota Banda Aceh",
        districts: [
          { code: "11.71.01", name: "Baiturrahman" },
          { code: "11.71.04", name: "Syiah Kuala" },
        ],
      },
    ],
  },
  {
    code: "91",
    name: "Papua",
    regencies: [
      {
        code: "91.71",
        name: "Kota Jayapura",
        districts: [
          { code: "91.71.01", name: "Jayapura Utara" },
          { code: "91.71.03", name: "Abepura" },
        ],
      },
    ],
  },
];
