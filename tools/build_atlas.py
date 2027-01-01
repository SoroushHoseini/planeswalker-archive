"""Regenerate the website and AI atlas views from atlas/planes.json."""
import json
from pathlib import Path
root = Path(__file__).resolve().parents[1] / "atlas"
data = json.loads((root / "planes.json").read_text(encoding="utf-8"))
labels = [["origin","Origin / provenance"],["type","Plane type"],["disposition","Conditions"],["geometry","Geometry & environment"],["peoples","Peoples & societies"],["places","Places & institutions"],["magic_travel","Magic, authority & travel"],["identity","Distinctive identity / open questions"]]
planes = data["planes"]
assert len(planes) == data["count"] + 1 and planes[-1]["id"] == "meridian-estate"
assert len({p["id"] for p in planes}) == len(planes)
assert all(p["name"] and all(p[k] for k, _ in labels) for p in planes)
(root / "planes-data.js").write_text("window.PLANE_ATLAS=" + json.dumps(data, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
blocks = []
for i, p in enumerate(planes):
    number = "BONUS" if i == data["count"] else f"{i+1:02}"
    blocks.append("="*78 + "\n" + number + ". " + p["name"] + "\n" + "="*78 + "\n" + "\n\n".join(label + ": " + p[k] for k, label in labels))
plain = data["title"].upper() + " — V" + data["version"] + "\n\n" + data["notice"] + "\n\n" + "\n\n".join(blocks) + "\n\nSETTING INSPIRATIONS\n" + "\n".join(s["title"] + ": " + s["url"] for s in data["sources"]) + "\n"
(root / "planes.txt").write_text(plain, encoding="utf-8")
print(f"Generated {data['count']} plane entries and one bonus estate")
