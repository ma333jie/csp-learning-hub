(() => {
  'use strict';
  const lessons = window.CSP_LESSONS;
  const allLessons = [...lessons, ...(window.CSP_LEGACY_LESSONS || [])];
  const categories = window.CSP_CATEGORIES;
  const $ = selector => document.querySelector(selector);
  const icons = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    binary: '<path d="M5 7h3v10H5m10-10h4v10h-4zM5 17h6"/>',
    network: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4H5v4m7-4h7v4"/>',
    code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
    book: '<path d="M12 5v16M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2z"/>',
    spark: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5zM21 3v4m-2-2h4"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    bookmark: '<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    layers: '<path d="m12 3 10 5-10 5L2 8zm-9 10 9 5 9-5M3 18l9 5 9-5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-3 5-5 3 3-5z"/>',
    arrow: '<path d="M5 19 19 5M6 5h13v13"/>',
    expand: '<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',
    external: '<path d="M14 3h7v7m0-7L10 14M10 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    check: '<path d="m5 12 4 4L19 6"/>'
  };
  function icon(name) { return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.grid}</svg>`; }
  function escape(text) { return String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
  const storage = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(`csp-studio:${key}`)) ?? fallback; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(`csp-studio:${key}`, JSON.stringify(value)); } catch { /* Learning works even when storage is unavailable. */ } }
  };
  const validIds = new Set(lessons.map(l => l.id));
  let favorites = storage.get('favorites', []);
  let recent = storage.get('recent', []);
  favorites = Array.isArray(favorites) ? favorites.filter(id => validIds.has(id)) : [];
  recent = Array.isArray(recent) ? recent.filter(id => validIds.has(id)) : [];
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  let category = categories.some(c => c.id === params.get('category')) ? params.get('category') : 'all';
  let view = params.get('view') === 'favorites' ? 'favorites' : 'all';
  let query = params.get('q') || '';
  let currentLesson = page === 'lesson' ? allLessons.find(l => l.id === params.get('lab')) : null;
  function lessonUrl(lesson) { return lesson.path; }
  function categoryUrl(id) { return `index.html${id === 'all' ? '#catalog' : `?category=${id}#catalog`}`; }
  function renderSidebar() {
    $('#sidebar').innerHTML = `<a class="brand" href="index.html"><span>CSP Studio</span><small>COMPUTER SCIENCE PRINCIPLES</small></a>
      <nav class="side-nav" aria-label="Main navigation"><a href="index.html#catalog" data-nav-category="all"><span>Course directory</span><span class="side-count">${lessons.length}</span></a><a href="index.html?view=favorites#catalog" data-view-favorites><span>Bookmarks</span><span class="side-count" id="favorite-count">${favorites.length}</span></a><a href="scores.html" ${page==='scores'?'aria-current="page"':''}><span>My scores</span></a><a href="account.html" ${page==='account'?'aria-current="page"':''}><span>My account</span></a></nav>
      <div class="sidebar-section-label">COURSE TOPICS</div><nav class="side-nav category-nav" aria-label="Course topics">${categories.filter(c => c.id !== 'all').map(c => `<a href="${categoryUrl(c.id)}" data-nav-category="${c.id}"><span>${c.name}</span><span class="category-count">${lessons.filter(l => l.category === c.id).length}</span></a>`).join('')}</nav>
      ${(category==='programming'||currentLesson?.category==='programming')?`<div class="sidebar-section-label">PROGRAMMING UNITS</div><nav class="side-nav unit-nav" aria-label="Programming learning path">${lessons.filter(l=>l.pathOrder).map(l=>`<a href="${lessonUrl(l)}" ${currentLesson?.id===l.id?'aria-current="page"':''}><span>${escape(l.en.split(' · ')[1])}</span><small>${escape(l.title)}</small></a>`).join('')}</nav>`:''}
      <div class="sidebar-recent"><div class="sidebar-section-label">RECENT LESSONS</div><div id="recent-list">${recent.length ? recent.slice(0, 3).map(id => { const l = allLessons.find(x => x.id === id); return `<a class="recent-item" href="${lessonUrl(l)}">${escape(l.title)}</a>`; }).join('') : '<p class="recent-empty">Your recent lessons will appear here.</p>'}</div></div>
      <footer class="sidebar-footer">CSP Studio<br>Learn concepts. Trace code. Practice.</footer>`;
    updateSidebarActive();
  }
  function updateSidebarActive() {
    document.querySelectorAll('[data-nav-category]').forEach(a => {
      const active = page === 'lesson' ? a.dataset.navCategory === currentLesson?.category : page === 'directory' && view !== 'favorites' && a.dataset.navCategory === category;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    const link = $('[data-view-favorites]');
    link.classList.toggle('active', page === 'directory' && view === 'favorites');
    if (page === 'directory' && view === 'favorites') link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    $('#favorite-count').textContent = favorites.length;
  }
  function toggleFavorite(id) {
    favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
    storage.set('favorites', favorites);
    updateSidebarActive();
    if (page === 'directory') renderCatalog();
  }
  function renderFilters() {
    $('#filters').innerHTML = categories.map(c => `<button type="button" data-filter="${c.id}" aria-pressed="${category === c.id}">${c.name}${c.id === 'all' ? `<span>${lessons.length}</span>` : ''}</button>`).join('');
  }
  function courseRow(l,index) {
    const saved=favorites.includes(l.id);
    const sequence=l.pathOrder?`<strong>Lesson ${l.pathOrder}</strong>`:`<strong>Lesson ${index+1}</strong><small>${escape(l.type)}</small>`;
    const stages=l.pathOrder?`<div class="course-links"><a href="${lessonUrl(l)}#concepts">Concepts</a><a href="${lessonUrl(l)}#examples">Code examples</a><a href="${lessonUrl(l)}#trace">Trace</a></div>`:'';
    return `<tr><th scope="row" class="course-sequence">${sequence}</th><td class="course-description"><a class="course-title" href="${lessonUrl(l)}">${escape(l.title)}</a><p>${escape(l.description)}</p>${stages}</td><td class="course-resources"><span class="course-kind">${escape(l.type)}</span><p>${escape(l.meta)}</p><div class="course-actions"><a href="${lessonUrl(l)}${l.pathOrder?'#practice':''}">${l.pathOrder?'Practice questions':'Open lesson'} →</a><button type="button" class="bookmark-button${saved?' is-saved':''}" data-bookmark="${l.id}" aria-label="${saved?'Remove bookmark: ':'Bookmark: '}${escape(l.title)}" aria-pressed="${saved}">${saved?'★':'☆'}</button></div></td></tr>`;
  }
  function renderCatalog() {
    const term = query.trim().toLocaleLowerCase();
    const filtered = lessons.filter(l => (category === 'all' || l.category === category) && (view !== 'favorites' || favorites.includes(l.id)) && (!term || [l.title, l.en, l.description, l.meta, l.type, ...l.tags].join(' ').toLocaleLowerCase().includes(term)));
    $('#lesson-grid').innerHTML = categories.filter(c=>c.id!=='all').map(c=>{const group=filtered.filter(l=>l.category===c.id);if(!group.length)return '';return `<section class="course-group" data-topic="${c.id}"><h3>${category==='all'?escape(c.name):'Lessons & practice'}</h3><div class="course-table-wrap"><table class="course-table"><caption class="visually-hidden">${escape(c.name)} lessons and practice resources</caption><thead><tr><th scope="col">Lesson</th><th scope="col">Lesson &amp; materials</th><th scope="col">Practice &amp; resources</th></tr></thead><tbody>${group.map(courseRow).join('')}</tbody></table></div></section>`;}).join('');
    let intro=$('#programming-path-intro');
    if(!intro){intro=document.createElement('section');intro.id='programming-path-intro';intro.className='programming-path-intro';$('#lesson-grid').before(intro);}
    intro.hidden=category!=='programming'||view==='favorites'||!!term;
    intro.innerHTML='<strong>Programming learning path</strong><p>12 units across seven sites. Each site starts with concepts, compares AP pseudocode and Python, then provides a prepared trace and multiple-choice practice.</p>';
    $('#empty-state').hidden = filtered.length > 0;
    $('#lesson-grid').hidden = filtered.length === 0;
    $('#result-count').textContent = `${filtered.length}  modules`;
    $('#breadcrumb-title').textContent = view === 'favorites' ? 'Bookmarks' : 'Course directory';
    $('#catalog-title').textContent = view === 'favorites' ? 'Bookmarked lessons' : category === 'all' ? 'Course topics' : categories.find(c => c.id === category).name;
    const emptyTitle = $('#empty-state h3');
    const emptyDescription = $('#empty-state p');
    if (view === 'favorites' && !favorites.length) { emptyTitle.textContent = 'Keep interesting resources here'; emptyDescription.textContent = 'Click the bookmark on a resource card to save it.'; }
    else { emptyTitle.textContent = 'No matching resources'; emptyDescription.textContent = 'Try a different keyword or explore all resources.'; }
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === category)));
    updateSidebarActive();
  }
  function updateUrl() {
    const url = new URL(location.href);
    url.search = '';
    if (category !== 'all') url.searchParams.set('category', category);
    if (view === 'favorites') url.searchParams.set('view', view);
    if (query) url.searchParams.set('q', query);
    history.replaceState(null, '', url);
  }
  function directory() {
    $('#search').value = query;
    $('#total-count').textContent = lessons.length;
    renderFilters();
    renderCatalog();
    if (recent.length) { const last = lessons.find(l => l.id === recent[0]); $('#start-link').href = lessonUrl(last); $('#start-link').innerHTML = `Continue learning <span aria-hidden="true">↗</span>`; }
    $('#search').addEventListener('input', e => { query = e.target.value; updateUrl(); renderCatalog(); });
    $('#clear-filters').addEventListener('click', () => { category = 'all'; view = 'all'; query = ''; $('#search').value = ''; updateUrl(); renderCatalog(); });
    document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !e.metaKey && !e.ctrlKey) { e.preventDefault(); $('#search').focus(); } });
  }
  renderSidebar();
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  document.querySelectorAll('[data-menu]').forEach(b => { b.innerHTML = icon('menu'); b.addEventListener('click', () => { const open = document.body.classList.toggle('menu-open'); b.setAttribute('aria-expanded', String(open)); }); });
  function closeMenu() { document.body.classList.remove('menu-open'); document.querySelectorAll('[data-menu]').forEach(b => b.setAttribute('aria-expanded', 'false')); }
  $('[data-close-menu]').addEventListener('click', closeMenu);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', e => {
    const bookmark = e.target.closest('[data-bookmark]');
    if (bookmark) { toggleFavorite(bookmark.dataset.bookmark); return; }
    if (page !== 'directory') return;
    const filter = e.target.closest('[data-filter]');
    const navCategory = e.target.closest('[data-nav-category]');
    const favoritesLink = e.target.closest('[data-view-favorites]');
    if (filter || navCategory || favoritesLink) {
      e.preventDefault();
      if (favoritesLink) { view = 'favorites'; category = 'all'; }
      else { category = (filter || navCategory).dataset[filter ? 'filter' : 'navCategory']; view = 'all'; }
      updateUrl(); renderSidebar(); renderCatalog(); closeMenu();
      if (navCategory || favoritesLink) $('#catalog').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    }
  });
  window.addEventListener('storage', e => {
    if (e.key !== 'csp-studio:favorites') return;
    const value = storage.get('favorites', []);
    favorites = Array.isArray(value) ? value.filter(id => validIds.has(id)) : [];
    updateSidebarActive();
    if (page === 'directory') renderCatalog();
  });
  if (page === 'directory') directory();
})();
