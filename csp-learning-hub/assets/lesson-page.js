/* Initialize each lesson as its own document. Account state is ready before grading scripts run. */
(async () => {
  'use strict';
  const version='results-20261203-1';
  const root=new URL('../',document.currentScript.src);
  const scripts=[...document.querySelectorAll('script[type="application/csp-lesson"]')];
  const assets=name=>new URL(`assets/${name}?v=${version}`,root).href;
  const load=src=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=()=>reject(new Error('Unable to load a lesson resource. Reload to try again.'));document.head.append(script);});
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const url=path=>new URL(path,root).href;
  window.CSP_DIRECT_LESSON=true;
  try{
    await load(new URL('catalog.js?v='+version,root));
    await load(assets('account.js'));
    await load(assets('assessments.js'));
    const account=await CSPAccount.ready;
    if(!account.available)throw new Error(account.error);
    const lesson=CSP_ASSESSMENTS.find(l=>new URL(l.path,root).pathname===location.pathname)||CSP_ASSESSMENTS.find(l=>l.id==='encoding'&&location.pathname.startsWith(new URL('lessons/encoding/',root).pathname));
    if(!lesson)throw new Error('This lesson is not in the course directory.');
    await account.syncDrafts();
    window.CSP_LESSON_STATE=await account.lessonState(lesson.id);
    await load(assets('progress.js'));
    await load(assets('final-results.js'));
    const run=async original=>{
      if(original.src)await load(original.src);
      else{const script=document.createElement('script');script.textContent=original.textContent;document.head.append(script);}
    };
    const hints=s=>/\/(hint-terms|word-hints)\.js(?:\?|$)/.test(s.src);
    const regular=scripts.filter(s=>!hints(s));
    // Match the HTML order: parser scripts run first, followed by deferred scripts.
    for(const s of regular.filter(s=>!s.hasAttribute('defer')))await run(s);
    for(const s of regular.filter(s=>s.hasAttribute('defer')))await run(s);
    document.querySelectorAll('a[href]').forEach(link=>{if(link.origin===root.origin&&link.pathname===new URL('index.html',root).pathname)link.dataset.cspHome='';});
    const shell=document.createElement('csp-course-shell');
    const shadow=shell.attachShadow({mode:'open'});
    const category=CSP_CATEGORIES.find(c=>c.id===lesson.category);
    const active=CSP_LESSONS;
    shadow.innerHTML=`<link rel="stylesheet" href="${url('site.css?v='+version)}"><link rel="stylesheet" href="${assets('account.css')}">
      <style>:host{font-family:system-ui,sans-serif;font-size:14px;font-weight:500;color:#24364d;line-height:1.6}.sidebar{width:248px}.topbar{position:fixed;left:248px;right:0;top:0;min-height:62px;padding:10px 24px;z-index:80;box-sizing:border-box}.brand{min-height:78px}.topbar-left{gap:12px}.topbar-right{gap:13px}.topbar .csp-hint-toggle{font:600 11px/1.5 system-ui;padding:6px 8px;background:#fff9ed;color:#795e2d;border:1px solid #e7d9bd;border-radius:5px}.unit-nav a small{line-height:1.5}.shell-scrim{display:none}.shell-bookmark{font-size:18px;background:#f5f9fd;border:1px solid #ccdaeb;border-radius:6px;color:#627d9c;padding:3px 9px}.shell-bookmark[aria-pressed=true]{color:#946719;background:#fff5db}.shell-skip{position:fixed;top:-100px;background:white;left:260px;z-index:100}.shell-skip:focus{top:5px}@media(max-width:800px){.sidebar{transform:translateX(-100%);width:240px;z-index:100}.topbar{left:0;padding:9px 16px;min-height:62px;display:flex;flex-wrap:nowrap}.topbar-left{min-width:0}.breadcrumb{font-size:11px;max-width:210px}.topbar-right{width:auto;gap:10px;margin-left:auto}.menu-toggle{display:inline-flex}.is-open .sidebar{transform:none}.is-open .shell-scrim{display:block;position:fixed;inset:0;background:#24364d55;z-index:90}.shell-skip{left:10px}}@media(max-width:560px){.topbar{min-height:96px;display:flex;flex-wrap:wrap;gap:6px;padding:9px 13px}.topbar-left{width:100%;flex-basis:100%}.topbar-right{justify-content:flex-end;width:100%}.breadcrumb{max-width:none}.account-nav{font-size:11px}.shell-bookmark{font-size:16px}.shell-skip{top:-100px}}@media print{.sidebar,.topbar,.shell-scrim{display:none}}</style>
      <div id="navigation"><a class="shell-skip" href="#lesson-content">Skip to lesson</a><aside class="sidebar" aria-label="Course navigation"><a class="brand" href="${url('index.html')}"><span>CSP Studio</span><small>COMPUTER SCIENCE PRINCIPLES</small></a><nav class="side-nav" aria-label="Main navigation"><a href="${url('index.html#catalog')}">Course directory <span class="side-count">${active.length}</span></a><a href="${url('index.html?view=favorites#catalog')}">Bookmarks</a><a href="${url('scores.html')}">My scores</a><a href="${url('account.html')}">My account</a></nav><div class="sidebar-section-label">COURSE TOPICS</div><nav class="side-nav category-nav" aria-label="Course topics">${CSP_CATEGORIES.filter(c=>c.id!=='all').map(c=>`<a data-nav-category="${c.id}" class="${c.id===lesson.category?'active':''}" href="${url('index.html?category='+c.id+'#catalog')}"><span>${esc(c.name)}</span><span class="category-count">${active.filter(l=>l.category===c.id).length}</span></a>`).join('')}</nav>${lesson.category==='programming'?`<div class="sidebar-section-label">PROGRAMMING UNITS</div><nav class="side-nav unit-nav" aria-label="Programming learning path">${active.filter(l=>l.pathOrder).map(l=>`<a href="${url(l.path)}" ${lesson.id===l.id?'aria-current="page"':''}><span>${esc(l.en.split(' · ')[1])}</span><small>${esc(l.title)}</small></a>`).join('')}</nav>`:''}<footer class="sidebar-footer">CSP Studio<br>Learn concepts. Trace code. Practice.</footer></aside>
      <header class="topbar"><div class="topbar-left"><button class="icon-button menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">☰</button><a class="breadcrumb" href="${url('index.html?category='+lesson.category+'#catalog')}">${esc(category?.name||'Course directory')}</a></div><div class="topbar-right"><span id="hint-toggle"></span><button class="shell-bookmark" aria-label="Bookmark this lesson" aria-pressed="false">☆</button><nav class="account-nav" aria-label="Account"><a href="${url('scores.html')}">My scores</a><a href="${url('account.html')}">${account.user?esc(account.user.name):'Sign in / Register'}</a></nav></div></header><div class="shell-scrim"></div></div>`;
    document.body.prepend(shell);
    document.documentElement.dataset.directLesson='true';
    const content=document.querySelector('main')||document.querySelector('#main');
    if(content){if(!content.id)content.id='lesson-content';shadow.querySelector('.shell-skip').href='#'+content.id;}
    const navigation=shadow.querySelector('#navigation'),menu=shadow.querySelector('.menu-toggle');
    const close=()=>{navigation.classList.remove('is-open');menu.setAttribute('aria-expanded','false');};
    menu.onclick=()=>{const open=navigation.classList.toggle('is-open');menu.setAttribute('aria-expanded',String(open));};
    shadow.querySelector('.shell-scrim').onclick=close;document.addEventListener('keydown',event=>{if(event.key==='Escape')close();});
    const bookmark=shadow.querySelector('.shell-bookmark');
    function favorites(){try{const v=JSON.parse(localStorage.getItem('csp-studio:favorites')||'[]');return Array.isArray(v)?v:[];}catch{return [];}}
    function drawBookmark(){const on=favorites().includes(lesson.id);bookmark.setAttribute('aria-pressed',String(on));bookmark.textContent=on?'★':'☆';}
    bookmark.onclick=()=>{let list=favorites();list=list.includes(lesson.id)?list.filter(id=>id!==lesson.id):[...list,lesson.id];localStorage.setItem('csp-studio:favorites',JSON.stringify(list));drawBookmark();};drawBookmark();
    if(!lesson.archived){try{const old=JSON.parse(localStorage.getItem('csp-studio:recent')||'[]');localStorage.setItem('csp-studio:recent',JSON.stringify([lesson.id,...old.filter(id=>id!==lesson.id)].slice(0,6)));}catch{}}
    CSPProgress.mount();
    for(const s of scripts.filter(hints))await run(s);
    shadow.querySelector('#hint-toggle').append(CSPWordHints.makeToggle());
    document.documentElement.dataset.lessonLoading='false';
    CSPProgress.renderFinalResults();
    const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if(target)target.scrollIntoView({block:'start',behavior:'instant'});
    else window.scrollTo({top:0,behavior:'instant'});
  }catch(error){
    document.documentElement.dataset.lessonLoading='error';
    const panel=document.createElement('div');panel.className='lesson-start-error';panel.innerHTML='<h1>Unable to open this lesson</h1><p></p><button type="button">Try again</button><a>Back to course directory</a>';panel.querySelector('p').textContent=error.message;panel.querySelector('button').onclick=()=>location.reload();panel.querySelector('a').href=url('index.html');document.body.prepend(panel);console.error(error);
  }
})();
