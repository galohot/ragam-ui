import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export interface RegistryLibItem {
  name: string;
  title: string;
  description: string;
  dependencies: string[];
  files: {
    path: string;
    content: string;
  }[];
}

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadIdUtilsSource(): string {
  const candidates = [
    resolve(__dirname, "../id-utils.ts"),
    resolve(__dirname, "../../src/id-utils.ts"),
  ];
  for (const p of candidates) {
    try {
      return readFileSync(p, "utf8");
    } catch {
      continue;
    }
  }
  throw new Error("Could not locate packages/registry/src/id-utils.ts");
}

export function getRegistryLibs(): RegistryLibItem[] {
  return [
    {
      name: "utils",
      title: "Class Name Utility (cn)",
      description: "Tailwind CSS v4 class merging helper using clsx and tailwind-merge.",
      dependencies: ["clsx", "tailwind-merge"],
      files: [
        {
          path: "lib/utils.ts",
          content: `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`,
        },
      ],
    },
    {
      name: "id-utils",
      title: "Indonesian Domain Utilities",
      description:
        "Zero-dependency Indonesian parsers and datasets: NIK (38 provinces + female +40 rule), 18-digit ASN NIP, 15/16-digit NPWP, Rupiah & Terbilang, +62 phone normalization, ANRI Nomor Surat, 2026 Hari Libur Nasional, and 38-province Wilayah.",
      dependencies: [],
      files: [
        {
          path: "lib/ragam-id.ts",
          content: loadIdUtilsSource(),
        },
      ],
    },
  ];
}
