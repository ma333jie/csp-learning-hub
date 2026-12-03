/* Compatibility for saved learn.html links: open the actual lesson document. */
(() => {
  const root=new URL('../',document.currentScript.src),params=new URLSearchParams(location.search);
  const lesson=[...CSP_LESSONS,...(window.CSP_LEGACY_LESSONS||[])].find(l=>l.id===params.get('lab'));
  if(!lesson){document.querySelector('#route-message').textContent='This lesson was not found. Choose a lesson from the course directory.';return;}
  let target=new URL(lesson.path,root);
  const page=params.get('page');
  if(page&&['encoding','compression'].includes(lesson.id)){
    const requested=new URL(page,root),folder=target.pathname.slice(0,target.pathname.lastIndexOf('/')+1);
    if(requested.origin===root.origin&&requested.pathname.startsWith(folder)&&requested.pathname.endsWith('.html')&&!requested.pathname.slice(folder.length).includes('/'))target=requested;
  }
  target.hash=location.hash;location.replace(target.href);
})();
