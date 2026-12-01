(() => {
  'use strict';
  const lessons = window.CSP_LESSONS;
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
  let currentLesson = page === 'lesson' ? lessons.find(l => l.id === params.get('lab')) : null;
  function lessonUrl(lesson) { return `learn.html?lab=${encodeURIComponent(lesson.id)}`; }
  function categoryUrl(id) { return `index.html${id === 'all' ? '#catalog' : `?category=${id}#catalog`}`; }
  function renderSidebar() {
    $('#sidebar').innerHTML = `<a class="brand" href="index.html"><span class="brand-logo">${icon('code')}</span><span>CSP <b>Studio</b><small>EXPLORE. PRACTICE. CONNECT.</small></span></a>
      <div class="sidebar-section-label">MY LEARNING SPACE</div><nav class="side-nav" aria-label="Main navigation"><a href="index.html#catalog" data-nav-category="all">${icon('grid')}<span>Resource directory</span><span class="side-count">${lessons.length}</span></a><a href="index.html?view=favorites#catalog" data-view-favorites>${icon('bookmark')}<span>Bookmarks</span><span class="side-count" id="favorite-count">${favorites.length}</span></a><a href="scores.html">${icon('layers')}<span>My scores</span></a><a href="account.html">${icon('compass')}<span>My account</span></a></nav>
      <div class="sidebar-section-label topics-label">KNOWLEDGE THEMES <span>04</span></div><nav class="side-nav category-nav" aria-label="KNOWLEDGE THEMES">${categories.filter(c => c.id !== 'all').map(c => `<a href="${categoryUrl(c.id)}" data-nav-category="${c.id}"><span class="category-icon ${c.color}">${icon(c.icon)}</span><span>${c.name}</span><span class="category-count">${lessons.filter(l => l.category === c.id).length}</span></a>`).join('')}</nav>
      <div class="sidebar-recent"><div class="sidebar-section-label">RECENTLY OPENED ${icon('clock')}</div><div id="recent-list">${recent.length ? recent.slice(0, 3).map(id => { const l = lessons.find(x => x.id === id); return `<a class="recent-item" href="${lessonUrl(l)}"><span></span><span>${escape(l.title)}</span>↗</a>`; }).join('') : '<p class="recent-empty">Your next exploration<br>will continue here.</p>'}</div></div>
      <div class="sidebar-bottom"><div class="studio-note"><span class="note-star">✦</span><h3>Understanding starts with doing.</h3><p>Every small exercise<br>connects to a bigger idea.</p><a href="learn.html?lab=binary">Start with the basics <span>→</span></a></div><div class="sidebar-footer"><span class="status-indicator"></span> Make room for curiosity <span>↗</span></div></div>`;
    updateSidebarActive();
  }
  function updateSidebarActive() {
    document.querySelectorAll('[data-nav-category]').forEach(a => {
      const active = page === 'lesson' ? a.dataset.navCategory === currentLesson?.category : view !== 'favorites' && a.dataset.navCategory === category;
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
    if (page === 'directory') renderCatalog(); else updateLessonBookmark();
  }
  function renderFilters() {
    $('#filters').innerHTML = categories.map(c => `<button type="button" data-filter="${c.id}" aria-pressed="${category === c.id}">${c.name}${c.id === 'all' ? `<span>${lessons.length}</span>` : ''}</button>`).join('');
  }
  function card(l, index) {
    const c = categories.find(x => x.id === l.category);
    const saved = favorites.includes(l.id);
    return `<article class="lesson-card ${c.color}" style="--card-index:${index}"><div class="card-top"><span class="lesson-kind">${icon(c.icon)} ${l.type}</span><button type="button" class="bookmark-button${saved ? ' is-saved' : ''}" data-bookmark="${l.id}" aria-label="${saved ? 'Remove bookmark: ' : 'Bookmark: '}${escape(l.title)}" aria-pressed="${saved}" title="${saved ? 'Remove bookmark' : 'Bookmark exercise'}">${icon('bookmark')}</button></div><a class="card-main" href="${lessonUrl(l)}"><div class="card-art" aria-hidden="true"><span class="art-symbol">${escape(l.symbol)}</span><span class="art-orbit orbit-one"></span><span class="art-orbit orbit-two"></span><span class="art-tiny">${l.en.split(' ')[0].toUpperCase()}</span><span class="art-plus">+</span></div><div class="card-eyebrow">${escape(l.en)}</div><h3>${escape(l.title)}</h3><p>${escape(l.description)}</p></a><div class="card-meta"><span>${escape(l.meta)}</span></div><div class="card-footer"><span class="level-dot"></span><span>${l.level}</span><a href="${lessonUrl(l)}" aria-label="Start exercise: ${escape(l.title)}">Start exercise ${icon('arrow')}</a></div></article>`;
  }
  function renderCatalog() {
    const term = query.trim().toLocaleLowerCase();
    const filtered = lessons.filter(l => (category === 'all' || l.category === category) && (view !== 'favorites' || favorites.includes(l.id)) && (!term || [l.title, l.en, l.description, l.meta, l.type, ...l.tags].join(' ').toLocaleLowerCase().includes(term)));
    $('#lesson-grid').innerHTML = filtered.map(card).join('');
    $('#empty-state').hidden = filtered.length > 0;
    $('#lesson-grid').hidden = filtered.length === 0;
    $('#result-count').textContent = `${filtered.length}  modules`;
    $('#breadcrumb-title').textContent = view === 'favorites' ? 'Bookmarks' : 'Resource directory';
    $('#catalog-title').textContent = view === 'favorites' ? 'Keep your curiosity close' : category === 'all' ? 'Choose your next step' : categories.find(c => c.id === category).name;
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
  function updateLessonBookmark() {
    if (!currentLesson) return;
    const saved = favorites.includes(currentLesson.id);
    const button = $('#lesson-bookmark');
    button.innerHTML = icon('bookmark');
    button.classList.toggle('is-saved', saved);
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', saved ? 'Remove this bookmark' : 'Bookmark this exercise');
  }
  async function learning() {
    if (!currentLesson) {
      $('.lesson-toolbar').hidden = true; $('.frame-wrap').hidden = true; $('.lesson-bottom').hidden = true; $('#lesson-error').hidden = false; $('#breadcrumb-title').textContent = 'Exercise not found';
      return;
    }
    recent = [currentLesson.id, ...recent.filter(id => id !== currentLesson.id)].slice(0, 6);
    storage.set('recent', recent);
    renderSidebar();
    const c = categories.find(x => x.id === currentLesson.category);
    document.title = `${currentLesson.title} · CSP Studio`;
    $('#breadcrumb-title').textContent = c.name;
    $('#lesson-category').innerHTML = `${icon(c.icon)} ${c.name}`;
    $('#lesson-title').textContent = currentLesson.title;
    $('#lesson-meta').textContent = currentLesson.meta;
    $('#open-original').href = currentLesson.path;
    $('#open-original').innerHTML = icon('external');
    $('#focus-mode').innerHTML = icon('expand');
    updateLessonBookmark();
    $('#lesson-bookmark').addEventListener('click', () => toggleFavorite(currentLesson.id));
    $('#focus-mode').addEventListener('click', () => { const focused = document.body.classList.toggle('focus-mode'); $('#focus-mode').setAttribute('aria-pressed', String(focused)); });
    const index = lessons.indexOf(currentLesson);
    const previous = lessons[index - 1]; const next = lessons[index + 1];
    $('#previous-lesson').href = previous ? lessonUrl(previous) : 'index.html#catalog';
    $('#previous-lesson').textContent = previous ? `← ${previous.title}` : '← Back to directory';
    $('#next-lesson').href = next ? lessonUrl(next) : 'index.html#catalog';
    $('#next-lesson').textContent = next ? `${next.title} →` : 'Explore more resources →';
    const frame = $('#lesson-frame');
    frame.title = `${currentLesson.title} · ${currentLesson.en}`;
    frame.addEventListener('load', () => {
      $('#frame-loading').hidden = true;
      try {
        const path = frame.contentWindow.location.pathname;
        const rootPath = new URL('.', location.href).pathname;
        if (path === `${rootPath}index.html`) { location.href = 'index.html#catalog'; return; }
        const match = lessons.find(l => new URL(l.path, location.href).pathname === path);
        if (match && match.id !== currentLesson.id) location.href = lessonUrl(match);
      } catch { /* The lesson remains usable if a linked external page opens. */ }
    });
    const status = document.createElement('div');status.className='sync-shell';status.setAttribute('role','status');frame.closest('.frame-wrap').before(status);
    window.addEventListener('message',event=>{if(event.origin===location.origin&&event.source===frame.contentWindow&&event.data?.type==='csp:save-status'){status.textContent=event.data.message;status.dataset.error=String(event.data.error);}});
    try{
      await window.CSPAccount.ready;
      window.CSP_LESSON_STATE=await window.CSPAccount.lessonState(currentLesson.id);
      let path=currentLesson.path;const requested=params.get('page');
      if(requested){const url=new URL(requested,location.href),base=new URL(currentLesson.path,location.href);if(url.origin===location.origin&&url.pathname.startsWith(base.pathname.slice(0,base.pathname.lastIndexOf('/')+1))&&url.pathname.endsWith('.html'))path=url.href;}
      frame.src=path;
    }catch(error){$('#frame-loading').hidden=true;status.dataset.error='true';status.textContent=error.message+' Reload to try again.';}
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
      updateUrl(); renderCatalog(); closeMenu();
      if (navCategory || favoritesLink) $('#catalog').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    }
  });
  window.addEventListener('storage', e => {
    if (e.key !== 'csp-studio:favorites') return;
    const value = storage.get('favorites', []);
    favorites = Array.isArray(value) ? value.filter(id => validIds.has(id)) : [];
    updateSidebarActive();
    if (page === 'directory') renderCatalog(); else updateLessonBookmark();
  });
  if (page === 'directory') directory(); else if (page === 'lesson') learning();
})();
