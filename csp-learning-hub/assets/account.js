/* Same-origin account service. The learning shell waits for this before loading a lesson. */
(() => {
  'use strict';
  const root = new URL('../', document.currentScript.src);
  const endpoint = new URL('api/index.php', root);
  const A = window.CSPAccount = {user:null, csrf:'', available:false, root};
  A.request = async (action, body, query={}) => {
    const url = new URL(endpoint); url.searchParams.set('action', action);
    Object.entries(query).forEach(([k,v])=>url.searchParams.set(k,v));
    const response = await fetch(url, {credentials:'same-origin', cache:'no-store',keepalive:body!==undefined,
      ...(body === undefined ? {} : {method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':A.csrf},body:JSON.stringify(body)})});
    let data; try {data=await response.json();} catch {throw new Error('Account service unavailable. Open the PHP preview at http://127.0.0.1:8080.');}
    if(!response.ok){const error=new Error(data.error||'Unable to complete this request.');error.status=response.status;throw error;}
    return data;
  };
  A.ready = A.request('session').then(data=>{Object.assign(A,data,{available:true});return A;}).catch(error=>{A.error=error.message;return A;});
  A.lessonState = async id => {
    await A.ready;
    if(!A.available)throw new Error(A.error);
    if(!A.user)return {};
    const data=await A.request('progress',undefined,{lesson:id});
    if(data.user_id!==A.user.id)throw new Error('Your account changed. Reload this page.');
    return data.state;
  };
  A.syncDrafts = async () => {
    if(!A.user)return;
    const prefix=`csp:progress:${A.user.id}:`;
    for(const key of Object.keys(localStorage).filter(k=>k.startsWith(prefix))){
      const saved=JSON.parse(localStorage.getItem(key));if(!saved?.dirty)continue;
      const pending=JSON.parse(saved.state.$pending||'{}');
      for(const record of Object.values(pending))await A.request('attempt',{...record,expected_user:A.user.id});
      saved.state.$pending='{}';
      await A.request('progress',{lesson_id:key.slice(prefix.length),state:saved.state,expected_user:A.user.id});
      saved.dirty=false;localStorage.setItem(key,JSON.stringify(saved));
    }
  };
  const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  A.nav = async () => {
    await A.ready;
    document.querySelectorAll('[data-account-nav]').forEach(host=>{
      host.innerHTML=`<a href="scores.html">My scores</a><a href="account.html">${A.user?esc(A.user.name):'Sign in / Register'}</a>`;
    });
  };
  document.addEventListener('DOMContentLoaded',A.nav);
  A.announce = () => {try{localStorage.setItem('csp:account-change',JSON.stringify({id:A.user?.id||'',at:Date.now()}));}catch{}};
  window.addEventListener('storage',event=>{if(event.key==='csp:account-change')location.reload();});
})();
