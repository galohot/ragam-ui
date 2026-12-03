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

export interface ParsedNip {
  raw: string;
  formatted: string;
  valid: boolean;
  error?: string;
  birthDate?: string;
  tmtCpns?: string;
  gender?: "Laki-laki" | "Perempuan";
  sequence?: string;
  estimatedRetirementYear?: number;
}

export function formatNip(input: string): string {
  const d = input.replace(/\D/g, "").slice(0, 18);
  const parts = [d.slice(0, 8), d.slice(8, 14), d.slice(14, 15), d.slice(15, 18)].filter(Boolean);
  return parts.join(" ");
}

export function parseNip(input: string): ParsedNip {
  const digits = input.replace(/\D/g, "").slice(0, 18);
  const formatted = formatNip(digits);

  if (digits.length === 0) return { raw: digits, formatted, valid: false };
  if (digits.length !== 18) {
    return {
      raw: digits,
      formatted,
      valid: false,
      error: `NIP ASN harus tepat 18 digit (${digits.length}/18).`,
    };
  }

  const bYear = parseInt(digits.slice(0, 4), 10);
  const bMonth = parseInt(digits.slice(4, 6), 10);
  const bDay = parseInt(digits.slice(6, 8), 10);
  const tYear = parseInt(digits.slice(8, 12), 10);
  const tMonth = parseInt(digits.slice(12, 14), 10);
  const genderCode = digits.slice(14, 15);
  const sequence = digits.slice(15, 18);

  if (bYear < 1945 || bYear > 2010 || bMonth < 1 || bMonth > 12 || bDay < 1 || bDay > 31) {
    return { raw: digits, formatted, valid: false, error: "Tanggal lahir (8 digit awal) tidak valid." };
  }
  if (tYear < bYear + 17 || tMonth < 1 || tMonth > 12) {
    return { raw: digits, formatted, valid: false, error: "TMT CPNS (digit 9–14) tidak valid." };
  }
  if (genderCode !== "1" && genderCode !== "2") {
    return { raw: digits, formatted, valid: false, error: "Kode jenis kelamin (digit 15) harus 1 atau 2." };
  }

  return {
    raw: digits,
    formatted,
    valid: true,
    birthDate: `${String(bDay).padStart(2, "0")}-${String(bMonth).padStart(2, "0")}-${bYear}`,
    tmtCpns: `${String(tMonth).padStart(2, "0")}-${tYear}`,
    gender: genderCode === "1" ? "Laki-laki" : "Perempuan",
    sequence,
    estimatedRetirementYear: bYear + 58,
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

const ROMAN_MONTHS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

export function buildNomorSurat(opts: {
  sifat: "B" | "R" | "SR" | "T";
  urut: string;
  unit: string;
  klasifikasi: string;
  month: number; // 1..12
  year: number;
}): string {
  const romawi = ROMAN_MONTHS[Math.max(0, Math.min(11, opts.month - 1))] ?? "XII";
  const urut = opts.urut.trim() || "001";
  const unit = opts.unit.trim().toUpperCase() || "SETJEN";
  const klas = opts.klasifikasi.trim().toUpperCase() || "TI.02";
  return `${opts.sifat}-${urut}/${unit}/${klas}/${romawi}/${opts.year}`;
}

export interface IndonesianHoliday {
  date: string; // YYYY-MM-DD
  name: string;
  kind: "nasional" | "cuti-bersama";
}

export const HARI_LIBUR_2026: IndonesianHoliday[] = [
  { date: "2026-01-01", name: "Tahun Baru 2026 Masehi", kind: "nasional" },
  { date: "2026-01-16", name: "Isra Mikraj Nabi Muhammad SAW", kind: "nasional" },
  { date: "2026-02-17", name: "Tahun Baru Imlek 2577 Kongzili", kind: "nasional" },
  { date: "2026-03-19", name: "Hari Suci Nyepi (Tahun Baru Saka 1948)", kind: "nasional" },
  { date: "2026-03-21", name: "Idul Fitri 1447 Hijriah (Hari 1)", kind: "nasional" },
  { date: "2026-03-22", name: "Idul Fitri 1447 Hijriah (Hari 2)", kind: "nasional" },
  { date: "2026-04-03", name: "Wafat Yesus Kristus", kind: "nasional" },
  { date: "2026-05-01", name: "Hari Buruh Internasional", kind: "nasional" },
  { date: "2026-05-14", name: "Kenaikan Yesus Kristus", kind: "nasional" },
  { date: "2026-05-27", name: "Idul Adha 1447 Hijriah", kind: "nasional" },
  { date: "2026-05-31", name: "Hari Raya Waisak 2570 BE", kind: "nasional" },
  { date: "2026-06-01", name: "Hari Lahir Pancasila", kind: "nasional" },
  { date: "2026-06-16", name: "Tahun Baru Islam 1448 Hijriah", kind: "nasional" },
  { date: "2026-08-17", name: "Hari Kemerdekaan Republik Indonesia ke-81", kind: "nasional" },
  { date: "2026-08-25", name: "Maulid Nabi Muhammad SAW", kind: "nasional" },
  { date: "2026-12-24", name: "Cuti Bersama Natal", kind: "cuti-bersama" },
  { date: "2026-12-25", name: "Kelahiran Yesus Kristus (Natal)", kind: "nasional" },
];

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

const CAPITAL_BY_PROVINCE: Record<string, { regCode: string; regName: string; districts: string[] }> = {
  "11": { regCode: "11.71", regName: "Kota Banda Aceh", districts: ["Baiturrahman", "Syiah Kuala", "Kuta Alam"] },
  "12": { regCode: "12.71", regName: "Kota Medan", districts: ["Medan Petisah", "Medan Baru", "Medan Polonia"] },
  "13": { regCode: "13.71", regName: "Kota Padang", districts: ["Padang Barat", "Padang Utara", "Koto Tangah"] },
  "14": { regCode: "14.71", regName: "Kota Pekanbaru", districts: ["Sukajadi", "Pekanbaru Kota", "Tampan"] },
  "15": { regCode: "15.71", regName: "Kota Jambi", districts: ["Telanaipura", "Jambi Selatan", "Kota Baru"] },
  "16": { regCode: "16.71", regName: "Kota Palembang", districts: ["Ilir Timur I", "Bukit Kecil", "Seberang Ulu I"] },
  "17": { regCode: "17.71", regName: "Kota Bengkulu", districts: ["Gading Cempaka", "Ratu Agung", "Teluk Segara"] },
  "18": { regCode: "18.71", regName: "Kota Bandar Lampung", districts: ["Tanjung Karang Pusat", "Teluk Betung Utara", "Kedaton"] },
  "19": { regCode: "19.71", regName: "Kota Pangkalpinang", districts: ["Bukit Intan", "Rangkui", "Taman Sari"] },
  "21": { regCode: "21.72", regName: "Kota Tanjungpinang", districts: ["Tanjungpinang Kota", "Bukit Bestari", "Tanjungpinang Barat"] },
  "31": { regCode: "31.71", regName: "Kota Adm. Jakarta Pusat", districts: ["Gambir", "Menteng", "Tanah Abang"] },
  "32": { regCode: "32.73", regName: "Kota Bandung", districts: ["Coblong", "Bandung Wetan", "Sumur Bandung"] },
  "33": { regCode: "33.74", regName: "Kota Semarang", districts: ["Semarang Tengah", "Semarang Selatan", "Tembalang"] },
  "34": { regCode: "34.71", regName: "Kota Yogyakarta", districts: ["Gondokusuman", "Gondomanan", "Kraton"] },
  "35": { regCode: "35.78", regName: "Kota Surabaya", districts: ["Genteng", "Gubeng", "Sukolilo"] },
  "36": { regCode: "36.73", regName: "Kota Serang", districts: ["Serang", "Cipocok Jaya", "Taktakan"] },
  "51": { regCode: "51.71", regName: "Kota Denpasar", districts: ["Denpasar Selatan", "Denpasar Barat", "Denpasar Timur"] },
  "52": { regCode: "52.71", regName: "Kota Mataram", districts: ["Mataram", "Selaparang", "Ampenan"] },
  "53": { regCode: "53.71", regName: "Kota Kupang", districts: ["Oebobo", "Kelapa Lima", "Kota Raja"] },
  "61": { regCode: "61.71", regName: "Kota Pontianak", districts: ["Pontianak Kota", "Pontianak Selatan", "Pontianak Tenggara"] },
  "62": { regCode: "62.71", regName: "Kota Palangka Raya", districts: ["Pahandut", "Jekan Raya", "Sebangau"] },
  "63": { regCode: "63.72", regName: "Kota Banjarbaru", districts: ["Banjarbaru Utara", "Banjarbaru Selatan", "Landasan Ulin"] },
  "64": { regCode: "64.72", regName: "Kota Samarinda", districts: ["Samarinda Kota", "Samarinda Ulu", "Sungai Kunjang"] },
  "65": { regCode: "65.01", regName: "Kab. Bulungan", districts: ["Tanjung Selor", "Tanjung Palas", "Sekatak"] },
  "71": { regCode: "71.71", regName: "Kota Manado", districts: ["Wenang", "Sario", "Wanea"] },
  "72": { regCode: "72.71", regName: "Kota Palu", districts: ["Palu Timur", "Palu Selatan", "Mantikulore"] },
  "73": { regCode: "73.71", regName: "Kota Makassar", districts: ["Makassar", "Panakkukang", "Ujung Pandang"] },
  "74": { regCode: "74.71", regName: "Kota Kendari", districts: ["Mandonga", "Kendari Barat", "Baruga"] },
  "75": { regCode: "75.71", regName: "Kota Gorontalo", districts: ["Kota Selatan", "Kota Tengah", "Dungingi"] },
  "76": { regCode: "76.02", regName: "Kab. Mamuju", districts: ["Mamuju", "Simboro", "Kalukku"] },
  "81": { regCode: "81.71", regName: "Kota Ambon", districts: ["Sirimau", "Nusaniwe", "Baguala"] },
  "82": { regCode: "82.72", regName: "Kota Tidore Kepulauan", districts: ["Oba Utara (Sofifi)", "Tidore", "Tidore Selatan"] },
  "91": { regCode: "91.71", regName: "Kota Jayapura", districts: ["Jayapura Utara", "Jayapura Selatan", "Abepura"] },
  "92": { regCode: "92.02", regName: "Kab. Manokwari", districts: ["Manokwari Barat", "Manokwari Timur", "Warmare"] },
  "93": { regCode: "93.01", regName: "Kab. Merauke", districts: ["Merauke", "Semangga", "Kurik"] },
  "94": { regCode: "94.01", regName: "Kab. Nabire", districts: ["Nabire", "Nabire Barat", "Wanggar"] },
  "95": { regCode: "95.01", regName: "Kab. Jayawijaya", districts: ["Wamena", "Hubikosi", "Wesaput"] },
  "96": { regCode: "96.71", regName: "Kota Sorong", districts: ["Sorong Kota", "Sorong Manoi", "Klaurung"] },
};

export const WILAYAH_SAMPLE: WilayahProvince[] = Object.entries(PROVINCE_CODES).map(
  ([code, name]) => {
    const cap = CAPITAL_BY_PROVINCE[code]!;
    const regencies: WilayahRegency[] = [
      {
        code: cap.regCode,
        name: cap.regName,
        districts: cap.districts.map((d, i) => ({
          code: `${cap.regCode}.0${i + 1}`,
          name: d,
        })),
      },
    ];
    if (code === "31") {
      regencies.push({
        code: "31.74",
        name: "Kota Adm. Jakarta Selatan",
        districts: [
          { code: "31.74.01", name: "Tebet" },
          { code: "31.74.02", name: "Setiabudi" },
          { code: "31.74.07", name: "Kebayoran Baru" },
        ],
      });
    }
    if (code === "64") {
      regencies.push({
        code: "64.09",
        name: "Kab. Penajam Paser Utara (IKN)",
        districts: [
          { code: "64.09.04", name: "Sepaku (IKN Nusantara)" },
          { code: "64.09.01", name: "Penajam" },
        ],
      });
    }
    return { code, name, regencies };
  }
);
