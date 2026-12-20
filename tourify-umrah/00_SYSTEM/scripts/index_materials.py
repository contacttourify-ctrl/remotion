#!/usr/bin/env python3
"""Index every file in the Umrah folder without modifying anything.

Usage:
  python3 index_materials.py <path-to-عمرة-folder> [--out <dir>]

Writes INDEX.md and index.csv (in --out, default: 00_SYSTEM next to this script)
with: path, section, type, size, duration, resolution, aspect, fps, audio,
and whether the file is new since the previous index run.
Requires ffprobe for media details (optional: works without it).
"""
import csv
import json
import shutil
import subprocess
import sys
from datetime import datetime
from pathlib import Path

VIDEO = {".mp4", ".mov", ".m4v", ".webm", ".mkv", ".avi"}
AUDIO = {".mp3", ".wav", ".m4a", ".aac", ".ogg", ".opus", ".flac"}
IMAGE = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".gif", ".svg"}
DOC = {".pdf", ".docx", ".doc", ".txt", ".md", ".xlsx", ".csv", ".pptx"}

SECTION_ROLE = {
    "01": "Reel مرجعي (للتحليل والاستلهام)",
    "02": "لقطة حقيقية (قابلة للاستعمال في المونتاج)",
    "03": "تعليق صوتي (أساس الفيديو)",
    "04": "دراسة سوق / مثال منافس",
    "05": "سكريبت / هوك",
    "06": "مادة Higgsfield",
    "07": "محتوى نهائي",
    "08": "بيانات أداء",
    "09": "عرض عمرة معتمد (مصدر الأسعار والتواريخ)",
    "10": "هوية بصرية",
}


def kind(p: Path) -> str:
    e = p.suffix.lower()
    if e in VIDEO:
        return "video"
    if e in AUDIO:
        return "audio"
    if e in IMAGE:
        return "image"
    if e in DOC:
        return "document"
    return "other"


def probe(p: Path) -> dict:
    if not shutil.which("ffprobe"):
        return {}
    try:
        out = subprocess.run(
            ["ffprobe", "-v", "error", "-print_format", "json",
             "-show_format", "-show_streams", str(p)],
            capture_output=True, text=True, timeout=60, check=True,
        ).stdout
        data = json.loads(out)
    except Exception:
        return {}
    info = {}
    fmt = data.get("format", {})
    if fmt.get("duration"):
        info["duration_s"] = round(float(fmt["duration"]), 2)
    for s in data.get("streams", []):
        if s.get("codec_type") == "video" and "width" not in info:
            w, h = s.get("width"), s.get("height")
            rot = 0
            for sd in s.get("side_data_list", []) or []:
                rot = abs(int(sd.get("rotation", 0) or 0))
            if rot in (90, 270):
                w, h = h, w
            info["width"], info["height"] = w, h
            if w and h:
                r = w / h
                info["aspect"] = ("9:16" if abs(r - 9 / 16) < 0.03 else
                                  "4:5" if abs(r - 0.8) < 0.03 else
                                  "1:1" if abs(r - 1) < 0.03 else
                                  "16:9" if abs(r - 16 / 9) < 0.03 else f"{r:.2f}")
            fr = s.get("avg_frame_rate", "0/0")
            try:
                n, d = fr.split("/")
                info["fps"] = round(int(n) / int(d), 2) if int(d) else ""
            except ValueError:
                pass
        if s.get("codec_type") == "audio":
            info["has_audio"] = "yes"
    return info


def section_of(rel: Path) -> str:
    top = rel.parts[0] if len(rel.parts) > 1 else ""
    return top[:2] if top[:2].isdigit() else ""


def main() -> None:
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        sys.exit(1)
    root = Path(args[0]).resolve()
    out = Path(__file__).resolve().parent.parent
    if "--out" in args:
        out = Path(args[args.index("--out") + 1]).resolve()
    out.mkdir(parents=True, exist_ok=True)

    prev = set()
    csv_path = out / "index.csv"
    if csv_path.exists():
        with csv_path.open(encoding="utf-8") as f:
            prev = {r["path"] for r in csv.DictReader(f)}

    rows = []
    for p in sorted(root.rglob("*")):
        if not p.is_file() or p.name.startswith(".") or p.name == "README.md":
            continue
        if out in p.parents:
            continue
        rel = p.relative_to(root)
        sec = section_of(rel)
        r = {
            "path": str(rel), "section": sec,
            "role": SECTION_ROLE.get(sec, "غير مصنف — يحتاج نقل إلى القسم المناسب"),
            "type": kind(p), "size_mb": round(p.stat().st_size / 1e6, 2),
            "duration_s": "", "width": "", "height": "", "aspect": "",
            "fps": "", "has_audio": "",
            "new": "yes" if str(rel) not in prev else "",
            "notes": "",
        }
        if r["type"] in ("video", "audio", "image"):
            r.update({k: v for k, v in probe(p).items() if k in r})
        if r["type"] == "video" and r["aspect"] and r["aspect"] != "9:16" and sec in ("02", "07"):
            r["notes"] = "ليست 9:16 — تحتاج Reframe/قص"
        rows.append(r)

    fields = list(rows[0].keys()) if rows else ["path"]
    with csv_path.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        w.writerows(rows)

    lines = [f"# فهرس مواد عمرة – TOURIFY",
             "", f"آخر تحديث: {datetime.now():%Y-%m-%d %H:%M} — المصدر: `{root}`", "",
             f"إجمالي الملفات: {len(rows)} — جديدة منذ آخر فهرسة: {sum(1 for r in rows if r['new'])}", ""]
    for t in ("video", "audio", "image", "document", "other"):
        n = sum(1 for r in rows if r["type"] == t)
        tot = sum(float(r["duration_s"] or 0) for r in rows if r["type"] == t)
        lines.append(f"- {t}: {n}" + (f" (المدة الكلية {tot:.0f} ث)" if tot else ""))
    lines += ["", "| الملف | القسم/الوظيفة | النوع | المدة | الأبعاد | جديد | ملاحظات |",
              "|---|---|---|---|---|---|---|"]
    for r in rows:
        dim = f"{r['width']}×{r['height']} ({r['aspect']})" if r["width"] else ""
        lines.append(f"| {r['path']} | {r['role']} | {r['type']} | {r['duration_s']} | {dim} | {r['new']} | {r['notes']} |")
    (out / "INDEX.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Indexed {len(rows)} files -> {out / 'INDEX.md'}")


if __name__ == "__main__":
    main()
