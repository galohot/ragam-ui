#!/usr/bin/env python3
"""
Extract authentic color palettes from official public Indonesian K/L/P/D logos
hosted on Wikipedia / Wikimedia Commons (via public MediaWiki API).

Does NOT store or redistribute any emblem artwork files in the repo —
only outputs mathematically extracted hex palettes, coverage percentages,
and Wikimedia source file attribution to `scripts/extracted-palettes.json`.
"""

import io
import json
import math
import time
import urllib.parse
import urllib.request
from collections import defaultdict
from pathlib import Path
from PIL import Image

UA = "RagamUI-PaletteExtractor/0.1 (https://staging.ragam-ui.pages.dev; MIT OSS)"

# Exact Indonesian Wikipedia page titles for official emblems/logos
ENTITIES = [
    # Kementerian (30)
    ("kemendagri", "Kementerian Dalam Negeri Republik Indonesia", None),
    ("kemenkeu", "Kementerian Keuangan Republik Indonesia", None),
    ("kemenkes", "Kementerian Kesehatan Republik Indonesia", None),
    ("kemendikdasmen", "Kementerian Pendidikan Dasar dan Menengah Republik Indonesia", "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Republik Indonesia"),
    ("kemdiktisaintek", "Kementerian Pendidikan Tinggi, Sains, dan Teknologi Republik Indonesia", "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Republik Indonesia"),
    ("kemenkomdigi", "Kementerian Komunikasi dan Digital Republik Indonesia", "Kementerian Komunikasi dan Informatika Republik Indonesia"),
    ("kemenkum", "Kementerian Hukum Republik Indonesia", "Kementerian Hukum dan Hak Asasi Manusia Republik Indonesia"),
    ("kemenimipas", "Kementerian Imigrasi dan Pemasyarakatan Republik Indonesia", "Direktorat Jenderal Imigrasi"),
    ("kemenhub", "Kementerian Perhubungan Republik Indonesia", None),
    ("kemenlu", "Kementerian Luar Negeri Republik Indonesia", None),
    ("kemenhan", "Kementerian Pertahanan Republik Indonesia", None),
    ("kementan", "Kementerian Pertanian Republik Indonesia", None),
    ("kemenperin", "Kementerian Perindustrian Republik Indonesia", None),
    ("kemendag", "Kementerian Perdagangan Republik Indonesia", None),
    ("kemenpar", "Kementerian Pariwisata Republik Indonesia", "Kementerian Pariwisata dan Ekonomi Kreatif Republik Indonesia"),
    ("kemenekraf", "Kementerian Ekonomi Kreatif Republik Indonesia", "Kementerian Pariwisata dan Ekonomi Kreatif Republik Indonesia"),
    ("kemenaker", "Kementerian Ketenagakerjaan Republik Indonesia", None),
    ("kemensos", "Kementerian Sosial Republik Indonesia", None),
    ("kemenag", "Kementerian Agama Republik Indonesia", None),
    ("kemenpu", "Kementerian Pekerjaan Umum Republik Indonesia", "Kementerian Pekerjaan Umum dan Perumahan Rakyat Republik Indonesia"),
    ("kemenlh", "Kementerian Lingkungan Hidup Republik Indonesia", "Kementerian Lingkungan Hidup dan Kehutanan Republik Indonesia"),
    ("kemenhut", "Kementerian Kehutanan Republik Indonesia", "Kementerian Lingkungan Hidup dan Kehutanan Republik Indonesia"),
    ("kemenesdm", "Kementerian Energi dan Sumber Daya Mineral Republik Indonesia", None),
    ("bappenas", "Kementerian Perencanaan Pembangunan Nasional Republik Indonesia", None),
    ("kemenpanrb", "Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi Republik Indonesia", None),
    ("kemenbumn", "Kementerian Badan Usaha Milik Negara Republik Indonesia", None),
    ("kemenpora", "Kementerian Pemuda dan Olahraga Republik Indonesia", None),
    ("kemenkkp", "Kementerian Kelautan dan Perikanan Republik Indonesia", None),
    ("kemenatr", "Kementerian Agraria dan Tata Ruang Republik Indonesia", None),
    ("kemendes", "Kementerian Desa dan Pembangunan Daerah Tertinggal Republik Indonesia", "Kementerian Desa, Pembangunan Daerah Tertinggal, dan Transmigrasi Republik Indonesia"),
    # Lembaga (14)
    ("bps", "Badan Pusat Statistik", None),
    ("bkn", "Badan Kepegawaian Negara", None),
    ("bmkg", "Badan Meteorologi, Klimatologi, dan Geofisika", None),
    ("brin", "Badan Riset dan Inovasi Nasional", None),
    ("bpom", "Badan Pengawas Obat dan Makanan", None),
    ("bnpb", "Badan Nasional Penanggulangan Bencana", None),
    ("kpk", "Komisi Pemberantasan Korupsi Republik Indonesia", None),
    ("ojk", "Otoritas Jasa Keuangan", None),
    ("bi", "Bank Indonesia", None),
    ("kpu", "Komisi Pemilihan Umum Republik Indonesia", None),
    ("anri", "Arsip Nasional Republik Indonesia", None),
    ("bssn", "Badan Siber dan Sandi Negara", None),
    ("bpjs-kesehatan", "BPJS Kesehatan", None),
    ("lkpp", "Lembaga Kebijakan Pengadaan Barang/Jasa Pemerintah", None),
    # 38 Provinsi (Coat of Arms / Lambang Provinsi on id.wikipedia.org)
    ("prov-aceh", "Lambang Aceh", "Aceh"),
    ("prov-sumut", "Lambang Sumatera Utara", "Sumatera Utara"),
    ("prov-sumbar", "Lambang Sumatera Barat", "Sumatera Barat"),
    ("prov-riau", "Lambang Riau", "Riau"),
    ("prov-jambi", "Lambang Jambi", "Jambi"),
    ("prov-sumsel", "Lambang Sumatera Selatan", "Sumatera Selatan"),
    ("prov-bengkulu", "Lambang Bengkulu", "Bengkulu"),
    ("prov-lampung", "Lambang Lampung", "Lampung"),
    ("prov-babel", "Lambang Kepulauan Bangka Belitung", "Kepulauan Bangka Belitung"),
    ("prov-kepri", "Lambang Kepulauan Riau", "Kepulauan Riau"),
    ("prov-jakarta", "Lambang Daerah Khusus Ibukota Jakarta", "Daerah Khusus Ibukota Jakarta"),
    ("prov-jabar", "Lambang Jawa Barat", "Jawa Barat"),
    ("prov-jateng", "Lambang Jawa Tengah", "Jawa Tengah"),
    ("prov-diy", "Lambang Daerah Istimewa Yogyakarta", "Daerah Istimewa Yogyakarta"),
    ("prov-jatim", "Lambang Jawa Timur", "Jawa Timur"),
    ("prov-banten", "Lambang Banten", "Banten"),
    ("prov-bali", "Lambang Bali", "Bali"),
    ("prov-ntb", "Lambang Nusa Tenggara Barat", "Nusa Tenggara Barat"),
    ("prov-ntt", "Lambang Nusa Tenggara Timur", "Nusa Tenggara Timur"),
    ("prov-kalbar", "Lambang Kalimantan Barat", "Kalimantan Barat"),
    ("prov-kalteng", "Lambang Kalimantan Tengah", "Kalimantan Tengah"),
    ("prov-kalsel", "Lambang Kalimantan Selatan", "Kalimantan Selatan"),
    ("prov-kaltim", "Lambang Kalimantan Timur", "Kalimantan Timur"),
    ("prov-kaltara", "Lambang Kalimantan Utara", "Kalimantan Utara"),
    ("prov-sulut", "Lambang Sulawesi Utara", "Sulawesi Utara"),
    ("prov-sulteng", "Lambang Sulawesi Tengah", "Sulawesi Tengah"),
    ("prov-sulsel", "Lambang Sulawesi Selatan", "Sulawesi Selatan"),
    ("prov-sultra", "Lambang Sulawesi Tenggara", "Sulawesi Tenggara"),
    ("prov-gorontalo", "Lambang Gorontalo", "Gorontalo"),
    ("prov-sulbar", "Lambang Sulawesi Barat", "Sulawesi Barat"),
    ("prov-maluku", "Lambang Maluku", "Maluku"),
    ("prov-malut", "Lambang Maluku Utara", "Maluku Utara"),
    ("prov-papua", "Lambang Papua", "Papua"),
    ("prov-papbar", "Lambang Papua Barat", "Papua Barat"),
    ("prov-papsel", "Lambang Papua Selatan", "Papua Selatan"),
    ("prov-papteng", "Lambang Papua Tengah", "Papua Tengah"),
    ("prov-pappeg", "Lambang Papua Pegunungan", "Papua Pegunungan"),
    ("prov-papbarda", "Lambang Papua Barat Daya", "Papua Barat Daya"),
    # Campuses & Ecosystem
    ("kampus-ui", "Universitas Indonesia", None),
    ("kampus-itb", "Institut Teknologi Bandung", None),
    ("kampus-ugm", "Universitas Gadjah Mada", None),
]


def http_get_json(url: str) -> dict:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def http_get_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read()


def find_logo_filename(page_title: str) -> str | None:
    # Step 1: get pageimages + raw wikitext infobox image
    params = urllib.parse.urlencode({
        "action": "query",
        "titles": page_title,
        "redirects": 1,
        "prop": "pageimages|revisions",
        "pithumbsize": 160,
        "rvprop": "content",
        "rvslots": "main",
        "rvsection": 0,
        "format": "json",
    })
    url = f"https://id.wikipedia.org/w/api.php?{params}"
    try:
        data = http_get_json(url)
    except Exception:
        return None

    pages = data.get("query", {}).get("pages", {})
    for pid, p in pages.items():
        if int(pid) < 0:
            continue
        # Parse infobox wikitext for explicit logo/lambang/seal/emblem file first!
        revs = p.get("revisions", [])
        if revs:
            wikitext = revs[0].get("slots", {}).get("main", {}).get("*", "")
            import re
            # Prioritize logo/lambang/seal/coat of arms params in infobox
            patterns = [
                r"(?:logo|lambang|seal|image_seal|berkas|gambar|image)\s*=\s*(?:\[\[(?:Berkas|File|Image):)?([^|\n\]\}]+?\.(?:svg|png))",
                r"(?:Berkas|File|Image):([^|\n\]\}]+?(?:Logo|Lambang|Seal|Coat_of_arms|Emblem|Insignia)[^|\n\]\}]*?\.(?:svg|png))",
                r"(?:Berkas|File|Image):([^|\n\]\}]+?\.(?:svg|png))",
            ]
            for pat in patterns:
                for m in re.finditer(pat, wikitext, re.IGNORECASE):
                    cand = m.group(1).strip()
                    low = cand.lower()
                    if any(skip in low for skip in ["flag_of_indonesia", "locator", "map", "peta", "bendera", "gedung", "kantor", "menteri", "gubernur", "foto"]):
                        continue
                    return cand.replace(" ", "_")
        # Fallback to pageimage
        pi = p.get("pageimage")
        if pi and not any(skip in pi.lower() for skip in ["flag_of_indonesia", "locator", "map"]):
            return pi
    return None


def get_thumb_url(filename: str) -> tuple[str | None, str | None]:
    # Query Wikimedia Commons first, then id.wikipedia.org
    for host in ["commons.wikimedia.org", "id.wikipedia.org"]:
        params = urllib.parse.urlencode({
            "action": "query",
            "titles": f"File:{filename}",
            "prop": "imageinfo",
            "iiprop": "url",
            "iiurlwidth": 200,
            "format": "json",
        })
        try:
            data = http_get_json(f"https://{host}/w/api.php?{params}")
            pages = data.get("query", {}).get("pages", {})
            for pid, p in pages.items():
                ii = p.get("imageinfo")
                if ii:
                    info = ii[0]
                    return info.get("thumburl") or info.get("url"), f"https://{host}/wiki/File:{urllib.parse.quote(filename)}"
        except Exception:
            continue
    return None, None


def rgb_to_hsv(r: int, g: int, b: int):
    rf, gf, bf = r / 255.0, g / 255.0, b / 255.0
    mx, mn = max(rf, gf, bf), min(rf, gf, bf)
    d = mx - mn
    if d == 0:
        h = 0.0
    elif mx == rf:
        h = (60 * (((gf - bf) / d) % 6))
    elif mx == gf:
        h = (60 * (((bf - rf) / d) + 2))
    else:
        h = (60 * (((rf - gf) / d) + 4))
    s = 0.0 if mx == 0 else d / mx
    v = mx
    return h, s, v


def hue_dist(h1: float, h2: float) -> float:
    d = abs(h1 - h2) % 360.0
    return 360.0 - d if d > 180.0 else d


def extract_colors_from_image_bytes(img_bytes: bytes) -> dict:
    img = Image.open(io.BytesIO(img_bytes)).convert("RGBA")
    img.thumbnail((160, 160))
    pixels = list(img.getdata())

    buckets = defaultdict(lambda: [0, 0, 0, 0])  # rSum, gSum, bSum, count
    chromatic_total = 0

    for r, g, b, a in pixels:
        if a < 160:
            continue
        h, s, v = rgb_to_hsv(r, g, b)
        # Skip white/near-white background & pure black ink outlines
        if v > 0.94 and s < 0.08:
            continue
        if v < 0.12 and s < 0.25:
            continue
        # Quantize into 16x16x16 bins
        key = (r >> 4, g >> 4, b >> 4)
        bkt = buckets[key]
        bkt[0] += r
        bkt[1] += g
        bkt[2] += b
        bkt[3] += 1
        chromatic_total += 1

    if chromatic_total == 0:
        return {"primary": "#18181b", "accent": "#b45309", "palette": []}

    # Convert buckets to average hex and merge visually close buckets
    raw_clusters = []
    for r_sum, g_sum, b_sum, cnt in buckets.values():
        r = round(r_sum / cnt)
        g = round(g_sum / cnt)
        b = round(b_sum / cnt)
        h, s, v = rgb_to_hsv(r, g, b)
        pct = cnt / chromatic_total
        # Ignore tiny anti-aliasing specks (<0.5% of non-bg pixels)
        if pct < 0.005:
            continue
        raw_clusters.append({
            "r": r, "g": g, "b": b,
            "hex": f"#{r:02x}{g:02x}{b:02x}",
            "h": h, "s": s, "v": v,
            "cnt": cnt, "pct": pct,
        })

    # Sort by pixel count (true visual dominance in the logo!)
    raw_clusters.sort(key=lambda c: c["cnt"], reverse=True)

    # Merge clusters with close hue+value so anti-aliased shades collapse cleanly
    merged = []
    for cl in raw_clusters:
        matched = False
        for m in merged:
            # Color distance in RGB
            dist = math.sqrt((cl["r"] - m["r"]) ** 2 + (cl["g"] - m["g"]) ** 2 + (cl["b"] - m["b"]) ** 2)
            same_hue = cl["s"] > 0.15 and m["s"] > 0.15 and hue_dist(cl["h"], m["h"]) < 24 and abs(cl["v"] - m["v"]) < 0.28
            if dist < 44 or same_hue:
                # Absorb weight into dominant cluster
                m["cnt"] += cl["cnt"]
                m["pct"] = m["cnt"] / chromatic_total
                matched = True
                break
        if not matched:
            merged.append(dict(cl))

    merged.sort(key=lambda c: c["cnt"], reverse=True)

    # Filter out low-saturation gray anti-aliasing if chromatic colors exist
    chromatic = [c for c in merged if c["s"] >= 0.16 and c["pct"] >= 0.015]
    pool = chromatic if chromatic else merged

    top5 = [
        {"hex": c["hex"], "pct": round(c["pct"] * 100, 1)}
        for c in pool[:5]
    ]

    # Pick primary: most dominant chromatic brand color (preferring colors with >= 8% coverage;
    # if #1 is bright yellow/gold with huge area and #2 is strong blue/red/green with >= 18%, still keep true dominant!)
    primary = pool[0]["hex"]
    # Pick accent: next distinct hue (>= 28 deg apart)
    p_h = pool[0]["h"]
    accent = None
    for cand in pool[1:]:
        if hue_dist(cand["h"], p_h) >= 28:
            accent = cand["hex"]
            break
    if not accent:
        accent = pool[1]["hex"] if len(pool) > 1 else pool[0]["hex"]

    return {
        "primary": primary,
        "accent": accent,
        "palette": top5,
    }


def main():
    out_path = Path("/home/omarchy/dev/solo/ragam-ui/scripts/extracted-palettes.json")
    results = {}

    for idx, (tid, title, fallback) in enumerate(ENTITIES, 1):
        fname = find_logo_filename(title)
        if not fname and fallback:
            fname = find_logo_filename(fallback)
        if not fname:
            print(f"[{idx:02d}/{len(ENTITIES)}] MISS  {tid:16s} ({title})")
            continue

        thumb_url, source_page = get_thumb_url(fname)
        if not thumb_url:
            print(f"[{idx:02d}/{len(ENTITIES)}] NOURL {tid:16s} ({fname})")
            continue

        try:
            img_bytes = http_get_bytes(thumb_url)
            extracted = extract_colors_from_image_bytes(img_bytes)
            results[tid] = {
                "file": fname,
                "sourceUrl": source_page,
                "primary": extracted["primary"],
                "accent": extracted["accent"],
                "palette": extracted["palette"],
            }
            swatches = " ".join(f"{p['hex']}({p['pct']}%)" for p in extracted["palette"][:4])
            print(f"[{idx:02d}/{len(ENTITIES)}] OK    {tid:16s} -> P:{extracted['primary']} A:{extracted['accent']} | {swatches} | {fname}")
        except Exception as e:
            print(f"[{idx:02d}/{len(ENTITIES)}] ERR   {tid:16s} ({fname}): {e}")
        time.sleep(0.12)

    out_path.write_text(json.dumps(results, indent=2) + "\n", encoding="utf-8")
    print(f"\nDone! Extracted {len(results)}/{len(ENTITIES)} official logo palettes to {out_path}")


if __name__ == "__main__":
    main()
