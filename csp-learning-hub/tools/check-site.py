#!/usr/bin/env python3
"""Check the deployable static site without third-party dependencies.

Usage: python3 tools/check-site.py [site-directory]
Requires Node.js for JavaScript syntax and catalog checks.
"""

from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
import tempfile
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]
NODE = shutil.which("node")
errors: list[str] = []
checked_links: set[tuple[str, str]] = set()
syntax_count = 0
html_count = 0
dynamic_count = 0


def relative(path: Path) -> str:
    return str(path.relative_to(ROOT))


def check_url(source: Path, value: str, line: int = 0) -> None:
    global dynamic_count
    value = unescape(value.strip())
    if not value or value.startswith(("#", "//")):
        return
    # These are runtime-built references, not deploy-time file names.
    if any(token in value for token in ("${", "{{", "<%", "'+", '"+', " + ")):
        dynamic_count += 1
        return
    parsed = urlsplit(value)
    if parsed.scheme or parsed.netloc or not parsed.path:
        return
    key = (relative(source), value)
    if key in checked_links:
        return
    checked_links.add(key)
    path = unquote(parsed.path)
    target = ROOT / path.lstrip("/") if path.startswith("/") else source.parent / path
    target = target.resolve()
    if not target.is_relative_to(ROOT):
        errors.append(f"{relative(source)}:{line}: reference leaves site: {value}")
    elif not target.exists():
        errors.append(f"{relative(source)}:{line}: missing resource: {value}")
    elif target.is_dir() and not (target / "index.html").is_file():
        errors.append(f"{relative(source)}:{line}: directory has no index.html: {value}")


CSS_URL = re.compile(r"url\(\s*(?:\"([^\"]*)\"|'([^']*)'|([^\s)]*))\s*\)", re.I)
CSS_IMPORT = re.compile(r"@import\s+[\"']([^\"']+)[\"']", re.I)


def check_css(source: Path, text: str) -> None:
    for pattern in (CSS_URL, CSS_IMPORT):
        for match in pattern.finditer(text):
            value = next((group for group in match.groups() if group is not None), "")
            check_url(source, value, text.count("\n", 0, match.start()) + 1)


def check_js(source: Path, text: str, label: str, module: bool = False) -> None:
    global syntax_count
    # Include literal references in markup produced by scripts; runtime templates
    # are counted and left for browser verification by check_url().
    for match in re.finditer(r"(?:href|src|poster)\s*=\s*[\"']([^\"']+)[\"']", text):
        check_url(ROOT / "index.html" if source.name in {"account.js", "account-page.js", "scores-page.js"} else ROOT / "lessons/programming-path/foundations.html" if source.name=="programming-path.js" else source, match.group(1), text.count("\n", 0, match.start()) + 1)
    if not NODE or not text.strip():
        return
    with tempfile.NamedTemporaryFile("w", suffix=".mjs" if module else ".js", encoding="utf-8") as handle:
        handle.write(text)
        handle.flush()
        result = subprocess.run([NODE, "--check", handle.name], capture_output=True, text=True)
    syntax_count += 1
    if result.returncode:
        diagnostic = result.stderr.replace(handle.name, f"{relative(source)} ({label})")
        errors.append(diagnostic.strip())


class SiteHTML(HTMLParser):
    def __init__(self, source: Path):
        super().__init__(convert_charrefs=True)
        self.source = source
        self.script: list[str] | None = None
        self.script_type = ""
        self.script_line = 0
        self.style: list[str] | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attributes = dict(attrs)
        for attr in ("href", "src", "poster"):
            if attributes.get(attr):
                check_url(self.source, attributes[attr], self.getpos()[0])
        if attributes.get("style"):
            check_css(self.source, attributes["style"])
        if tag == "script" and not attributes.get("src"):
            self.script = []
            self.script_type = attributes.get("type") or "text/javascript"
            self.script_line = self.getpos()[0]
        if tag == "style":
            self.style = []

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)

    def handle_data(self, data: str) -> None:
        if self.script is not None:
            self.script.append(data)
        if self.style is not None:
            self.style.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "script" and self.script is not None:
            if self.script_type in ("text/javascript", "application/javascript", "module", "application/csp-lesson"):
                check_js(self.source, "".join(self.script), f"inline script at line {self.script_line}", self.script_type == "module")
            self.script = None
        if tag == "style" and self.style is not None:
            check_css(self.source, "".join(self.style))
            self.style = None


def check_catalog() -> int:
    candidates = list(ROOT.glob("catalog.js")) + list((ROOT / "assets").glob("catalog.js"))
    if not candidates:
        errors.append("Missing catalog.js")
        return 0
    if not NODE:
        return 0
    evaluator = r"""
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(process.argv[1], 'utf8');
const context = {window: {}};
context.window = context;
const sandbox = vm.createContext(context);
vm.runInContext(source, sandbox, {timeout: 1000});
const names = [...source.matchAll(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/g)].map(m => m[1]);
const values = Object.values(context).filter(v => v !== context);
for (const name of names) {
  try { values.push(vm.runInContext(name, sandbox, {timeout: 100})); } catch {}
}
const entries = [];
const visited = new Set();
function walk(value) {
  if (!value || typeof value !== 'object' || visited.has(value)) return;
  visited.add(value);
  const path = value.entry || value.href || value.path || value.url;
  if (typeof path === 'string' && /\.html(?:[?#]|$)/.test(path)) {
    entries.push({id: value.id || null, path});
    return;
  }
  for (const child of Object.values(value)) walk(child);
}
for (const value of values) walk(value);
process.stdout.write(JSON.stringify(entries));
"""
    catalog = candidates[0]
    result = subprocess.run([NODE, "-e", evaluator, str(catalog)], capture_output=True, text=True)
    if result.returncode:
        errors.append(f"Cannot read catalog: {result.stderr.strip()}")
        return 0
    try:
        entries = json.loads(result.stdout)
    except json.JSONDecodeError:
        errors.append("Catalog did not produce valid entries")
        return 0
    if not entries:
        errors.append("Catalog contains no lesson entries")
    paths: set[str] = set()
    ids: set[str] = set()
    for entry in entries:
        path = entry["path"]
        normalized = unquote(urlsplit(path).path).removeprefix("./")
        if normalized in paths:
            errors.append(f"Catalog has duplicate lesson entry: {path}")
        paths.add(normalized)
        if entry["id"]:
            if entry["id"] in ids:
                errors.append(f"Catalog has duplicate lesson id: {entry['id']}")
            ids.add(entry["id"])
        # Catalog paths are relative to the site root, regardless of script location.
        check_url(ROOT / "index.html", path)
    return len(entries)


def main() -> int:
    global html_count
    if not ROOT.is_dir():
        print(f"FAIL: site directory does not exist: {ROOT}")
        return 1
    if not NODE:
        errors.append("Node.js is required for JavaScript syntax and catalog checks")
    required = ["index.html", "learn.html"]
    for name in required:
        if not (ROOT / name).is_file():
            errors.append(f"Missing site entry: {name}")
    forbidden_parts = {".DS_Store", "__pycache__", "node_modules", ".cache", ".aws", ".codex", ".agents", "student-lottery", "tmp"}
    forbidden_suffixes = {".pdf", ".zip", ".xlsx", ".xls", ".csv", ".tsv", ".pyc"}
    for path in sorted(ROOT.rglob("*")):
        parts = path.relative_to(ROOT).parts
        if ".git" in parts:
            continue
        if not path.is_file():
            continue
        if forbidden_parts.intersection(parts) or any(part.startswith(".chart-data-") for part in parts) or path.suffix.lower() in forbidden_suffixes:
            errors.append(f"Unwanted deployment file: {relative(path)}")
        if path.suffix.lower() not in (".html", ".css", ".js", ".mjs"):
            continue
        text = path.read_text(encoding="utf-8")
        if path.suffix.lower() == ".html":
            html_count += 1
            parser = SiteHTML(path)
            parser.feed(text)
            parser.close()
        elif path.suffix.lower() == ".css":
            check_css(path, text)
        else:
            check_js(path, text, "script", path.suffix == ".mjs")
    catalog_count = check_catalog()
    if errors:
        print(f"FAIL: {len(errors)} issue(s)")
        for error in errors:
            print(f"  {error}")
        return 1
    print(f"PASS: {html_count} HTML pages; {catalog_count} unique lessons; {len(checked_links)} local references; {syntax_count} JavaScript syntax checks.")
    if dynamic_count:
        print(f"Skipped {dynamic_count} runtime-built references; exercise those in the browser.")
    print("No deployment caches, PDFs, ZIPs, spreadsheets or student-lottery files found.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
