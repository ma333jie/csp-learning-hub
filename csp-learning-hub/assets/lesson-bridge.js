/* Keep the same exercise usable in the learning shell or as a separate page. */
(() => {
  'use strict';
  const embedded=window.self!==window.top;
  document.documentElement.dataset.embedded=String(embedded);
  document.documentElement.lang='en';
  const script=document.currentScript||document.querySelector('script[src$="lesson-bridge.js"]');
  const home=new URL('../index.html',script.src);
  document.querySelectorAll('a[href]').forEach(link=>{if(link.origin===location.origin&&link.pathname===home.pathname){link.dataset.cspHome='';if(embedded)link.target='_top';}});
  if(embedded){parent.postMessage({type:'csp:lesson-ready',title:document.title,path:location.pathname},location.protocol==='file:'?'*':location.origin);}
  else{const nav=document.createElement('nav');nav.className='csp-direct-nav';nav.setAttribute('aria-label','Learning navigation');const link=document.createElement('a');link.href=home.href;link.textContent='← CSP Studio · Learning directory';nav.append(link);if(window.CSPWordHints)nav.append(window.CSPWordHints.makeToggle());document.body.prepend(nav);}
})();
