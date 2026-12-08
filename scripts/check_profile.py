#!/usr/bin/env python3
"""Validate generated profile assets, local paths and catalog coverage."""
from pathlib import Path
from html.parser import HTMLParser
import json
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SVG = "{http://www.w3.org/2000/svg}"
ALLOWED = {"svg", "title", "desc", "rect", "g", "text", "path", "circle"}


def require(condition, message):
    if not condition:
        raise SystemExit(message)


class Pictures(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images = []
        self.sources = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "img":
            self.images.append(attrs)
        elif tag == "source":
            self.sources.append(attrs)


def check_svg(path):
    root = ET.parse(ROOT / path).getroot()
    require(root.tag == SVG + "svg", f"{path}: invalid SVG")
    require(root.get("width") == "1000" and root.get("height") in {"220", "430"},
            f"{path}: unexpected dimensions")
    require(root.get("viewBox") == f"0 0 1000 {root.get('height')}",
            f"{path}: unexpected viewBox")
    require(root.find(SVG + "title") is not None and root.find(SVG + "desc") is not None,
            f"{path}: missing title or description")
    for el in root.iter():
        require(el.tag.startswith(SVG) and el.tag[len(SVG):] in ALLOWED,
                f"{path}: disallowed SVG element {el.tag}")
        for k, v in el.attrib.items():
            require(not k.lower().startswith("on") and not k.endswith("href")
                    and "url(" not in v.lower(), f"{path}: unsafe attribute {k}")
    return [el.text for el in root.iter(SVG + "text")]


def main():
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    catalog = json.loads((ROOT / "catalog/projects.json").read_text())
    projects = catalog["projects"]
    parser = Pictures()
    parser.feed(readme)
    require(len(parser.images) == len(parser.sources) == 5, "Expected five themed covers")
    assets = set()
    for img, src in zip(parser.images, parser.sources):
        light, dark = img.get("src", ""), src.get("srcset", "")
        require(bool(re.fullmatch(r"assets/[a-z-]+\.svg", light)), "Invalid local asset")
        require(dark == light.removesuffix(".svg") + "-dark.svg", "Theme path mismatch")
        require(src.get("media") == "(prefers-color-scheme: dark)", "Incorrect theme media")
        require(bool(img.get("alt", "").strip()), "Missing alternative text")
        require(check_svg(light) == check_svg(dark), f"{light}: theme copy drift")
        assets.update([light, dark])
    require(len(assets) == 10, "Duplicate assets")
    for p in projects:
        url = f"https://github.com/GroepOnline/{p['slug']}"
        require(f"]({url})" in readme, f"Missing profile link: {url}")
        require(f"]({url})" in (ROOT / "docs/projects.md").read_text(),
                f"Missing catalog link: {url}")
        require(p["install"] == "" or p["install"] in readme,
                f"Missing documented install: {p['slug']}")
    for name in ("docs/projects.md", "docs/profile-maintenance.md"):
        require((ROOT / name).is_file(), f"Missing {name}")
    print(f"Profile OK: {len(assets)} themed SVGs, {len(projects)} catalog projects")


if __name__ == "__main__":
    main()
