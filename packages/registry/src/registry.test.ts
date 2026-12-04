import { describe, expect, it } from "vitest";
import {
  ALL_THEMES,
  HARI_LIBUR_2026,
  PROVINCE_CODES,
  REGISTRY_COMPONENTS,
  THEME_COUNTS,
  WILAYAH_SAMPLE,
  buildNomorSurat,
  formatPhoneId,
  formatRupiah,
  parseNik,
  parseNip,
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

  it("includes 80 standalone open-code components with zero workspace-only @ragam-ui imports", () => {
    expect(REGISTRY_COMPONENTS.length).toBeGreaterThanOrEqual(80);
    const coreCount = REGISTRY_COMPONENTS.filter((c) => c.category === "core").length;
    const spbeCount = REGISTRY_COMPONENTS.filter((c) => c.category === "public-sector").length;
    expect(coreCount).toBeGreaterThanOrEqual(55);
    expect(spbeCount).toBeGreaterThanOrEqual(15);
    for (const comp of REGISTRY_COMPONENTS) {
      expect(comp.files.length).toBeGreaterThan(0);
      expect(comp.aiRules.length).toBeGreaterThan(0);
      for (const f of comp.files) {
        expect(f.content).not.toContain("@ragam-ui/");
      }
      // Every component that imports @/lib/ragam-id must pull in the id-utils lib, and
      // no component should install that lib without using it.
      const usesIdUtils = comp.files.some((f) => f.content.includes("@/lib/ragam-id"));
      expect(comp.registryDependencies.includes("id-utils"), comp.name).toBe(usesIdUtils);
      if (comp.files.some((f) => f.content.includes("@/lib/utils"))) {
        expect(comp.registryDependencies, comp.name).toContain("utils");
      }
    }
  });

  it("uses empirically extracted official Wikimedia logo colors for Kemlu and K/L/P/D", () => {
    const kemlu = ALL_THEMES.find((t) => t.seed.id === "kemenlu")!;
    expect(kemlu.seed.primary.toLowerCase()).toBe("#febc01");
    expect(kemlu.seed.accent.toLowerCase()).toBe("#4a64c5");
    expect(kemlu.seed.logoSource?.file).toContain("Ministry_of_Foreign_Affairs");
    expect(kemlu.seed.logoPalette?.length).toBeGreaterThanOrEqual(3);
  });
});

describe("@ragam-ui/registry Indonesian domain utilities", () => {
  it("parses 18-digit ASN NIP and builds Tata Naskah Dinas letter numbers", () => {
    const nip = parseNip("199004212015031002");
    expect(nip.valid).toBe(true);
    expect(nip.birthDate).toBe("21-04-1990");
    expect(nip.tmtCpns).toBe("03-2015");
    expect(nip.gender).toBe("Laki-laki");
    expect(nip.estimatedRetirementYear).toBe(2048);

    expect(
      buildNomorSurat({
        sifat: "B",
        urut: "042",
        unit: "SETJEN",
        klasifikasi: "TI.02",
        month: 8,
        year: 2026,
      })
    ).toBe("B-042/SETJEN/TI.02/VIII/2026");

    expect(WILAYAH_SAMPLE.length).toBe(38);
    expect(HARI_LIBUR_2026.some((h) => h.date === "2026-08-17")).toBe(true);
  });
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
