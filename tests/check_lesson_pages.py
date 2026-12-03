#!/usr/bin/env python3
"""Regression checks for direct lesson entries and account-first script initialization."""
from pathlib import Path
from html.parser import HTMLParser
import json
ROOT=Path(__file__).resolve().parents[1]/'csp-learning-hub'
class Scripts(HTMLParser):
    def __init__(self):super().__init__();self.scripts=[];self.frames=[]
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if tag=='script':self.scripts.append(attrs)
        if tag=='iframe':self.frames.append(attrs)
pages=list((ROOT/'lessons').rglob('*.html'))
for p in pages:
    parser=Scripts();parser.feed(p.read_text())
    executable=[s for s in parser.scripts if s.get('type','text/javascript') not in ('application/csp-lesson','application/json','application/ld+json')]
    assert len(executable)==1 and 'lesson-page.js' in executable[0].get('src',''),p
    assert not any(f.get('id')=='lesson-frame' for f in parser.frames),p
    assert not any('progress.js' in s.get('src','') for s in parser.scripts),p
assert '<iframe' not in (ROOT/'learn.html').read_text()
assert 'location.replace' in (ROOT/'assets/lesson-route.js').read_text()
source=(ROOT/'assets/lesson-page.js').read_text()
assert source.index('await account.lessonState') < source.index("await load(assets('progress.js'))") < source.index('for(const s of regular')
assert 'CSPProgress.mount()' in source
assert 'requireStudentName' not in (ROOT/'lessons/encoding/lab.js').read_text()
assert 'compressionNameForm' not in (ROOT/'lessons/compression/index.html').read_text()
print(f'PASS: {len(pages)} direct lesson pages; no course iframe; account state precedes lesson scripts; old URLs remain compatible.')
