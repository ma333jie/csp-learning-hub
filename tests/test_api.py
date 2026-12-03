#!/usr/bin/env python3
"""Integration tests against a running local PHP/MariaDB service. Test accounts are deleted by cleanup.php."""
import json, urllib.request, urllib.error, http.cookiejar, uuid, os
BASE=os.environ.get('CSP_TEST_URL','http://127.0.0.1:8080/api/index.php')
prefix='csp-test-'+uuid.uuid4().hex[:10]
class Client:
    def __init__(self):
        self.jar=http.cookiejar.CookieJar();self.http=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar));self.csrf='';self.user=None
        self.call('session')
    def call(self,action,body=None,expected=200,csrf=True,query=''):
        headers={'Origin':'http://127.0.0.1:8080'}
        if body is not None:headers.update({'Content-Type':'application/json','X-CSRF-Token':self.csrf if csrf else 'invalid'})
        req=urllib.request.Request(BASE+'?action='+action+query,data=None if body is None else json.dumps(body).encode(),headers=headers)
        try:r=self.http.open(req)
        except urllib.error.HTTPError as error:r=error
        data=json.load(r);assert r.status==expected,(action,r.status,data,expected)
        if 'csrf' in data:self.csrf=data['csrf']
        if 'user' in data:self.user=data['user']
        return data
    def register(self,suffix,cls='TEST-A'):
        return self.call('register',dict(name='Test '+suffix,email=prefix+'-'+suffix+'@example.test',password='GoodPassword123!',class_code=cls),201)
a=Client();a.call('scores',expected=401);a.call('register',dict(email='a@a.test'),403,False)
a.call('register',dict(email='not-an-email'),422)
a.register('one');uid=a.user['id'];assert a.user['role']=='student'
a.call('register',dict(name='Test',email=a.user['email'],password='GoodPassword123!'),409)
assert all(l['status']=='not_started' and l['latest_percent'] is None for l in a.call('scores')['lessons'])
record=dict(id=str(uuid.uuid4()),lesson_id='python-variables',component_id='quiz',points=0,max_points=7,answered=3,total=7,completed=False,revision=1,expected_user=uid)
a.call('attempt',{**record,'max_points':10},422);a.call('attempt',{**record,'points':8},422);a.call('attempt',{**record,'completed':True},422)
a.call('attempt',record);a.call('attempt',record);a.call('attempt',{**record,'revision':2,'points':2,'answered':7,'completed':True})
rows=a.call('scores');lesson=next(l for l in rows['archived_lessons'] if l['id']=='python-variables');assert lesson['status']=='completed' and lesson['latest_percent']==28.6 and len(rows['attempts'])==1
assert a.call('attempt',{**record,'revision':1})['duplicate']
a.call('progress',dict(expected_user=uid,lesson_id='python-variables',state={'draft':'hello'}));assert a.call('progress',query='&lesson=python-variables')['state']['draft']=='hello'
b=Client();b.register('two');b.call('attempt',record,409);b.call('progress',dict(expected_user=uid,lesson_id='python-variables',state={}),409)
assert b.call('scores')['attempts']==[] and b.call('progress',query='&lesson=python-variables')['state']=={}
b.call('teacher',expected=403)
# Zero is a real submitted score, not an unstarted lesson.
a.call('attempt',{**record,'id':str(uuid.uuid4()),'answered':7,'completed':True,'revision':1})
l=next(l for l in a.call('scores')['archived_lessons'] if l['id']=='python-variables');assert l['latest_percent']==0 and l['best_percent']==28.6
# All manifest components accept their declared denominators, including zero scores.
manifest=json.load(open('backend/assessments.json'))
for lesson in manifest:
    for c in lesson['components']:
        b.call('attempt',dict(id=str(uuid.uuid4()),lesson_id=lesson['id'],component_id=c['id'],points=0,max_points=c['max_score'],answered=c['total_questions'],total=c['total_questions'],completed=True,revision=1,expected_user=b.user['id']))
saved=b.call('scores')
assert len(saved['lessons'])==15 and len(saved['archived_lessons'])==7
assert all(l['status']=='completed' for l in saved['lessons']+saved['archived_lessons'])
assert not any(l['id']=='python-variables' for l in saved['lessons'])
assert next(l for l in saved['lessons'] if l['id']=='path-foundations')['required_components']==2
assert next(l for l in saved['lessons'] if l['id']=='path-lists')['required_components']==3
# New pathway progress and scores are separate from historical course records.
assert a.call('progress',query='&lesson=path-foundations')['state']=={}
assert all(l['status']=='not_started' for l in a.call('scores')['lessons'])
a.call('logout',{});a.call('scores',expected=401)
a.call('login',dict(email=prefix+'-one@example.test',password='bad'),401)
a.call('login',dict(email=prefix+'-one@example.test',password='GoodPassword123!'));assert a.user['id']==uid
assert a.call('progress',query='&lesson=python-variables')['state']['draft']=='hello'
a.call('password',dict(current_password='bad',new_password='ChangedPassword123'),422)
a.call('password',dict(current_password='GoodPassword123!',new_password='ChangedPassword123'))
a.call('logout',{});a.call('login',dict(email=prefix+'-one@example.test',password='ChangedPassword123'))
print('PASS: registration, login, CSRF, isolation, revisions, zero/best/latest scores, all %d components, progress restore and password change.'%sum(len(l['components']) for l in manifest))
print('Test prefix:',prefix)
# Provisioning is CLI-only. Test the class-scoped teacher API after promotion.
import subprocess
teacher=Client();teacher.register('teacher')
subprocess.run(['docker','compose','exec','-T','web','php','backend/manage.php','teacher',teacher.user['email'],'Test teacher','TEST-A'],check=True,capture_output=True)
other=Client();other.register('other','TEST-B')
classroom=teacher.call('teacher');assert {s['id'] for s in classroom['students']}=={uid,b.user['id']}
assert all(s['class_code']=='TEST-A' for s in classroom['students'])
assert any(s['archived_lessons'] for s in classroom['students'])
print('PASS: teacher role cannot be self-selected; teacher sees only assigned class.')
subprocess.run(['docker','compose','exec','-T','web','php','tests/cleanup.php'],check=True)
