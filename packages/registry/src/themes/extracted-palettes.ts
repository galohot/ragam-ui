import type { LogoSourceMeta, LogoSwatch } from "@ragam-ui/theme-engine";

export interface ExtractedLogoRecord {
  primary: string;
  accent: string;
  logoPalette: LogoSwatch[];
  logoSource: LogoSourceMeta;
}

// Empirically extracted from official public K/L/P/D logos on Wikimedia Commons.
// Regenerate anytime with: python3 scripts/extract_klpd_palettes.py
export const EXTRACTED_OFFICIAL_PALETTES: Record<string, ExtractedLogoRecord> = {
  "kemendagri": {
    "primary": "#053969",
    "accent": "#f9b10d",
    "logoPalette": [
      {
        "hex": "#053969",
        "pct": 50.3
      },
      {
        "hex": "#f9b10d",
        "pct": 17.5
      },
      {
        "hex": "#a7892b",
        "pct": 5.3
      },
      {
        "hex": "#1c6c2b",
        "pct": 5.2
      },
      {
        "hex": "#ff0000",
        "pct": 5.1
      }
    ],
    "logoSource": {
      "file": "Seal_of_the_Ministry_of_Internal_Affairs_of_the_Republic_of_Indonesia_(2020_version).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Seal_of_the_Ministry_of_Internal_Affairs_of_the_Republic_of_Indonesia_%282020_version%29.svg"
    }
  },
  "kemenkeu": {
    "primary": "#275ab2",
    "accent": "#fcb40a",
    "logoPalette": [
      {
        "hex": "#275ab2",
        "pct": 46.8
      },
      {
        "hex": "#fcb40a",
        "pct": 22.9
      },
      {
        "hex": "#a87a13",
        "pct": 3.7
      }
    ],
    "logoSource": {
      "file": "Seal_of_the_Ministry_of_Finance_of_the_Republic_of_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Seal_of_the_Ministry_of_Finance_of_the_Republic_of_Indonesia.svg"
    }
  },
  "kemenkes": {
    "primary": "#09b9a4",
    "accent": "#cedc27",
    "logoPalette": [
      {
        "hex": "#09b9a4",
        "pct": 69.3
      },
      {
        "hex": "#cedc27",
        "pct": 30.7
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_Kesehatan_Republik_Indonesia_(2024_rev).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Kesehatan_Republik_Indonesia_%282024_rev%29.svg"
    }
  },
  "kemendikdasmen": {
    "primary": "#297bbf",
    "accent": "#030406",
    "logoPalette": [
      {
        "hex": "#297bbf",
        "pct": 73.6
      },
      {
        "hex": "#030406",
        "pct": 6.3
      },
      {
        "hex": "#133858",
        "pct": 2.4
      }
    ],
    "logoSource": {
      "file": "Logo_of_Ministry_of_Education_and_Culture_of_Republic_of_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_of_Ministry_of_Education_and_Culture_of_Republic_of_Indonesia.svg"
    }
  },
  "kemdiktisaintek": {
    "primary": "#297bbf",
    "accent": "#030406",
    "logoPalette": [
      {
        "hex": "#297bbf",
        "pct": 73.6
      },
      {
        "hex": "#030406",
        "pct": 6.3
      },
      {
        "hex": "#133858",
        "pct": 2.4
      }
    ],
    "logoSource": {
      "file": "Logo_of_Ministry_of_Education_and_Culture_of_Republic_of_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_of_Ministry_of_Education_and_Culture_of_Republic_of_Indonesia.svg"
    }
  },
  "kemenkomdigi": {
    "primary": "#006db0",
    "accent": "#edbc1b",
    "logoPalette": [
      {
        "hex": "#006db0",
        "pct": 57.9
      },
      {
        "hex": "#edbc1b",
        "pct": 3.4
      },
      {
        "hex": "#8f181b",
        "pct": 3.3
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_Komunikasi_dan_Digital_Republik_Indonesia_(2024).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Komunikasi_dan_Digital_Republik_Indonesia_%282024%29.svg"
    }
  },
  "kemenkum": {
    "primary": "#1f1f57",
    "accent": "#fdef0c",
    "logoPalette": [
      {
        "hex": "#1f1f57",
        "pct": 74.8
      },
      {
        "hex": "#fdef0c",
        "pct": 18.6
      }
    ],
    "logoSource": {
      "file": "Logo_of_the_Ministry_of_Law_and_Human_Rights_of_the_Republic_of_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_of_the_Ministry_of_Law_and_Human_Rights_of_the_Republic_of_Indonesia.svg"
    }
  },
  "kemenimipas": {
    "primary": "#06213e",
    "accent": "#f8c262",
    "logoPalette": [
      {
        "hex": "#06213e",
        "pct": 58.5
      },
      {
        "hex": "#f8c262",
        "pct": 16.4
      },
      {
        "hex": "#887851",
        "pct": 5.6
      }
    ],
    "logoSource": {
      "file": "Logo_Kementrian_Imigrasi_dan_Pemasyarakatan_(2024).png",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementrian_Imigrasi_dan_Pemasyarakatan_%282024%29.png"
    }
  },
  "kemenhub": {
    "primary": "#301d6e",
    "accent": "#ffc512",
    "logoPalette": [
      {
        "hex": "#301d6e",
        "pct": 64.2
      },
      {
        "hex": "#ffc512",
        "pct": 28.6
      },
      {
        "hex": "#5e4358",
        "pct": 2.1
      }
    ],
    "logoSource": {
      "file": "Logo_of_the_Ministry_of_Transportation_of_the_Republic_of_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_of_the_Ministry_of_Transportation_of_the_Republic_of_Indonesia.svg"
    }
  },
  "kemenlu": {
    "primary": "#febc01",
    "accent": "#4a64c5",
    "logoPalette": [
      {
        "hex": "#febc01",
        "pct": 41.4
      },
      {
        "hex": "#4a64c5",
        "pct": 33.4
      },
      {
        "hex": "#006e27",
        "pct": 5.9
      },
      {
        "hex": "#098a02",
        "pct": 2.9
      }
    ],
    "logoSource": {
      "file": "Seal_of_the_Ministry_of_Foreign_Affairs_of_the_Republic_of_Indonesia_(2023_rev).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Seal_of_the_Ministry_of_Foreign_Affairs_of_the_Republic_of_Indonesia_%282023_rev%29.svg"
    }
  },
  "kemenhan": {
    "primary": "#5b0100",
    "accent": "#967533",
    "logoPalette": [
      {
        "hex": "#5b0100",
        "pct": 51.1
      },
      {
        "hex": "#967533",
        "pct": 29.3
      },
      {
        "hex": "#472808",
        "pct": 3.7
      }
    ],
    "logoSource": {
      "file": "Seal_of_the_Ministry_of_Defense_of_the_Republic_of_Indonesia_(2022).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Seal_of_the_Ministry_of_Defense_of_the_Republic_of_Indonesia_%282022%29.svg"
    }
  },
  "kementan": {
    "primary": "#ffe000",
    "accent": "#d40100",
    "logoPalette": [
      {
        "hex": "#ffe000",
        "pct": 75.1
      },
      {
        "hex": "#d40100",
        "pct": 9.8
      },
      {
        "hex": "#02a600",
        "pct": 4.6
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_Pertanian_Republik_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Pertanian_Republik_Indonesia.svg"
    }
  },
  "kemenperin": {
    "primary": "#09589e",
    "accent": "#ee3d37",
    "logoPalette": [
      {
        "hex": "#09589e",
        "pct": 41.3
      },
      {
        "hex": "#ee3d37",
        "pct": 25.1
      },
      {
        "hex": "#7bc143",
        "pct": 21.6
      }
    ],
    "logoSource": {
      "file": "Logo_of_the_Ministry_of_Industries_of_the_Republic_of_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_of_the_Ministry_of_Industries_of_the_Republic_of_Indonesia.svg"
    }
  },
  "kemendag": {
    "primary": "#256b8a",
    "accent": "#12172a",
    "logoPalette": [
      {
        "hex": "#256b8a",
        "pct": 44.7
      },
      {
        "hex": "#12172a",
        "pct": 35.9
      },
      {
        "hex": "#368a6b",
        "pct": 6.9
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_Perdagangan_Republik_Indonesia_(2021).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Perdagangan_Republik_Indonesia_%282021%29.svg"
    }
  },
  "kemenpar": {
    "primary": "#0e213c",
    "accent": "#edc371",
    "logoPalette": [
      {
        "hex": "#0e213c",
        "pct": 52.3
      },
      {
        "hex": "#edc371",
        "pct": 27.1
      },
      {
        "hex": "#998459",
        "pct": 2.4
      }
    ],
    "logoSource": {
      "file": "Lambang_Kementerian_Pariwisata_Republik_Indonesia_(2024).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Lambang_Kementerian_Pariwisata_Republik_Indonesia_%282024%29.svg"
    }
  },
  "kemenekraf": {
    "primary": "#6fb6e2",
    "accent": "#0f172a",
    "logoPalette": [
      {
        "hex": "#6fb6e2",
        "pct": 36.8
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_Ekonomi_Kreatif_-_Badan_Ekonomi_Kreatif_(2024)_\u2013_flat.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Ekonomi_Kreatif_-_Badan_Ekonomi_Kreatif_%282024%29_%E2%80%93_flat.svg"
    }
  },
  "kemenaker": {
    "primary": "#2c4c63",
    "accent": "#18181b",
    "logoPalette": [
      {
        "hex": "#2c4c63",
        "pct": 99.8
      }
    ],
    "logoSource": {
      "file": "Logo_of_the_Ministry_of_Manpower_of_the_Republic_of_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_of_the_Ministry_of_Manpower_of_the_Republic_of_Indonesia.svg"
    }
  },
  "kemensos": {
    "primary": "#f9c401",
    "accent": "#009a34",
    "logoPalette": [
      {
        "hex": "#f9c401",
        "pct": 48.7
      },
      {
        "hex": "#009a34",
        "pct": 38.9
      },
      {
        "hex": "#284a88",
        "pct": 12.3
      }
    ],
    "logoSource": {
      "file": "Logo_of_the_Ministry_of_Social_Affairs_of_the_Republic_of_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_of_the_Ministry_of_Social_Affairs_of_the_Republic_of_Indonesia.svg"
    }
  },
  "kemenag": {
    "primary": "#006316",
    "accent": "#f8da14",
    "logoPalette": [
      {
        "hex": "#006316",
        "pct": 55.5
      },
      {
        "hex": "#f8da14",
        "pct": 20.3
      }
    ],
    "logoSource": {
      "file": "Seal_of_the_Ministry_of_Religious_Affairs_of_the_Republic_of_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Seal_of_the_Ministry_of_Religious_Affairs_of_the_Republic_of_Indonesia.svg"
    }
  },
  "kemenpu": {
    "primary": "#fcb717",
    "accent": "#223468",
    "logoPalette": [
      {
        "hex": "#fcb717",
        "pct": 68.8
      },
      {
        "hex": "#223468",
        "pct": 28.8
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_Pekerjaan_Umum_Republik_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Pekerjaan_Umum_Republik_Indonesia.svg"
    }
  },
  "kemenlh": {
    "primary": "#005952",
    "accent": "#147def",
    "logoPalette": [
      {
        "hex": "#005952",
        "pct": 67.5
      },
      {
        "hex": "#147def",
        "pct": 25.4
      },
      {
        "hex": "#fa7a10",
        "pct": 7.1
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_Lingkungan_Hidup_-_Badan_Pengendalian_Lingkungan_Hidup_(2024).png",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Lingkungan_Hidup_-_Badan_Pengendalian_Lingkungan_Hidup_%282024%29.png"
    }
  },
  "kemenhut": {
    "primary": "#009a33",
    "accent": "#9c7a00",
    "logoPalette": [
      {
        "hex": "#009a33",
        "pct": 63.2
      },
      {
        "hex": "#9c7a00",
        "pct": 36.7
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_Kehutanan.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Kehutanan.svg"
    }
  },
  "kemenesdm": {
    "primary": "#fef500",
    "accent": "#070600",
    "logoPalette": [
      {
        "hex": "#fef500",
        "pct": 80.4
      },
      {
        "hex": "#070600",
        "pct": 10.9
      },
      {
        "hex": "#aba400",
        "pct": 5.3
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_Energi_dan_Sumber_Daya_Mineral_Republik_Indonesia_(2025).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Energi_dan_Sumber_Daya_Mineral_Republik_Indonesia_%282025%29.svg"
    }
  },
  "bappenas": {
    "primary": "#33cd33",
    "accent": "#cd9a33",
    "logoPalette": [
      {
        "hex": "#33cd33",
        "pct": 32.4
      },
      {
        "hex": "#cd9a33",
        "pct": 23.8
      },
      {
        "hex": "#00ccff",
        "pct": 22.9
      },
      {
        "hex": "#34679b",
        "pct": 14.8
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_PPN-Bappenas_(2023).png",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_PPN-Bappenas_%282023%29.png"
    }
  },
  "kemenpanrb": {
    "primary": "#987902",
    "accent": "#b42a2c",
    "logoPalette": [
      {
        "hex": "#987902",
        "pct": 37.0
      },
      {
        "hex": "#b42a2c",
        "pct": 29.7
      },
      {
        "hex": "#e7b804",
        "pct": 6.5
      }
    ],
    "logoSource": {
      "file": "Logo_Ministry_of_Administrative_and_Bureaucratic_Reform_of_The_Republic_of_Indonesia_(2021).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Ministry_of_Administrative_and_Bureaucratic_Reform_of_The_Republic_of_Indonesia_%282021%29.svg"
    }
  },
  "kemenbumn": {
    "primary": "#1c2954",
    "accent": "#25a0ab",
    "logoPalette": [
      {
        "hex": "#1c2954",
        "pct": 61.4
      },
      {
        "hex": "#25a0ab",
        "pct": 38.6
      }
    ],
    "logoSource": {
      "file": "Kementerian_BUMN_(logo_only).png",
      "url": "https://commons.wikimedia.org/wiki/File:Kementerian_BUMN_%28logo_only%29.png"
    }
  },
  "kemenpora": {
    "primary": "#1a1b5b",
    "accent": "#f10100",
    "logoPalette": [
      {
        "hex": "#1a1b5b",
        "pct": 26.2
      },
      {
        "hex": "#8786a7",
        "pct": 8.8
      },
      {
        "hex": "#f10100",
        "pct": 7.5
      },
      {
        "hex": "#fead01",
        "pct": 6.9
      },
      {
        "hex": "#a90151",
        "pct": 3.4
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_Pemuda_dan_Olahraga_RI_(2025).png",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Pemuda_dan_Olahraga_RI_%282025%29.png"
    }
  },
  "kemenkkp": {
    "primary": "#00a3ea",
    "accent": "#2f318b",
    "logoPalette": [
      {
        "hex": "#00a3ea",
        "pct": 37.4
      },
      {
        "hex": "#2f318b",
        "pct": 28.7
      },
      {
        "hex": "#dab658",
        "pct": 15.4
      },
      {
        "hex": "#acce22",
        "pct": 3.6
      }
    ],
    "logoSource": {
      "file": "Emblem_of_Indonesia_and_Logo_of_the_Ministry_of_Maritime_Affairs_and_Fisheries_of_the_Republic_of_Indonesia_(Indonesian_version_2021).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Indonesia_and_Logo_of_the_Ministry_of_Maritime_Affairs_and_Fisheries_of_the_Republic_of_Indonesia_%28Indonesian_version_2021%29.svg"
    }
  },
  "kemenatr": {
    "primary": "#0e4069",
    "accent": "#fec42e",
    "logoPalette": [
      {
        "hex": "#0e4069",
        "pct": 43.2
      },
      {
        "hex": "#fec42e",
        "pct": 36.9
      },
      {
        "hex": "#8ec643",
        "pct": 3.6
      },
      {
        "hex": "#1b91ce",
        "pct": 2.1
      }
    ],
    "logoSource": {
      "file": "The_Agrarian_Affairs_and_Spatial_Planning_(Indonesia).svg",
      "url": "https://commons.wikimedia.org/wiki/File:The_Agrarian_Affairs_and_Spatial_Planning_%28Indonesia%29.svg"
    }
  },
  "kemendes": {
    "primary": "#158f46",
    "accent": "#283c83",
    "logoPalette": [
      {
        "hex": "#158f46",
        "pct": 22.6
      },
      {
        "hex": "#283c83",
        "pct": 12.2
      },
      {
        "hex": "#db282b",
        "pct": 11.9
      }
    ],
    "logoSource": {
      "file": "Logo_Kementerian_Desa_dan_Pembangunan_Daerah_Tertinggal_Republik_Indonesia_(2024).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Kementerian_Desa_dan_Pembangunan_Daerah_Tertinggal_Republik_Indonesia_%282024%29.svg"
    }
  },
  "bps": {
    "primary": "#0093dd",
    "accent": "#eb891b",
    "logoPalette": [
      {
        "hex": "#0093dd",
        "pct": 36.5
      },
      {
        "hex": "#eb891b",
        "pct": 34.7
      },
      {
        "hex": "#68b92e",
        "pct": 28.0
      }
    ],
    "logoSource": {
      "file": "Lambang_Badan_Pusat_Statistik_(BPS)_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Lambang_Badan_Pusat_Statistik_%28BPS%29_Indonesia.svg"
    }
  },
  "bkn": {
    "primary": "#269dd8",
    "accent": "#de135e",
    "logoPalette": [
      {
        "hex": "#269dd8",
        "pct": 36.7
      },
      {
        "hex": "#de135e",
        "pct": 27.3
      }
    ],
    "logoSource": {
      "file": "Badan_Kepegawaian_Negara_logo.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Badan_Kepegawaian_Negara_logo.svg"
    }
  },
  "bmkg": {
    "primary": "#019701",
    "accent": "#0133cb",
    "logoPalette": [
      {
        "hex": "#019701",
        "pct": 49.5
      },
      {
        "hex": "#0133cb",
        "pct": 31.1
      }
    ],
    "logoSource": {
      "file": "Logo_BMKG_(2010).png",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_BMKG_%282010%29.png"
    }
  },
  "brin": {
    "primary": "#eb2425",
    "accent": "#18181b",
    "logoPalette": [
      {
        "hex": "#eb2425",
        "pct": 76.1
      }
    ],
    "logoSource": {
      "file": "Main_Logo_of_National_Research_and_Innovation_Agency_of_Indonesia.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Main_Logo_of_National_Research_and_Innovation_Agency_of_Indonesia.svg"
    }
  },
  "bpom": {
    "primary": "#004282",
    "accent": "#01a652",
    "logoPalette": [
      {
        "hex": "#004282",
        "pct": 67.3
      },
      {
        "hex": "#01a652",
        "pct": 19.5
      }
    ],
    "logoSource": {
      "file": "BADAN_POM.png",
      "url": "https://id.wikipedia.org/wiki/File:BADAN_POM.png"
    }
  },
  "bnpb": {
    "primary": "#00499d",
    "accent": "#ef8200",
    "logoPalette": [
      {
        "hex": "#00499d",
        "pct": 34.6
      },
      {
        "hex": "#ef8200",
        "pct": 30.2
      },
      {
        "hex": "#e50213",
        "pct": 19.0
      }
    ],
    "logoSource": {
      "file": "Logo_BNPB.png",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_BNPB.png"
    }
  },
  "kpk": {
    "primary": "#d71920",
    "accent": "#dab557",
    "logoPalette": [
      {
        "hex": "#d71920",
        "pct": 53.7
      },
      {
        "hex": "#dab557",
        "pct": 19.2
      }
    ],
    "logoSource": {
      "file": "KPK_Logo.svg",
      "url": "https://commons.wikimedia.org/wiki/File:KPK_Logo.svg"
    }
  },
  "ojk": {
    "primary": "#e93337",
    "accent": "#752f30",
    "logoPalette": [
      {
        "hex": "#e93337",
        "pct": 38.1
      },
      {
        "hex": "#752f30",
        "pct": 20.2
      }
    ],
    "logoSource": {
      "file": "OJK_Logo.png",
      "url": "https://commons.wikimedia.org/wiki/File:OJK_Logo.png"
    }
  },
  "bi": {
    "primary": "#005596",
    "accent": "#b6cee1",
    "logoPalette": [
      {
        "hex": "#005596",
        "pct": 92.8
      },
      {
        "hex": "#b6cee1",
        "pct": 3.7
      }
    ],
    "logoSource": {
      "file": "BI_Logo.png",
      "url": "https://commons.wikimedia.org/wiki/File:BI_Logo.png"
    }
  },
  "kpu": {
    "primary": "#da251d",
    "accent": "#dab557",
    "logoPalette": [
      {
        "hex": "#da251d",
        "pct": 38.3
      },
      {
        "hex": "#dab557",
        "pct": 24.5
      }
    ],
    "logoSource": {
      "file": "KPU_Logo.svg",
      "url": "https://commons.wikimedia.org/wiki/File:KPU_Logo.svg"
    }
  },
  "anri": {
    "primary": "#a1daf7",
    "accent": "#0f3d6e",
    "logoPalette": [
      {
        "hex": "#a1daf7",
        "pct": 58.9
      }
    ],
    "logoSource": {
      "file": "Logo_ANRI.png",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_ANRI.png"
    }
  },
  "bssn": {
    "primary": "#083455",
    "accent": "#fcc51d",
    "logoPalette": [
      {
        "hex": "#083455",
        "pct": 60.3
      },
      {
        "hex": "#fcc51d",
        "pct": 13.1
      },
      {
        "hex": "#987717",
        "pct": 4.6
      },
      {
        "hex": "#348ab6",
        "pct": 4.6
      },
      {
        "hex": "#364b45",
        "pct": 1.7
      }
    ],
    "logoSource": {
      "file": "Seal_of_the_National_Cyber_and_Crypto_Agency_of_the_Republic_Indonesia_(2020_Indonesian_version).png",
      "url": "https://commons.wikimedia.org/wiki/File:Seal_of_the_National_Cyber_and_Crypto_Agency_of_the_Republic_Indonesia_%282020_Indonesian_version%29.png"
    }
  },
  "bpjs-kesehatan": {
    "primary": "#009e3c",
    "accent": "#2b3179",
    "logoPalette": [
      {
        "hex": "#009e3c",
        "pct": 56.5
      },
      {
        "hex": "#2b3179",
        "pct": 41.8
      }
    ],
    "logoSource": {
      "file": "BPJS_Kesehatan_logo.svg",
      "url": "https://commons.wikimedia.org/wiki/File:BPJS_Kesehatan_logo.svg"
    }
  },
  "lkpp": {
    "primary": "#967a4a",
    "accent": "#ed2328",
    "logoPalette": [
      {
        "hex": "#967a4a",
        "pct": 43.0
      },
      {
        "hex": "#ed2328",
        "pct": 30.3
      },
      {
        "hex": "#473a23",
        "pct": 1.6
      }
    ],
    "logoSource": {
      "file": "Lambang_LKPP.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Lambang_LKPP.svg"
    }
  },
  "prov-aceh": {
    "primary": "#008d3b",
    "accent": "#fedb01",
    "logoPalette": [
      {
        "hex": "#008d3b",
        "pct": 43.2
      },
      {
        "hex": "#fedb01",
        "pct": 26.0
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Aceh.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Aceh.svg"
    }
  },
  "prov-sumut": {
    "primary": "#009d54",
    "accent": "#ffc517",
    "logoPalette": [
      {
        "hex": "#009d54",
        "pct": 21.0
      },
      {
        "hex": "#ffc517",
        "pct": 12.9
      },
      {
        "hex": "#75bee9",
        "pct": 12.6
      },
      {
        "hex": "#d9161d",
        "pct": 7.6
      },
      {
        "hex": "#a88203",
        "pct": 4.0
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_North_Sumatra.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_North_Sumatra.svg"
    }
  },
  "prov-sumbar": {
    "primary": "#449a50",
    "accent": "#fa1427",
    "logoPalette": [
      {
        "hex": "#449a50",
        "pct": 53.2
      },
      {
        "hex": "#fa1427",
        "pct": 12.9
      },
      {
        "hex": "#f5f604",
        "pct": 6.2
      },
      {
        "hex": "#040603",
        "pct": 1.5
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_West_Sumatera.png",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_West_Sumatera.png"
    }
  },
  "prov-riau": {
    "primary": "#00ab4e",
    "accent": "#d7a916",
    "logoPalette": [
      {
        "hex": "#00ab4e",
        "pct": 57.2
      },
      {
        "hex": "#d7a916",
        "pct": 14.9
      },
      {
        "hex": "#486b1c",
        "pct": 5.6
      },
      {
        "hex": "#887913",
        "pct": 2.0
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Riau.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Riau.svg"
    }
  },
  "prov-jambi": {
    "primary": "#fef602",
    "accent": "#007cc4",
    "logoPalette": [
      {
        "hex": "#fef602",
        "pct": 42.9
      },
      {
        "hex": "#007cc4",
        "pct": 17.8
      },
      {
        "hex": "#68671c",
        "pct": 6.1
      },
      {
        "hex": "#da251c",
        "pct": 5.5
      }
    ],
    "logoSource": {
      "file": "Logo_Resmi_Provinsi_Jambi.png",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Resmi_Provinsi_Jambi.png"
    }
  },
  "prov-sumsel": {
    "primary": "#50b848",
    "accent": "#eac41e",
    "logoPalette": [
      {
        "hex": "#50b848",
        "pct": 50.1
      },
      {
        "hex": "#eac41e",
        "pct": 17.4
      },
      {
        "hex": "#f7a5a5",
        "pct": 10.0
      },
      {
        "hex": "#5ba8dd",
        "pct": 3.4
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_South_Sumatra.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_South_Sumatra.svg"
    }
  },
  "prov-bengkulu": {
    "primary": "#fbcc00",
    "accent": "#018b46",
    "logoPalette": [
      {
        "hex": "#fbcc00",
        "pct": 31.7
      },
      {
        "hex": "#018b46",
        "pct": 26.7
      },
      {
        "hex": "#00688d",
        "pct": 7.1
      },
      {
        "hex": "#5a9526",
        "pct": 2.4
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Bengkulu.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Bengkulu.svg"
    }
  },
  "prov-lampung": {
    "primary": "#f5c307",
    "accent": "#09a245",
    "logoPalette": [
      {
        "hex": "#f5c307",
        "pct": 23.4
      },
      {
        "hex": "#09a245",
        "pct": 17.6
      },
      {
        "hex": "#1b9ad7",
        "pct": 16.5
      },
      {
        "hex": "#c5151b",
        "pct": 14.0
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Lampung.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Lampung.svg"
    }
  },
  "prov-babel": {
    "primary": "#034ea2",
    "accent": "#a4dbdc",
    "logoPalette": [
      {
        "hex": "#034ea2",
        "pct": 69.4
      },
      {
        "hex": "#a4dbdc",
        "pct": 8.5
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Bangka_Belitung_Islands.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Bangka_Belitung_Islands.svg"
    }
  },
  "prov-kepri": {
    "primary": "#03428b",
    "accent": "#74bc29",
    "logoPalette": [
      {
        "hex": "#03428b",
        "pct": 34.5
      },
      {
        "hex": "#74bc29",
        "pct": 15.5
      },
      {
        "hex": "#fff602",
        "pct": 7.1
      },
      {
        "hex": "#050802",
        "pct": 5.0
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Riau_Islands.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Riau_Islands.svg"
    }
  },
  "prov-jakarta": {
    "primary": "#024ea3",
    "accent": "#fedc00",
    "logoPalette": [
      {
        "hex": "#024ea3",
        "pct": 42.4
      },
      {
        "hex": "#fedc00",
        "pct": 31.0
      },
      {
        "hex": "#0ba846",
        "pct": 4.9
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Jakarta.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Jakarta.svg"
    }
  },
  "prov-jabar": {
    "primary": "#009b4c",
    "accent": "#fff400",
    "logoPalette": [
      {
        "hex": "#009b4c",
        "pct": 36.5
      },
      {
        "hex": "#fff400",
        "pct": 26.2
      },
      {
        "hex": "#00a3ea",
        "pct": 6.9
      },
      {
        "hex": "#3a3416",
        "pct": 6.1
      },
      {
        "hex": "#b7aa07",
        "pct": 3.2
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_West_Java.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_West_Java.svg"
    }
  },
  "prov-jateng": {
    "primary": "#ffd731",
    "accent": "#00a75d",
    "logoPalette": [
      {
        "hex": "#ffd731",
        "pct": 21.6
      },
      {
        "hex": "#00a75d",
        "pct": 17.1
      },
      {
        "hex": "#d3081e",
        "pct": 11.2
      },
      {
        "hex": "#3a87c8",
        "pct": 4.8
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Central_Java.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Central_Java.svg"
    }
  },
  "prov-diy": {
    "primary": "#eb2727",
    "accent": "#ffe500",
    "logoPalette": [
      {
        "hex": "#eb2727",
        "pct": 21.3
      },
      {
        "hex": "#ffe500",
        "pct": 19.4
      },
      {
        "hex": "#b59b2a",
        "pct": 8.6
      },
      {
        "hex": "#080701",
        "pct": 5.0
      },
      {
        "hex": "#675919",
        "pct": 3.0
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Yogyakarta.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Yogyakarta.svg"
    }
  },
  "prov-jatim": {
    "primary": "#00b5ef",
    "accent": "#454239",
    "logoPalette": [
      {
        "hex": "#00b5ef",
        "pct": 34.0
      },
      {
        "hex": "#454239",
        "pct": 12.4
      },
      {
        "hex": "#fef900",
        "pct": 8.7
      },
      {
        "hex": "#02a700",
        "pct": 5.5
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_East_Java.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_East_Java.svg"
    }
  },
  "prov-banten": {
    "primary": "#049558",
    "accent": "#fff300",
    "logoPalette": [
      {
        "hex": "#049558",
        "pct": 32.4
      },
      {
        "hex": "#fff300",
        "pct": 26.2
      },
      {
        "hex": "#292b88",
        "pct": 2.8
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Banten.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Banten.svg"
    }
  },
  "prov-bali": {
    "primary": "#0153a8",
    "accent": "#f4c201",
    "logoPalette": [
      {
        "hex": "#0153a8",
        "pct": 51.3
      },
      {
        "hex": "#f4c201",
        "pct": 22.6
      },
      {
        "hex": "#788a58",
        "pct": 3.4
      },
      {
        "hex": "#03b347",
        "pct": 1.7
      },
      {
        "hex": "#a49d38",
        "pct": 1.5
      }
    ],
    "logoSource": {
      "file": "Official_seal_of_the_Province_of_Bali.png",
      "url": "https://commons.wikimedia.org/wiki/File:Official_seal_of_the_Province_of_Bali.png"
    }
  },
  "prov-ntb": {
    "primary": "#21409a",
    "accent": "#0db14b",
    "logoPalette": [
      {
        "hex": "#21409a",
        "pct": 54.0
      },
      {
        "hex": "#0db14b",
        "pct": 9.4
      },
      {
        "hex": "#6ccff6",
        "pct": 3.8
      },
      {
        "hex": "#eac41e",
        "pct": 2.2
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_West_Nusa_Tenggara.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_West_Nusa_Tenggara.svg"
    }
  },
  "prov-ntt": {
    "primary": "#e72129",
    "accent": "#fff100",
    "logoPalette": [
      {
        "hex": "#e72129",
        "pct": 28.1
      },
      {
        "hex": "#fff100",
        "pct": 24.1
      },
      {
        "hex": "#faa749",
        "pct": 3.4
      },
      {
        "hex": "#96880a",
        "pct": 3.2
      }
    ],
    "logoSource": {
      "file": "Coat_of_Arms_of_East_Nusa_Tenggara_NEW.png",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_Arms_of_East_Nusa_Tenggara_NEW.png"
    }
  },
  "prov-kalbar": {
    "primary": "#6bb56b",
    "accent": "#00a94c",
    "logoPalette": [
      {
        "hex": "#6bb56b",
        "pct": 61.8
      },
      {
        "hex": "#00a94c",
        "pct": 1.8
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_West_Kalimantan.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_West_Kalimantan.svg"
    }
  },
  "prov-kalteng": {
    "primary": "#d30202",
    "accent": "#58ba47",
    "logoPalette": [
      {
        "hex": "#d30202",
        "pct": 28.4
      },
      {
        "hex": "#58ba47",
        "pct": 23.6
      },
      {
        "hex": "#ffe300",
        "pct": 3.8
      },
      {
        "hex": "#3d6c39",
        "pct": 1.9
      },
      {
        "hex": "#060404",
        "pct": 1.8
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Central_Kalimantan.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Central_Kalimantan.svg"
    }
  },
  "prov-kalsel": {
    "primary": "#d9261c",
    "accent": "#e9c21e",
    "logoPalette": [
      {
        "hex": "#d9261c",
        "pct": 32.2
      },
      {
        "hex": "#e9c21e",
        "pct": 20.9
      },
      {
        "hex": "#018002",
        "pct": 20.3
      },
      {
        "hex": "#9e6807",
        "pct": 1.7
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_South_Kalimantan.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_South_Kalimantan.svg"
    }
  },
  "prov-kaltim": {
    "primary": "#00a859",
    "accent": "#f9d935",
    "logoPalette": [
      {
        "hex": "#00a859",
        "pct": 64.8
      },
      {
        "hex": "#f9d935",
        "pct": 12.0
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_East_Kalimantan.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_East_Kalimantan.svg"
    }
  },
  "prov-kaltara": {
    "primary": "#49d8fa",
    "accent": "#010066",
    "logoPalette": [
      {
        "hex": "#49d8fa",
        "pct": 35.4
      },
      {
        "hex": "#010066",
        "pct": 15.2
      },
      {
        "hex": "#fdcb00",
        "pct": 6.2
      },
      {
        "hex": "#42c151",
        "pct": 5.1
      },
      {
        "hex": "#f90302",
        "pct": 3.2
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_North_Kalimantan_(2021_version).svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_North_Kalimantan_%282021_version%29.svg"
    }
  },
  "prov-sulut": {
    "primary": "#34a3dc",
    "accent": "#f35b22",
    "logoPalette": [
      {
        "hex": "#34a3dc",
        "pct": 49.1
      },
      {
        "hex": "#f35b22",
        "pct": 10.3
      },
      {
        "hex": "#e9a609",
        "pct": 1.6
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_North_Sulawesi.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_North_Sulawesi.svg"
    }
  },
  "prov-sulteng": {
    "primary": "#0000cc",
    "accent": "#fed701",
    "logoPalette": [
      {
        "hex": "#0000cc",
        "pct": 27.5
      },
      {
        "hex": "#fed701",
        "pct": 24.3
      },
      {
        "hex": "#217531",
        "pct": 7.5
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Central_Sulawesi.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Central_Sulawesi.svg"
    }
  },
  "prov-sulsel": {
    "primary": "#e8b907",
    "accent": "#009042",
    "logoPalette": [
      {
        "hex": "#e8b907",
        "pct": 17.2
      },
      {
        "hex": "#009042",
        "pct": 11.3
      },
      {
        "hex": "#d81920",
        "pct": 9.9
      },
      {
        "hex": "#0172bc",
        "pct": 3.6
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_South_Sulawesi.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_South_Sulawesi.svg"
    }
  },
  "prov-sultra": {
    "primary": "#fff300",
    "accent": "#00ab4e",
    "logoPalette": [
      {
        "hex": "#fff300",
        "pct": 41.7
      },
      {
        "hex": "#00ab4e",
        "pct": 16.9
      },
      {
        "hex": "#c5371c",
        "pct": 1.6
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Southeast_Sulawesi.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Southeast_Sulawesi.svg"
    }
  },
  "prov-gorontalo": {
    "primary": "#715386",
    "accent": "#fd0101",
    "logoPalette": [
      {
        "hex": "#715386",
        "pct": 58.7
      },
      {
        "hex": "#fd0101",
        "pct": 3.7
      },
      {
        "hex": "#b3acd2",
        "pct": 2.8
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Gorontalo.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Gorontalo.svg"
    }
  },
  "prov-sulbar": {
    "primary": "#ff0101",
    "accent": "#228459",
    "logoPalette": [
      {
        "hex": "#ff0101",
        "pct": 19.8
      },
      {
        "hex": "#228459",
        "pct": 14.2
      },
      {
        "hex": "#eadab7",
        "pct": 9.2
      },
      {
        "hex": "#50adf3",
        "pct": 7.0
      },
      {
        "hex": "#330000",
        "pct": 3.0
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_West_Sulawesi.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_West_Sulawesi.svg"
    }
  },
  "prov-maluku": {
    "primary": "#01ad47",
    "accent": "#cec969",
    "logoPalette": [
      {
        "hex": "#01ad47",
        "pct": 35.3
      },
      {
        "hex": "#cec969",
        "pct": 21.6
      },
      {
        "hex": "#da251d",
        "pct": 20.5
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Maluku.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Maluku.svg"
    }
  },
  "prov-malut": {
    "primary": "#00923f",
    "accent": "#db241c",
    "logoPalette": [
      {
        "hex": "#00923f",
        "pct": 49.2
      },
      {
        "hex": "#db241c",
        "pct": 9.2
      },
      {
        "hex": "#28166f",
        "pct": 5.3
      },
      {
        "hex": "#ebc31d",
        "pct": 5.2
      },
      {
        "hex": "#22c9c1",
        "pct": 4.2
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_North_Maluku.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_North_Maluku.svg"
    }
  },
  "prov-papua": {
    "primary": "#ffd757",
    "accent": "#2857a4",
    "logoPalette": [
      {
        "hex": "#ffd757",
        "pct": 51.5
      },
      {
        "hex": "#2857a4",
        "pct": 15.8
      },
      {
        "hex": "#007745",
        "pct": 6.5
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_Papua_2.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Papua_2.svg"
    }
  },
  "prov-papbar": {
    "primary": "#71cfeb",
    "accent": "#fedd00",
    "logoPalette": [
      {
        "hex": "#71cfeb",
        "pct": 30.6
      },
      {
        "hex": "#fedd00",
        "pct": 17.7
      },
      {
        "hex": "#0db34c",
        "pct": 6.9
      },
      {
        "hex": "#7d7857",
        "pct": 3.6
      },
      {
        "hex": "#070601",
        "pct": 2.4
      }
    ],
    "logoSource": {
      "file": "Coat_of_arms_of_West_Papua.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_West_Papua.svg"
    }
  },
  "prov-papsel": {
    "primary": "#024ca2",
    "accent": "#ec1c25",
    "logoPalette": [
      {
        "hex": "#024ca2",
        "pct": 43.5
      },
      {
        "hex": "#ec1c25",
        "pct": 8.4
      },
      {
        "hex": "#ffe400",
        "pct": 3.8
      },
      {
        "hex": "#0bb34b",
        "pct": 1.6
      },
      {
        "hex": "#b67725",
        "pct": 1.5
      }
    ],
    "logoSource": {
      "file": "Logo_Papua_Selatan.png",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Papua_Selatan.png"
    }
  },
  "prov-papteng": {
    "primary": "#fddb00",
    "accent": "#63bcea",
    "logoPalette": [
      {
        "hex": "#fddb00",
        "pct": 21.0
      },
      {
        "hex": "#63bcea",
        "pct": 16.5
      },
      {
        "hex": "#062b8d",
        "pct": 9.3
      },
      {
        "hex": "#0bae4c",
        "pct": 8.4
      },
      {
        "hex": "#d50202",
        "pct": 6.4
      }
    ],
    "logoSource": {
      "file": "Lambang_Papua_Tengah.png",
      "url": "https://commons.wikimedia.org/wiki/File:Lambang_Papua_Tengah.png"
    }
  },
  "prov-pappeg": {
    "primary": "#008efe",
    "accent": "#fff301",
    "logoPalette": [
      {
        "hex": "#008efe",
        "pct": 37.1
      },
      {
        "hex": "#fff301",
        "pct": 20.8
      },
      {
        "hex": "#038916",
        "pct": 10.0
      },
      {
        "hex": "#4b4700",
        "pct": 6.1
      }
    ],
    "logoSource": {
      "file": "Lambang_Papua_Pegunungan.svg",
      "url": "https://commons.wikimedia.org/wiki/File:Lambang_Papua_Pegunungan.svg"
    }
  },
  "prov-papbarda": {
    "primary": "#35a2db",
    "accent": "#015b15",
    "logoPalette": [
      {
        "hex": "#35a2db",
        "pct": 25.3
      },
      {
        "hex": "#015b15",
        "pct": 14.7
      },
      {
        "hex": "#e51d24",
        "pct": 10.5
      },
      {
        "hex": "#fecc02",
        "pct": 5.8
      },
      {
        "hex": "#040304",
        "pct": 1.6
      }
    ],
    "logoSource": {
      "file": "Logo_Papua_Barat_Daya1.png",
      "url": "https://commons.wikimedia.org/wiki/File:Logo_Papua_Barat_Daya1.png"
    }
  },
  "kampus-ui": {
    "primary": "#fddd04",
    "accent": "#18181b",
    "logoPalette": [
      {
        "hex": "#fddd04",
        "pct": 84.4
      }
    ],
    "logoSource": {
      "file": "Universitas_Indonesia_logo.svg",
      "url": "https://id.wikipedia.org/wiki/File:Universitas_Indonesia_logo.svg"
    }
  },
  "kampus-itb": {
    "primary": "#0d62af",
    "accent": "#18181b",
    "logoPalette": [
      {
        "hex": "#0d62af",
        "pct": 100.0
      }
    ],
    "logoSource": {
      "file": "ITB_Logo_with_Name_Style.svg",
      "url": "https://id.wikipedia.org/wiki/File:ITB_Logo_with_Name_Style.svg"
    }
  },
  "kampus-ugm": {
    "primary": "#d5c9a7",
    "accent": "#873827",
    "logoPalette": [
      {
        "hex": "#d5c9a7",
        "pct": 34.7
      },
      {
        "hex": "#873827",
        "pct": 3.1
      }
    ],
    "logoSource": {
      "file": "Emblem_of_Universitas_Gadjah_Mada.svg",
      "url": "https://id.wikipedia.org/wiki/File:Emblem_of_Universitas_Gadjah_Mada.svg"
    }
  }
};
