#!/usr/bin/env python3
"""Build data/syllabus.js from the teacher's syllabus workbook.

Usage: python3 tools/build_syllabus.py path/to/Syllabus_VSTEP_21_unit.xlsx

Only student-facing content goes to the web:
- items marked ✔ (available) are published; lines marked ✎ (still to write) are left out;
- a writing type marked ◆ (proposal awaiting approval) is published flagged "planned"
  (t1Planned / t2Planned); prompts marked ◆ are left out;
- the internal sheets (lesson-writing progress, sources) and tuition are not published.
"""
import json, re, sys, pathlib
import openpyxl

MARKS = "✔✎◆◐"
ROOT = pathlib.Path(__file__).resolve().parent.parent
LESSONS = {  # unit -> lesson file on the site
    1: "units/unit-01-personality.html", 2: "units/unit-02-appearance.html",
    3: "units/unit-03-actions.html", 4: "units/unit-04-relationships.html",
    5: "units/unit-05-homes-and-buildings.html",
}

def clean(s):
    s = re.sub(f"[{MARKS}]", "", s or "")
    return re.sub(r"[ \t]+", " ", s).strip(" ·\t")

def lines(cell):
    return [l for l in (cell or "").split("\n") if l.strip()]

def split_top(text, sep):
    """Split on sep only outside parentheses."""
    out, buf, depth = [], "", 0
    for ch in text:
        depth += ch == "("
        depth -= ch == ")"
        if ch == sep and depth == 0:
            out.append(buf.strip()); buf = ""
        else:
            buf += ch
    return [x for x in out + [buf.strip()] if x]

def rows(ws):
    return [list(r) for r in ws.iter_rows(values_only=True) if any(c is not None for c in r)]

def main(path):
    wb = openpyxl.load_workbook(path, data_only=True)

    ov = {r[1]: r[2] for r in rows(wb["Tổng quan"]) if r[1] and r[2] is not None}
    want = ["Số unit", "Số buổi / unit", "Số buổi / tuần", "Số phút / buổi", "Giờ tự học sau mỗi buổi",
            "Tổng số buổi", "Số tuần", "Giờ trên lớp", "Giờ tự học", "Tổng giờ học"]
    overview = {k: ov[k] for k in want}

    ovr = rows(wb["Tổng quan"])
    i = next(n for n, r in enumerate(ovr) if r[1] == "Tab")
    frame = []
    for r in ovr[i + 1:]:
        if r[1] in ("Vocabulary", "Grammar", "Listening", "Speaking", "Reading", "Writing", "Unit Test"):
            frame.append({"tab": r[1], "count": r[2], "desc": r[6]})
    stages = []
    for r in ovr:
        if isinstance(r[1], str) and r[1].startswith("GĐ") and r[2]:
            stages.append({"name": r[1], "units": r[2], "topics": r[6]})

    plan = [r for r in rows(wb["Kế hoạch từng buổi"]) if isinstance(r[0], int)]
    sessions = []
    for k in (1, 2, 3):
        r = next(x for x in plan if x[5] == f"Buổi {k}")
        sessions.append({"name": f"Buổi {k}", "tabs": r[6],
                         "flow": split_top(r[7], "→"),
                         "homework": split_top(r[8], "·")})
    schedule = [{"s": r[0], "w": r[1], "u": int(r[3][1:]), "b": r[5]} for r in plan]

    gw = {r[0]: r for r in rows(wb["Ngữ pháp & Viết"]) if isinstance(r[0], str) and re.fullmatch(r"U\d+", r[0])}
    done = {r[0]: r[9] == 7 for r in rows(wb["Tiến độ soạn bài"]) if isinstance(r[0], str) and r[0].startswith("U")}

    vocab = {}
    for r in rows(wb["Từ vựng 21 unit"])[2:]:
        vocab.setdefault(r[0], {}).setdefault(r[2], []).append(
            {"w": r[4], "pos": r[5], "vi": r[6], "ex": r[7]})

    units = []
    for r in rows(wb["Syllabus 21 unit"]):
        if not (isinstance(r[1], str) and re.fullmatch(r"U\d+", r[1])):
            continue
        u, n = r[1], int(r[1][1:])
        en, vi = (r[2].split("\n") + [""])[:2]
        g = gw[u]
        full = done.get(u, False)
        t1type, t2type = clean(g[4]), clean(g[5])
        sub = next((clean(l)[1:-1] for l in lines(r[5]) if l.strip().startswith("(")), "")
        d = {"n": n, "stage": r[0], "en": en.strip(), "vi": vi.strip(), "goal": r[3],
             "grammar": clean(g[2]), "grammarEn": sub, "review": clean(g[3]),
             "task1": t1type, "task2": t2type,
             "t1Planned": "◆" in (g[4] or ""), "t2Planned": "◆" in (g[5] or ""), "sessions": r[11], "ready": full,
             "lesson": LESSONS.get(n), "vocab": vocab[u]}
        if full:
            d["listening"] = [clean(l) for l in lines(r[6])]
            d["speaking"] = [clean(l) for l in lines(r[7])]
            d["reading"] = [clean(l) for l in lines(r[8]) if "Passage" in l]
            d["writing"] = [clean(l) for l in lines(r[9])]
        else:
            m = re.search(r"Passage 1 · (.*?) \(", r[8] or "")
            d["reading"] = [f"Passage 1 · {m.group(1)}"] if m else []
            sp = [l for l in lines(r[7]) if l.startswith("✔")]
            d["speaking"] = []
            for l in sp:
                m = re.match(r"✔ Part (\d) · .*?file gốc: (.*)", l)
                if m:
                    d["speaking"].append(f"Part {m.group(1)} · " + re.sub(r"\s*◆.*$", "", m.group(2)).strip())
            d["writing"] = []
            for l in lines(r[9]):
                if not l.startswith("Task 1") or "◆" in l or "✔" not in l:
                    continue
                body = clean(l[len("Task 1 · "):])
                if body.startswith(t1type):
                    body = body[len(t1type):].strip(" ·")
                d["writing"].append(f"Task 1 · {t1type} · {body}")
        units.append(d)

    out = {"overview": overview, "frame": frame, "stages": stages, "sessions": sessions,
           "schedule": schedule, "units": units}
    # a .js file (not .json) so syllabus.html also works when opened straight from disk
    dest = ROOT / "data" / "syllabus.js"
    dest.parent.mkdir(exist_ok=True)
    dest.write_text("// Generated by tools/build_syllabus.py from the syllabus workbook. Do not edit by hand.\n"
                    "window.SYLLABUS=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"wrote {dest} · {len(units)} units · {sum(len(s) for u in units for s in u['vocab'].values())} words")

if __name__ == "__main__":
    main(sys.argv[1])
