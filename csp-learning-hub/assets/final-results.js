/* Completed activities use the authenticated profile name, never a manually entered name. */
(() => {
  'use strict';
  const P=window.CSPProgress;
  if(!P)return;
  const key='$final-results';
  let results;
  try{results=JSON.parse(P.storage.getItem(key)||'{}');}catch{results={};}
  const report=P.report.bind(P),restart=P.newAttempt.bind(P);
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const root=P.lessonRoot;
  let scheduled=false,scrollTo=null;
  function schedule(id){
    if(id)scrollTo=id;
    if(scheduled)return;
    scheduled=true;
    queueMicrotask(()=>{scheduled=false;render();});
  }
  function render(){
    // The encoding result document already has a dedicated name and score panel.
    if(P.lesson.id==='encoding'&&location.pathname.endsWith('/results.html'))return;
    let host=document.querySelector('#csp-final-results');
    const entries=P.lesson.components.filter(c=>results[c.id]?.completed);
    if(!entries.length){host?.remove();scrollTo=null;return;}
    if(!host){host=document.createElement('section');host.id='csp-final-results';host.setAttribute('aria-label','Completed activity results');document.body.append(host);}
    host.innerHTML=entries.map(c=>{const r=results[c.id];return `<article class="csp-final-card" id="final-${c.id}" tabindex="-1"><p class="csp-final-kicker">FINAL RESULT · ${esc(P.lesson.title)}</p><h2>${esc(c.title)} complete!</h2><div class="csp-final-record"><div><span>${P.user?'Name':'Player'}</span><strong data-final-user>${esc(P.user?.name||'Guest')}</strong></div><div><span>Score</span><strong data-final-score>${r.points} / ${r.max_points}</strong></div><div><span>Result</span><strong>${Math.round(r.points/r.max_points*100)}%</strong></div></div><p>${r.answered} / ${r.total} questions completed. Review the feedback to see what to practice next.</p><p class="csp-final-save">${P.user?'Your save status is shown in the account bar at the top of this page.':'Guest practice is not saved to an account. Sign in before starting to keep your scores.'}</p><a href="${new URL(P.user?'scores.html':'account.html',root)}">${P.user?'View my scores':'Sign in / Register'} →</a></article>`;}).join('');
    if(scrollTo){const node=document.getElementById('final-'+scrollTo);scrollTo=null;node?.focus({preventScroll:true});node?.scrollIntoView({block:'center',behavior:'instant'});}
  }
  P.report=(id,data)=>{
    report(id,data);
    const c=P.lesson.components.find(c=>c.id===id);
    if(!c)return;
    if(data.completed&&data.answered===data.total){
      const changed=JSON.stringify(results[id])!==JSON.stringify(data);
      results[id]={...data};P.storage.setItem(key,JSON.stringify(results));schedule(changed?id:null);
    }else if(results[id]){delete results[id];P.storage.setItem(key,JSON.stringify(results));schedule();}
  };
  P.newAttempt=id=>{restart(id);delete results[id];P.storage.setItem(key,JSON.stringify(results));schedule();};
  P.renderFinalResults=()=>schedule();
})();
