/* Account-scoped lesson state; grades are reported only by explicit assessment actions. */
(() => {
  'use strict';
  const script=document.currentScript, root=new URL('../',script.src);
  const manifest=window.CSP_ASSESSMENTS;
  const lesson=manifest.find(l=>new URL(l.path,root).pathname===location.pathname)||manifest.find(l=>location.pathname.startsWith(new URL(l.path.substring(0,l.path.lastIndexOf('/')+1),root).pathname)&&['encoding','compression'].includes(l.id));
  if(!lesson)return;
  let shell;
  try{if(parent!==window&&parent.CSPAccount)shell=parent;}catch{}
  if(!shell){const url=new URL('learn.html',root);url.searchParams.set('lab',lesson.id);url.searchParams.set('page',location.pathname.substring(root.pathname.length));location.replace(url);}
  const account=shell?.CSPAccount, user=account?.user||null;
  const key=`csp:progress:${user?.id||'guest'}:${lesson.id}`;
  let state={...(shell?.CSP_LESSON_STATE||{})}, dirty=false, invalid=false, running=false, timer;
  try{const local=JSON.parse(localStorage.getItem(key));if(local&&(!user||local.dirty)){state=local.state||{};dirty=!!user&&!!local.dirty;}}catch{}
  state.$attempts??='{}';state.$pending??='{}';
  let attempts=JSON.parse(state.$attempts),pending=JSON.parse(state.$pending);
  const status=(message,error=false)=>{shell?.postMessage({type:'csp:save-status',message,error},location.origin);const node=document.querySelector('#csp-save-status');if(node){node.textContent=message;node.dataset.error=String(error);}};
  function persist(){state.$attempts=JSON.stringify(attempts);state.$pending=JSON.stringify(pending);if(shell)shell.CSP_LESSON_STATE={...state};try{localStorage.setItem(key,JSON.stringify({state,dirty}));}catch{status('Browser storage is full. Keep this page open until saved.',true);}}
  function changed(){dirty=!!user;persist();clearTimeout(timer);timer=setTimeout(flush,500);}
  async function flush(){
    if(running||invalid||!user)return;
    if(!dirty&&!Object.keys(pending).length)return;
    running=true;status('Saving to your account…');
    try{
      for(const [id,record] of Object.entries({...pending})){
        await account.request('attempt',{...record,expected_user:user.id});
        if(pending[id]?.revision===record.revision)delete pending[id];
      }
      state.$pending=JSON.stringify(pending);const snapshot=JSON.stringify(state);
      await account.request('progress',{lesson_id:lesson.id,state:JSON.parse(snapshot),expected_user:user.id});
      dirty=JSON.stringify(state)!==snapshot||Object.keys(pending).length>0;persist();
      status(dirty?'Saving to your account…':'Saved to your account');
    }catch(error){if([401,409].includes(error.status))invalid=true;status(error.message+' Use Retry save after checking your connection.',true);}
    finally{running=false;if(dirty&&!invalid)clearTimeout(timer),timer=setTimeout(flush,5000);}
  }
  const storage={getItem:k=>Object.hasOwn(state,k)?state[k]:null,setItem(k,v){state[k]=String(v);changed();},removeItem(k){delete state[k];changed();}};
  const P=window.CSPProgress={storage,user,lesson,flush,
    newAttempt(id){delete attempts[id];changed();},
    report(id,{points,max_points,answered,total,completed}){
      if(invalid)return;const c=lesson.components.find(c=>c.id===id);
      if(!c||c.max_score!==max_points||c.total_questions!==total)throw new Error(`Assessment configuration mismatch: ${lesson.id}/${id}`);
      const signature=JSON.stringify([points,max_points,answered,total,completed]);let a=attempts[id];
      if(a?.signature===signature)return;
      if(!a||a.completed)a={id:crypto.randomUUID(),revision:0};
      a={...a,signature,completed,revision:a.revision+1};attempts[id]=a;
      if(user)pending[a.id]={id:a.id,lesson_id:lesson.id,component_id:id,points,max_points,answered,total,completed,revision:a.revision};
      changed();if(user)flush();if(!user)status('Guest practice · Sign in before starting to save account scores.');
    }
  };
  // Names come from the account, without importing anonymous scores.
  if(user){
    for(const k of ['apCspEncodingLabV3','apCspCompressionLessonV4']){
      const v=JSON.parse(storage.getItem(k)||'{"questions":{}}');v.studentName=user.name;storage.setItem(k,JSON.stringify(v));
    }
    storage.setItem('binaryTutorSingleStudentV2',JSON.stringify({name:user.name,grade:user.class_code,locked:true}));
  }
  document.addEventListener('DOMContentLoaded',()=>{
    const bar=document.createElement('div');bar.className='csp-save-bar';
    const msg=document.createElement('span');msg.id='csp-save-status';msg.setAttribute('role','status');msg.textContent=user?'Account connected · '+user.name:'Guest practice · Sign in to save scores to an account.';
    const link=document.createElement('a');link.href=new URL(user?'scores.html':'account.html',root);link.target='_top';link.textContent=user?'My scores':'Sign in / Register';
    const retry=document.createElement('button');retry.type='button';retry.textContent='Retry save';retry.onclick=flush;retry.hidden=!user;bar.append(msg,link,retry);document.body.prepend(bar);
    // Persist form drafts in lessons that do not have their own answer model.
    const draft=JSON.parse(storage.getItem('$forms')||'{}');
    const identity=(input,index)=>input.id||`${input.name||input.tagName}:${['radio','checkbox'].includes(input.type)?input.value:''}:${index}`;
    const fields=()=>[...document.querySelectorAll('input:not([type=password]):not([type=file]),select,textarea')];
    fields().forEach((input,index)=>{const v=draft[identity(input,index)];if(v!==undefined){if(['radio','checkbox'].includes(input.type))input.checked=v;else input.value=v;}if(user&&/student.?name/i.test(input.id))input.value=user.name;});
    function saveForms(){const values={};fields().forEach((input,index)=>{values[identity(input,index)]=['radio','checkbox'].includes(input.type)?input.checked:input.value;});storage.setItem('$forms',JSON.stringify(values));}
    document.addEventListener('input',saveForms);document.addEventListener('change',saveForms);document.addEventListener('reset',()=>setTimeout(saveForms,0));
    flush();
  });
  window.addEventListener('online',flush);window.addEventListener('pagehide',()=>{clearTimeout(timer);persist();});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush();});
})();
