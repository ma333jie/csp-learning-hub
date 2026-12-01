#!/usr/bin/env python3
"""Validate the maintained English lessons without overwriting translations.

The first integration copied material from the surrounding workspace. The
English files in lessons/ are now the maintained sources. Copying the old
material again would discard the translation and optional-hint changes.
"""
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
raise SystemExit(subprocess.call([sys.executable, str(root / 'tools/check-site.py')]))
