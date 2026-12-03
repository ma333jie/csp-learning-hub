/* Chinese is restricted to opt-in term glosses. Starts off on every page load. */
(() => {
  'use strict';
  const glossary = window.CSP_HINT_TERMS;
  const embedded = window.self !== window.top;
  const root = document.documentElement;
  const body = document.body;
  if (!body) return;
  root.dataset.chineseHints = 'false';
  const escapeRx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const keys = Object.keys(glossary).sort((a, b) => b.length - a.length);
  const pattern = new RegExp('(^|[^A-Za-z0-9_])(' + keys.map(escapeRx).join('|') + ')(?=$|[^A-Za-z0-9_])', 'gi');
  const lookup = new Map(Object.entries(glossary).map(([k, v]) => [k.toLowerCase(), v]));
  const skipped = 'script,style,noscript,textarea,pre,code,input,select,kbd,samp,svg,.csp-hint-term,.csp-zh-hint,.csp-hint-toggle,[lang="zh-CN"],[contenteditable="true"]';
  function annotate(container) {
    if (container.nodeType === 1 && container.closest(skipped)) return;
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && !n.parentElement.closest(skipped) && n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) nodes.push(node);
    for (const n of nodes) {
      const value = n.nodeValue;
      pattern.lastIndex = 0;
      let m, last = 0, fragment = null;
      while ((m = pattern.exec(value))) {
        fragment ||= document.createDocumentFragment();
        const start = m.index + m[1].length;
        fragment.append(document.createTextNode(value.slice(last, start)));
        const term = document.createElement('span');
        term.className = 'csp-hint-term';
        term.append(document.createTextNode(m[2]));
        const hint = document.createElement('span');
        hint.className = 'csp-zh-hint';
        hint.lang = 'zh-CN';
        hint.textContent = lookup.get(m[2].toLowerCase());
        term.append(hint);
        fragment.append(term);
        last = start + m[2].length;
      }
      if (fragment) {
        fragment.append(document.createTextNode(value.slice(last)));
        n.replaceWith(fragment);
      }
    }
  }
  function sendToFrame() {
    const frame = document.querySelector('#lesson-frame');
    if (frame?.contentWindow) frame.contentWindow.postMessage({ type: 'csp:set-word-hints', enabled: root.dataset.chineseHints === 'true' }, location.protocol === 'file:' ? '*' : location.origin);
  }
  function setHints(enabled) {
    root.dataset.chineseHints = String(enabled);
    document.querySelectorAll('.csp-hint-toggle').forEach(b => {
      b.setAttribute('aria-pressed', String(enabled));
      b.textContent = 'Chinese word hints: ' + (enabled ? 'On' : 'Off');
    });
    sendToFrame();
  }
  function makeToggle() {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'csp-hint-toggle';
    b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-label', 'Chinese word hints');
    b.textContent = 'Chinese word hints: Off';
    b.addEventListener('click', () => setHints(root.dataset.chineseHints !== 'true'));
    return b;
  }
  window.CSPWordHints = { set: setHints, makeToggle };
  if (!embedded && !window.CSP_DIRECT_LESSON) {
    const host = document.querySelector('.topbar-right') || document.querySelector('.csp-direct-nav');
    if (host) host.prepend(makeToggle());
  }
  window.addEventListener('message', event => {
    if (event.origin !== location.origin) return;
    if (embedded && event.source === parent && event.data?.type === 'csp:set-word-hints') setHints(event.data.enabled === true);
    if (!embedded && event.source === document.querySelector('#lesson-frame')?.contentWindow && event.data?.type === 'csp:lesson-ready') sendToFrame();
  });
  document.querySelector('#lesson-frame')?.addEventListener('load', sendToFrame);
  annotate(body);
  const pending = new Set();
  let scheduled = false;
  let disposed = false;
  function observeBody() {
    if (disposed || !body.isConnected || body.ownerDocument !== document) return;
    try {
      observer.observe(body, { subtree: true, childList: true, characterData: true });
    } catch (error) {
      // A frame may be torn down between the connectivity check and observe().
      if (error.name !== 'TypeError') throw error;
    }
  }
  const observer = new MutationObserver(records => {
    if (disposed) return;
    for (const record of records) {
      if (record.type === 'characterData') {
        const p = record.target.parentElement;
        if (p && !p.closest(skipped)) pending.add(p);
      } else for (const n of record.addedNodes) {
        const p = n.nodeType === 1 ? n : n.parentElement;
        if (p && !p.closest(skipped)) pending.add(p);
      }
    }
    if (!pending.size || scheduled) return;
    scheduled = true;
    queueMicrotask(() => {
      scheduled = false;
      if (disposed) return;
      const work = [...pending];
      pending.clear();
      observer.disconnect();
      work.forEach(n => { if (n.isConnected) annotate(n); });
      observeBody();
    });
  });
  observeBody();
  window.addEventListener('pagehide', () => { disposed = true; observer.disconnect(); pending.clear(); });
  window.addEventListener('pageshow', () => { disposed = false; observeBody(); });
})();
