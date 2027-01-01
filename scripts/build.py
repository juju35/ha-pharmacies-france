"""Assemble the dependency-free browser module. Commit the reproducible output."""

import json
from pathlib import Path

src = Path("src")
root = next(Path("custom_components").glob("*/manifest.json")).parent
version = json.loads((root / "manifest.json").read_text())["version"]
out = root / "frontend"
out.mkdir(exist_ok=True)
parts = [
    "(() => {",
    f"const {root.name.upper()}_CARD_VERSION = '{version}';",
    f"const VERSION = {root.name.upper()}_CARD_VERSION;",
]
for file, key in [("style.css", "CSS"), ("scene.svg", "SCENE"), ("heat.svg", "HEAT"), ("en.json", "EN")]:
    p = src / file
    if p.exists():
        parts.append(
            f"const {key} = "
            + (p.read_text().strip() if file.endswith("json") else json.dumps(p.read_text(), ensure_ascii=False))
            + ";"
        )
for name in ["picker", "common", "editor", "card", "observer", "panel"]:
    p = src / f"{name}.js"
    if p.exists():
        parts.append(p.read_text())
parts.append("})();")
(out / (root.name.replace("_", "-") + "-card.js")).write_text("\n".join(parts) + "\n")
