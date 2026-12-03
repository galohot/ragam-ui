import { describe, expect, it } from "vitest";
import {
  ALL_THEMES,
  PROVINCE_CODES,
  REGISTRY_COMPONENTS,
  THEME_COUNTS,
  formatPhoneId,
  formatRupiah,
  parseNik,
  parseNpwp,
  parseRupiah,
  searchThemes,
  terbilang,
} from "./index.js";

describe("@ragam-ui/registry themes", () => {
  it("ships 96 unique themes including all 38 Indonesian provinces", () => {
    expect(ALL_THEMES.length).toBe(96);
    expect(THEME_COUNTS.provinsi).toBe(38);
    expect(THEME_COUNTS.kementerian).toBe(30);
    expect(THEME_COUNTS.lembaga).toBe(14);
    expect(THEME_COUNTS.national).toBe(4);
    expect(THEME_COUNTS.ecosystem).toBe(10);

    const ids = new Set(ALL_THEMES.map((t) => t.seed.id));
    expect(ids.size).toBe(ALL_THEMES.length);

    const provinceCodes = new Set(
      ALL_THEMES.filter((t) => t.seed.category === "provinsi").map((t) => t.seed.provinceCode)
    );
    expect(provinceCodes.size).toBe(38);
    for (const code of Object.keys(PROVINCE_CODES)) {
      expect(provinceCodes.has(code)).toBe(true);
    }
  });

  it("guarantees WCAG AA (>= 4.5:1) compliance across ALL 96 themes in light and dark modes", () => {
    const failures = ALL_THEMES.filter(
      (t) => !t.audit.light.passesAA || !t.audit.dark.passesAA
    ).map((t) => ({
      id: t.seed.id,
      light: t.audit.light,
      dark: t.audit.dark,
    }));
    expect(failures).toEqual([]);
  });

  it("supports fast search by acronym, region, and keywords", () => {
    expect(searchThemes("kemenkeu").some((t) => t.seed.id === "kemenkeu")).toBe(true);
    expect(searchThemes("jakarta").some((t) => t.seed.id === "prov-jakarta")).toBe(true);
    expect(searchThemes("papua pegunungan").some((t) => t.seed.id === "prov-pappeg")).toBe(true);
    expect(searchThemes("spbe").some((t) => t.seed.id === "spbe")).toBe(true);
  });

  it("includes component source files and AI usage rules", () => {
    expect(REGISTRY_COMPONENTS.length).toBeGreaterThanOrEqual(10);
    for (const comp of REGISTRY_COMPONENTS) {
      expect(comp.files.length).toBeGreaterThan(0);
      expect(comp.aiRules.length).toBeGreaterThan(0);
    }
  });
});

describe("@ragam-ui/registry Indonesian domain utilities", () => {
  it("parses male and female NIK with Dukcapil +40 day rule and province lookup", () => {
    const male = parseNik("3171062104950001");
    expect(male.valid).toBe(true);
    expect(male.provinceName).toBe("DKI Jakarta");
    expect(male.gender).toBe("Laki-laki");
    expect(male.birthDate).toBe("21-04-1995");

    const female = parseNik("3471035708980002"); // 57 - 40 = 17 Aug 1998
    expect(female.valid).toBe(true);
    expect(female.provinceName).toBe("DI Yogyakarta");
    expect(female.gender).toBe("Perempuan");
    expect(female.birthDate).toBe("17-08-1998");

    const badProv = parseNik("9971062104950001");
    expect(badProv.valid).toBe(false);
  });

  it("formats both 15-digit legacy and 16-digit NIK-integrated NPWP", () => {
    const legacy = parseNpwp("092542943407000");
    expect(legacy.valid).toBe(true);
    expect(legacy.kind).toBe("15-digit");
    expect(legacy.formatted).toBe("09.254.294.3-407.000");

    const nikNpwp = parseNpwp("3171062104950001");
    expect(nikNpwp.valid).toBe(true);
    expect(nikNpwp.kind).toBe("16-digit-nik");
    expect(nikNpwp.formatted).toBe("3171 0621 0495 0001");
  });

  it("formats Rupiah and converts Bahasa Indonesia terbilang accurately", () => {
    expect(formatRupiah(1_500_000)).toBe("Rp 1.500.000");
    expect(parseRupiah("Rp 2.750.000")).toBe(2_750_000);
    expect(terbilang(0)).toBe("nol rupiah");
    expect(terbilang(11)).toBe("sebelas rupiah");
    expect(terbilang(100)).toBe("seratus rupiah");
    expect(terbilang(1000)).toBe("seribu rupiah");
    expect(terbilang(1_250_500)).toBe(
      "satu juta dua ratus lima puluh ribu lima ratus rupiah"
    );
    expect(terbilang(2_500_000_000)).toBe("dua miliar lima ratus juta rupiah");
  });

  it("normalizes Indonesian mobile numbers to +62 E.164 and identifies operator", () => {
    const tsel = formatPhoneId("081234567890");
    expect(tsel.valid).toBe(true);
    expect(tsel.e164).toBe("+6281234567890");
    expect(tsel.operator).toBe("Telkomsel");
  });
});
