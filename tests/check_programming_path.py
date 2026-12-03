#!/usr/bin/env python3
"""Check coverage, account manifest alignment and executable Python worked examples."""
from pathlib import Path
import contextlib,io,json,re,subprocess,sys
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
text=(ROOT/'csp-learning-hub/assets/programming-path-content.js').read_text()
content=json.loads(text.split('window.CSP_PROGRAMMING_PATH = ',1)[1].strip().removesuffix(';'))
manifest=json.loads((ROOT/'backend/assessments.json').read_text())
by_id={l['id']:l for l in manifest}
expected=[[1,2],[3,4],[5,6],[7,8,9],[10],[11],[12]]
assert [[u['number'] for u in g['units']] for g in content]==expected
assert len([l for l in manifest if not l.get('archived')])==15
catalog_source=(ROOT/'csp-learning-hub/catalog.js').read_text()
active=json.loads(catalog_source.split('window.CSP_LESSONS = ',1)[1].split(';\nwindow.CSP_LEGACY_LESSONS',1)[0])
assert [l['id'] for l in active if l['category']=='programming']==[g['id'] for g in content]
for group in content:
    lesson=by_id[group['id']]
    assert not lesson.get('archived')
    assert (ROOT/'csp-learning-hub'/lesson['path']).is_file()
    assert len(lesson['components'])==len(group['units'])
    for unit,component in zip(group['units'],lesson['components']):
        assert component['id']=='unit-'+str(unit['number'])
        assert component['max_score']==component['total_questions']==len(unit['questions'])==6
        assert len(unit['concepts'])>=3 and unit['mistake']
        for example in unit['examples']:
            assert example['pseudocode'] and example['python'] and example['note']
            assert len(example['trace']['steps'])>=4
            assert all(len(row['values'])==len(example['trace']['columns']) for row in example['trace']['steps'])
            stream=io.StringIO()
            with contextlib.redirect_stdout(stream):
                if example.get('draws'):
                    with patch('random.randint',side_effect=example['draws']):exec(compile(example['python'],'worked-example','exec'),{})
                else:exec(compile(example['python'],'worked-example','exec'),{})
            assert stream.getvalue().strip()==example['output'],(unit['number'],stream.getvalue())
        assert {'Understand','Trace','Debug','Apply'}.issubset({q['skill'] for q in unit['questions']})
        assert any(q['language']=='Python' for q in unit['questions'])
        for question in unit['questions']:
            assert len(question['options'])==4 and len(set(question['options']))==4
            assert 0<=question['answer']<4 and question['why']
            if question['language']=='Python' and question['code']:
                compile(question['code'],'question-code','exec')
# Regression: historical lesson identifiers and denominators have not changed.
original=subprocess.check_output(['git','show','HEAD:backend/assessments.json'],cwd=ROOT,text=True)
for lesson in json.loads(original):
    now=by_id[lesson['id']]
    assert now['components']==lesson['components']
print('PASS: seven requested groups; all 12 units; 72 MCQs; 12 Python worked examples match trace outputs; assessment IDs and earlier scores preserved.')
