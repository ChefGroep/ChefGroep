#!/usr/bin/env python3
"""Validate profile assets without external dependencies or network calls."""
from pathlib import Path
from html.parser import HTMLParser
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SVG = "{http://www.w3.org/2000/svg}"
ASSETS = {
    "assets/chefgroep-profile-banner.svg",
    "assets/chefgroep-profile-banner-dark.svg",
}


class Picture(HTMLParser):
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


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def check_svg(path):
    root = ET.parse(ROOT / path).getroot()
    require(root.tag == SVG + "svg", f"{path}: invalid SVG root")
    require(root.get("viewBox") == "0 0 1000 330", f"{path}: unexpected viewBox")
    require(root.get("width") == "1000" and root.get("height") == "330",
            f"{path}: unexpected dimensions")
    require(root.find(SVG + "title") is not None and root.find(SVG + "desc") is not None,
            f"{path}: missing accessible description")
    allowed = {"svg", "title", "desc", "rect", "g", "text", "path"}
    for element in root.iter():
        require(element.tag.startswith(SVG) and element.tag[len(SVG):] in allowed,
                f"{path}: disallowed SVG element {element.tag}")
        for key, value in element.attrib.items():
            require(not key.lower().startswith("on") and not key.endswith("href")
                    and "url(" not in value.lower(), f"{path}: unsafe attribute {key}")
    return [element.text for element in root.iter(SVG + "text")]


def main():
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    picture = Picture()
    picture.feed(readme)
    require(len(picture.images) == 1 and len(picture.sources) == 1,
            "Expected one fallback image and one dark-mode source")
    image, source = picture.images[0], picture.sources[0]
    require(bool(image.get("alt", "").strip()), "Missing banner alt text")
    require(source.get("media") == "(prefers-color-scheme: dark)", "Invalid dark source")
    require({image.get("src"), source.get("srcset")} == ASSETS, "Unexpected banner paths")
    light, dark = sorted(ASSETS)
    require(check_svg(light) == check_svg(dark), "Banner variants have different copy")
    links = re.findall(r"\]\((https://github\.com/GroepOnline/[^)\s]+)\)", readme)
    require(len(set(links)) == len(links), "Duplicate project links")
    require(len(links) >= 10, "Project catalog unexpectedly incomplete")
    print(f"Profile OK: {len(ASSETS)} SVG assets, {len(links)} unique project links")


if __name__ == "__main__":
    main()
