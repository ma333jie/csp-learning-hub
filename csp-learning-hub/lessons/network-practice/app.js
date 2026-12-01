(() => {
  'use strict';
  const { topics, catalog, version } = window.NETWORK_PRACTICE;
  const main = document.querySelector('#main');
  const storageKey = 'csp-network-practice-v1';
  const labels = { 1: 'Foundation', 2: 'Apply', 3: 'Challenge' };
  const questions = topics.flatMap(t => t.questions);
  const byId = new Map(questions.map(q => [q.id, q]));
  const topicOf = qid => topics.find(t => t.questions.some(q => q.id === qid));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, x => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[x]));
  const letters = values => values.map(i => 'ABCD'[i]).join('、');
  const same = (a,b) => a.length === b.length && [...a].sort().every((v,i) => v === [...b].sort()[i]);
  const fresh = () => ({ version, assist:false, attempts:{}, wrong:{}, best:{} });
  let state = fresh();
  let canStore = true;
  let homeLevel = 0;
  let homeType = 'all';
  let catalogQuery = '';
  let catalogTopic = 'all';
  let catalogUsage = 'all';
  try {
    const saved = JSON.parse(CSPProgress.storage.getItem(storageKey) || 'null');
    if (saved?.version === version) {
      state.assist = saved.assist === true;
      if (saved.attempts && typeof saved.attempts === 'object') {
        for (const t of topics) {
          const old = saved.attempts[t.id];
          if (!old || typeof old !== 'object') continue;
          const answers = {}, drafts = {};
          for (const q of t.questions) {
            const valid = a => Array.isArray(a) && a.length <= q.answer.length && new Set(a).size === a.length && a.every(i => Number.isInteger(i) && i >= 0 && i < 4);
            if (valid(old.answers?.[q.id]?.selected) && old.answers[q.id].selected.length === q.answer.length) {
              const selected = old.answers[q.id].selected;
              answers[q.id] = { selected, correct:same(selected,q.answer) };
            }
            if (valid(old.drafts?.[q.id])) drafts[q.id] = old.drafts[q.id];
          }
          state.attempts[t.id] = { answers, drafts, position:Number.isInteger(old.position) ? Math.min(4,Math.max(0,old.position)) : 0 };
        }
      }
      if (saved.wrong && typeof saved.wrong === 'object') {
        for (const [qid, record] of Object.entries(saved.wrong)) {
          if (byId.has(qid) && Array.isArray(record?.selected) && record.selected.every(i => Number.isInteger(i) && i>=0 && i<4)) state.wrong[qid] = { selected:record.selected, resolved:record.resolved===true };
        }
      }
      if (saved.best && typeof saved.best === 'object') for (const t of topics) if (Number.isInteger(saved.best[t.id]) && saved.best[t.id]>=0 && saved.best[t.id]<=5) state.best[t.id] = saved.best[t.id];
    }
  } catch { canStore = false; }
  function save() {
    try { CSPProgress.storage.setItem(storageKey,JSON.stringify(state)); canStore = true; }
    catch { canStore = false; }
    const status = document.querySelector('#save-status');
    status.textContent = canStore ? 'Progress saved in this browser' : 'Storage is unavailable; you can still practice';
    status.classList.toggle('storage-warning', !canStore);
    document.querySelector('#wrong-count').textContent = Object.values(state.wrong).filter(x => !x.resolved).length;
  }
  const announce = text => { document.querySelector('#live').textContent = text; };
  function updateAssist() {
    document.body.classList.toggle('assisted',state.assist);
    const button = document.querySelector('#assist');
    button.setAttribute('aria-pressed',String(state.assist));
    button.querySelector('b').textContent = state.assist ? 'On' : 'Off';
  }
  document.querySelector('#assist').addEventListener('click',() => {
    state.assist = !state.assist;
    updateAssist(); save();
    announce(state.assist ? 'Reading assist is on. Keywords in questions and options are enlarged.' : 'Reading assist is off.');
  });
  const attempt = t => state.attempts[t.id] ||= { answers:{}, drafts:{}, position:0 };
  const completed = t => Object.keys(state.attempts[t.id]?.answers || {}).length;
  const score = t => Object.values(state.attempts[t.id]?.answers || {}).filter(a=>a.correct).length;
  const questionLink = (t,index=0) => `#topic/${t.id}/${index}`;
  const currentLink = t => questionLink(t,state.attempts[t.id]?.position || 0);
  const badge = level => `<span class="tag l${level}">${labels[level]}</span>`;
  const sourceLabel = q => q.source === 'original' ? `PDF Source question #${q.originalNumber}` : 'Practice question';
  const allTypes = [...new Set(questions.map(q=>q.type))];
  const optionKeywords = [
    'World Wide Web','Internet Protocol','IP address','IP addresses','IPv4','IPv6','Internet','WWW','DNS','IETF','TCP','IP',
    'open standards','open protocols','standard protocols','common standard','communication protocols','proprietary','standardized','standardize',
    'bandwidth','bits per second','Mbps','bps','latency','connection speeds','maximum','minimum','at most','at least','fewer','greater','shorter',
    'fault-tolerant','fault tolerance','redundant routing','redundant paths','multiple paths','different paths','same path','single path',
    'packet','packets','metadata','routing','router','routers','reassembled','reassembly','reassemble','specified order','any order','proper order',
    'address space','addresses','subdomain','domain','linked pages','Web pages','Web site','Web server','network','networks','protocol','protocols',
    'different manufacturers','same operating system','centralized','central monitoring computer','encrypted','encryption','decrypt','decryption',
    'certificate authority','digital certificate','simulation','simulations','directly','intermediate devices','additional computers','additional devices',
    'failed','fail','fails','failure','unavailable','removed','broken','cannot','not','no','never','only','every','all','each','always','guarantees','guarantee','prevents','eliminate',
    'same','different','both','neither','one','two','three','four','five','six','single','Configuration I','Configuration II',
    'font name','document title','browser bookmark','colors','people','photo pixels','copyright','copyrighted','malicious software',
    'correct order','position information','shared set of rules','common communication rules','grow','more connected users',
    'number of files','number of folders','meters per second','files stored per folder','devices per classroom','large files','decrease','increase',
    'printed on paper','decrypted message','forwarding','price','hexadecimal','binary data','binary information','link speed','transfer time','public data'
  ];
  function highlightText(text,terms,extraPatterns=[]) {
    const words = [...new Set(terms)].filter(Boolean).sort((a,b)=>b.length-a.length);
    if (!words.length && !extraPatterns.length) return esc(text);
    const choices = [...words.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')),...extraPatterns];
    const pattern = new RegExp(`(?<![A-Za-z0-9])(?:${choices.join('|')})(?![A-Za-z0-9])`,'gi');
    let previous=0, result='', match;
    while ((match=pattern.exec(text))) {
      result += esc(text.slice(previous,match.index)) + `<mark>${esc(match[0])}</mark>`;
      previous=match.index+match[0].length;
    }
    return result+esc(text.slice(previous));
  }
  function highlight(q) {
    return highlightText(q.stem,[...(q.highlights || []),'NOT','minimum','Select two answers','connections','devices']);
  }
  function highlightOption(text,t,q) {
    if (/^\s*(?:[A-Z](?:\s*[→–-]\s*[A-Z])+|[A-Z]\s+and\s+[A-Z]|[IVX]+(?:\s+and\s+[IVX]+)?|\d+(?:\.\d+)?(?:\s*(?:Mbps|bps))?)\s*$/i.test(text)) return `<mark>${esc(text)}</mark>`;
    return highlightText(text,[...optionKeywords,...t.keywords.map(k=>k.en),...(q.highlights||[])],[
      '[A-Za-z0-9-]+(?:\\.[A-Za-z0-9-]+)+',
      '\\d+(?:\\.\\d+)?',
      '[A-Z](?:\\s*→\\s*[A-Z])+',
      'devices?\\s+[A-Z](?:\\s+and\\s+[A-Z])?'
    ]);
  }
  function graphSvg(q) {
    const g=q.graph;
    const count=g.nodes.length;
    const positions = Object.fromEntries(g.nodes.map((node,i)=>[node,g.positions?.[node] || [220+155*Math.cos(-Math.PI/2+i*2*Math.PI/count),135+97*Math.sin(-Math.PI/2+i*2*Math.PI/count)]]));
    const maxX=Math.max(...Object.values(positions).map(p=>p[0]));
    const maxY=Math.max(...Object.values(positions).map(p=>p[1]));
    const w=Math.max(440,maxX+35),h=Math.max(270,maxY+35);
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(q.imageAlt || `Network diagram: ${g.edges.map(e=>e.join('  and  ')).join('；')}`)}"><title>${esc(q.imageAlt || 'Network connection diagram')}</title>${g.edges.map(([a,b])=>`<line class="graph-edge" x1="${positions[a][0]}" y1="${positions[a][1]}" x2="${positions[b][0]}" y2="${positions[b][1]}"/>`).join('')}${g.nodes.map(n=>`<circle class="graph-node" cx="${positions[n][0]}" cy="${positions[n][1]}" r="19"/><text class="graph-label" x="${positions[n][0]}" y="${positions[n][1]+5}" text-anchor="middle">${esc(n)}</text>`).join('')}</svg>`;
  }
  function figure(q) {
    if (!q.image && !q.graph) return '';
    return `<figure class="figure ${[35,36].includes(q.originalNumber)?'complex-figure':''}">${q.image ? `<img src="${esc(q.image)}" alt="${esc(q.imageAlt || 'Question diagram')}" loading="eager">` : graphSvg(q)}<figcaption>${q.source === 'original' ? `Source diagram · PDF page  ${q.page} ` : 'Practice diagram · Lines represent direct communication links'}</figcaption></figure>`;
  }
  function home() {
    const done=topics.reduce((sum,t)=>sum+completed(t),0);
    const selected=questions.filter(q=>q.source==='original').length;
    const visible=topics.filter(t=>(!homeLevel || t.level===homeLevel) && (homeType==='all'||t.questions.some(q=>q.type===homeType)));
    const resume=topics.find(t=>completed(t)>0 && completed(t)<5) || topics.find(t=>completed(t)<5) || topics[0];
    main.innerHTML=`<section class="hero"><div><p class="eyebrow">THE INTERNET · FROM WORDS TO UNDERSTANDING</p><h1>One concept at a time.<br>Understand networks <em>through practice.</em></h1><p class="lead">${topics.length}  concepts with  5  questions each. Build understanding with practice,<br>then try  PDF source questions, moving from simple to complex.</p><div class="hero-actions"><a class="primary" href="${currentLink(resume)}">${done?'Continue practice':'Start the first group'} <span>↗</span></a><a class="text-button" href="#catalog">Explore the source question index →</a></div><p class="assist-note">Turn on reading assist to enlarge keywords in questions and options.</p></div><div class="hero-visual" aria-hidden="true"><span class="visual-note">LEARN → APPLY → CONNECT</span><svg viewBox="0 0 400 245"><g fill="none" stroke="#a4b594" stroke-width="1.5"><path d="M72 122L195 67L323 120L197 183Z"/><path d="M72 122H323M195 67L197 183" stroke-dasharray="5 5"/></g><g fill="#f9f9f0" stroke="#708963"><circle cx="72" cy="122" r="25"/><circle cx="195" cy="67" r="25"/><circle cx="323" cy="120" r="25"/><circle cx="197" cy="183" r="25"/></g><g fill="#244f3e" font-family="monospace" font-size="13" text-anchor="middle"><text x="72" y="127">IP</text><text x="195" y="72">DNS</text><text x="323" y="125">WEB</text><text x="197" y="188">TCP</text></g><rect x="163" y="111" width="64" height="26" rx="6" fill="#244f3e"/><text x="195" y="128" text-anchor="middle" fill="#fff" font-family="monospace" font-size="10">PACKET</text></svg><span class="visual-caption">Small packets connect an entire network.</span></div></section>
      <section class="overview" aria-label="Question bank and progress"><div class="stat"><strong>${topics.length}</strong><span>Concepts<br>Each has  5  questions</span></div><div class="stat"><strong>${questions.length}</strong><span>Practice questions<br>${questions.length-selected} Authored + ${selected} Source question</span></div><div class="stat"><strong>${topics.filter(t=>completed(t)===5).length}</strong><span>Concepts completed<br>Choose any concept</span></div><div class="progress-summary"><div><span>My progress</span><span>${done} / ${questions.length}</span></div><div class="meter"><span style="width:${done/questions.length*100}%"></span></div></div></section>
      <section aria-labelledby="topics-title"><div class="section-head"><div><h2 id="topics-title">Start with the foundations. Build from there.</h2><p>Concepts progress in difficulty. Each group begins with practice and then source questions.</p></div><div class="filter-row" role="group" aria-label="Filter concepts by difficulty">${[0,1,2,3].map(l=>`<button type="button" data-action="filter-level" data-level="${l}" aria-pressed="${homeLevel===l}">${l?labels[l]:'All'}</button>`).join('')}</div></div><div class="catalog-tools"><label for="type-filter" class="sr-only">Filter concepts by question type</label><select id="type-filter"><option value="all">All question types</option>${allTypes.map(x=>`<option ${homeType===x?'selected':''}>${esc(x)}</option>`).join('')}</select><span class="filters-caption">Showing  ${visible.length}  concepts · Jump to any group</span></div><div class="topic-grid">${visible.map(t=>{
        const index=topics.indexOf(t), n=completed(t), original=t.questions.filter(q=>q.source==='original').length;
        return `<article class="topic-card"><div class="card-top"><span class="topic-number">${String(index+1).padStart(2,'0')}</span>${n===5?'<span class="tag complete">✓ Complete</span>':badge(t.level)}</div><p class="en">${esc(t.en)}</p><h3>${esc(t.title)}</h3><p class="topic-desc">${esc(t.description)}</p><div class="topic-path"><b>${5-original}  practice</b><span>→</span><b>${original}  source</b><span>· ${esc(t.type)}</span></div><div class="card-bottom"><small>${n?`Complete ${n}/5 · Correct ${score(t)}`:'Foundation → Apply → Reasoning'}</small><a href="${n===5?`#result/${t.id}`:currentLink(t)}">${n===5?'View results':n?'Continue practice':'Start group'} ↗</a></div></article>`;
      }).join('')}</div></section><aside class="route-note"><strong>About this question bank</strong><p>PDF  has  42  questions; this collection uses  ${selected}  and keeps  ${42-selected}  similar questions in reserve. Each concept uses at most  3  source questions, with practice questions bringing the total to  5  per group. Source wording and diagrams are retained; explanations and difficulty ratings are authored for this exercise.PDF has no official answer key; answers are inferred from the questions and diagrams.</p></aside>`;
  }
  function quiz(t,index) {
    const a=attempt(t); a.position=index; save();
    const q=t.questions[index], response=a.answers[q.id], selected=response?.selected || a.drafts[q.id] || [];
    const multi=q.answer.length>1;
    const readWords=t.keywords.filter(k=>q.stem.toLowerCase().includes(k.en.toLowerCase()));
    const firstOriginal=t.questions.findIndex(x=>x.source==='original');
    main.innerHTML=`<div class="breadcrumb"><a href="#home">All concepts</a><span>/</span><span>Group ${topics.indexOf(t)+1} · ${esc(t.title)}</span></div><div class="quiz-heading"><div><p class="eyebrow">ONE CONCEPT · FIVE STEPS</p><h1>${esc(t.title)}</h1><p>${esc(t.description)}</p></div><a class="secondary" href="#catalog" aria-label="View source classification">Source question index ↗</a></div><div class="quiz-layout"><aside class="sidebar"><nav class="path-list" aria-label="Five questions in this group">${t.questions.map((item,i)=>`${i===0?'<p class="path-label">01 · Practice first</p>':i===firstOriginal?'<p class="path-label">02 · Challenge PDF Source question</p>':''}<a href="${questionLink(t,i)}" class="step ${i===index?'current':''} ${a.answers[item.id]?(a.answers[item.id].correct?'correct':'wrong'):''}" ${i===index?'aria-current="step"':''}><span class="step-number">${a.answers[item.id]?(a.answers[item.id].correct?'✓':'×'):i+1}</span><span class="step-label">${item.source==='original'?`Source question #${item.originalNumber}`:`Authored ${i+1}`}<small>${labels[item.difficulty]} · ${item.answer.length>1?'Choose two':'Choose one'}</small></span></a>`).join('')}</nav><p class="sidebar-note"><b>Reading tips</b><br>Reading assist enlarges keywords in questions and options.<br>Select your answer(s), then click Submit answer.<br>Read the feedback after submitting. Your first submission counts.<br>Completed in this group:  ${completed(t)} / 5  questions.</p></aside><div><article class="quiz-card" aria-labelledby="question-prompt"><div class="question-meta"><span class="source ${q.source==='original'?'original':''}">${sourceLabel(q)}</span>${badge(q.difficulty)}<span>${esc(q.type)} · ${multi?'Choose two':'Choose one'}</span><span class="counter">0${index+1} <span>/ 05</span></span></div><p class="prompt-label">${multi?'Choose exactly two correct options. Both must be correct.':'Read the question and choose the best answer.'}</p><h2 class="question-stem" id="question-prompt" lang="en">${highlight(q)}</h2>${readWords.length?`<div class="read-words" aria-label="Question vocabulary hints">${readWords.map(k=>`<span><b lang="en">${esc(k.en)}</b><span class="csp-zh-hint" lang="zh-CN">${esc(k.zh)}</span></span>`).join('')}</div>`:''}${figure(q)}<div class="options" role="group" aria-label="${multi?'Choose two answers':'Choose one answer'}">${q.options.map((option,i)=>`<button type="button" class="option ${selected.includes(i)?'selected':''} ${response&&q.answer.includes(i)?'correct':''} ${response&&selected.includes(i)&&!q.answer.includes(i)?'incorrect':''}" data-action="choose" data-choice="${i}" aria-pressed="${selected.includes(i)}" ${response?'disabled':''}><span class="option-key">${'ABCD'[i]}</span><span class="option-text" lang="en">${highlightOption(option,t,q)}${q.optionImages?.[i]?`<img class="option-image" src="${esc(q.optionImages[i])}" alt="${esc(q.optionImageAlts?.[i] || `Option  ${'ABCD'[i]}  network diagram`)}">`:''}</span>${response&&q.answer.includes(i)?'<span class="answer-icon" aria-label="Correct answer">✓</span>':response&&selected.includes(i)?'<span class="answer-icon" aria-label="Incorrect choice">×</span>':''}</button>`).join('')}</div>${multi&&!response?`<p class="multi-note" role="status">Selected  ${selected.length} / 2  · Click again to deselect</p>`:''}${response?`<section class="feedback ${response.correct?'':'wrong'}" role="status"><strong>${response.correct?'✓ Correct':'Take another look'} · Correct answer: ${letters(q.answer)}</strong><p>${esc(q.explanation)}</p><details><summary>Explain each option</summary><ul>${q.optionNotes.map((note,i)=>`<li><b>${'ABCD'[i]}.</b> ${esc(note)}</li>`).join('')}</ul></details><p class="answer-origin">${q.source==='original'?`Source: TB_Networkmcq.pdf, page ${q.page}, question ${q.originalNumber}  . Answers and explanations are inferred for this exercise.`:'This practice question was written for this concept.'}</p></section>`:''}<div class="quiz-bottom"><p>${response?'Submitted · Expand the feedback for each option':'A–D / 1–4  select; Enter  submit'}<br>${response?'Press  Enter  to continue':multi?'Choose exactly two options':'You can change your selection before submitting'}</p><div class="bottom-actions">${index>0?`<a class="secondary" href="${questionLink(t,index-1)}">Previous question</a>`:''}${response?`<a class="primary" data-next href="${index===4?`#result/${t.id}`:questionLink(t,index+1)}">${index===4?'View group results':'Next question'} →</a>`:`<button type="button" class="primary" data-action="submit" ${selected.length===q.answer.length?'':'disabled'}>Submit answer →</button>`}</div></div></article><p class="quiz-footnote">Group order: practice  → Source question ·  has  5  questions · There is no time limit. Move freely between questions. Reading assist only changes display.</p></div></div>`;
  }
  function result(t) {
    const a=attempt(t), n=completed(t), s=score(t);
    if (n===5) { state.best[t.id]=Math.max(state.best[t.id]||0,s); save(); }
    const next=topics[topics.indexOf(t)+1];
    const missing=t.questions.findIndex(q=>!a.answers[q.id]);
    main.innerHTML=`<div class="breadcrumb"><a href="#home">All concepts</a><span>/</span><span>Group results</span></div><section class="topic-result"><div class="result-card"><p class="eyebrow">${n===5?'ONE CONCEPT COMPLETED':'KEEP EXPLORING'}</p><h1>${esc(t.title)}</h1><p class="lead">${n===5?'You have finished this group. Review what you understand and what needs another look.':`Complete ${n} / 5  questions; finish the remaining questions to complete this group.`}</p><div class="big-score">${s}<small> / ${n===5?5:n} Correct</small></div>${state.best[t.id]!==undefined?`<p class="lead">Best score for this group: ${state.best[t.id]} / 5</p>`:''}<p class="takeaway"><b>Remember the concept</b><br>${esc(t.takeaway)}</p><div class="result-actions">${missing>=0?`<a class="primary" href="${questionLink(t,missing)}">Continue unfinished questions →</a>`:next?`<a class="primary" href="${questionLink(next)}">Next concept →</a>`:'<a class="primary" href="#home">Back to concept map →</a>'}<button type="button" class="secondary" data-action="restart" data-topic="${esc(t.id)}">Practice this group again</button><a class="text-button" href="#home">All concepts</a></div></div><div class="result-list">${t.questions.map((q,i)=>`<div class="result-row ${a.answers[q.id]&&!a.answers[q.id].correct?'wrong':''}"><span class="result-icon">${a.answers[q.id]?(a.answers[q.id].correct?'✓':'×'):'○'}</span><span>page  ${i+1}  questions · ${sourceLabel(q)}<small>${labels[q.difficulty]} · ${esc(q.type)} · ${a.answers[q.id]?`Your answer ${letters(a.answers[q.id].selected)}${a.answers[q.id].correct?'':' · Correct answer '+letters(q.answer)}`:'Not answered'}</small></span><a class="text-button" href="${questionLink(t,i)}">${a.answers[q.id]?'View feedback':'Answer question'} ↗</a></div>`).join('')}</div></section>`;
  }
  function catalogRows(rows,print=false) {
    return rows.map(row=>`<tr><td>#${row.number}<small>page  ${row.page} </small></td><td>${esc(row.title)}<small>${esc(row.topicTitle)}</small></td><td>${esc(row.type)}</td><td>${labels[row.difficulty]}</td><td><span class="usage ${row.selected?'selected':'reserve'}">${row.selected?'● Included':'○ Reserve'}</span>${row.selected&&!print?`<small><button type="button" data-action="open-original" data-number="${row.number}">View question ↗</button></small>`:''}${!row.selected?`<small>${esc(row.reason)}</small>`:''}</td></tr>`).join('');
  }
  function catalogPage() {
    main.innerHTML=`<section class="page-title"><p class="eyebrow">SOURCE MAP · 42  source questions: where they fit</p><h1>Source questions, organized by concept.</h1><p>Difficulty considers concepts, reading load and reasoning. Reserve questions appear in the index but are not repeated in the  5 -question practice.<br>Source questions are listed by  PDF number. Concept groups use practice first, then source questions, from easier to harder.</p></section><div class="catalog-tools"><label class="sr-only" for="catalog-search">Search question number or concept</label><input type="search" id="catalog-search" placeholder="Search question number, summary or concept…" value="${esc(catalogQuery)}"><label class="sr-only" for="catalog-topic">Filter by concept</label><select id="catalog-topic"><option value="all">All concepts</option>${topics.map(t=>`<option value="${t.id}" ${catalogTopic===t.id?'selected':''}>${esc(t.title)}</option>`).join('')}</select><label class="sr-only" for="catalog-usage">Filter by selection status</label><select id="catalog-usage"><option value="all">All source questions</option><option value="selected" ${catalogUsage==='selected'?'selected':''}>Included in practice</option><option value="reserve" ${catalogUsage==='reserve'?'selected':''}>Reserve</option></select></div><p class="filters-caption" id="catalog-count"></p><div class="table-wrap"><table><thead><tr><th>Source question / Page</th><th>Focus / Concept</th><th>Question type</th><th>Difficulty</th><th>Use</th></tr></thead><tbody id="catalog-body"></tbody></table></div><p class="catalog-note">Source: TB_Networkmcq.pdf， has  13  pages. Included:  ${catalog.filter(x=>x.selected).length} ; reserve:  ${catalog.filter(x=>!x.selected).length} . Source diagrams come from the original  PDF ; practice questions and English explanations are authored for this exercise.PDF has no answer key. These answers are inferred, not official.</p>`;
    updateCatalog();
  }
  function updateCatalog() {
    const term=catalogQuery.trim().toLowerCase().replace(/^#/, '');
    const rows=catalog.filter(row=>(catalogTopic==='all'||row.topic===catalogTopic)&&(catalogUsage==='all'||row.selected===(catalogUsage==='selected'))&&(!term||`${row.number} ${row.title} ${row.topicTitle} ${row.type}`.toLowerCase().includes(term)));
    document.querySelector('#catalog-body').innerHTML=catalogRows(rows);
    document.querySelector('#catalog-count').textContent=`Showing  ${rows.length} / 42  source`;
  }
  function mistakes() {
    const entries=questions.filter(q=>state.wrong[q.id]&&!state.wrong[q.id].resolved);
    main.innerHTML=`<section class="page-title"><p class="eyebrow">REVISIT · TURN MISTAKES INTO NEXT STEPS</p><h1>Take another look at your mistakes.</h1><p>Questions stay here until you answer correctly. Review feedback or retry with answers hidden.</p></section>${entries.length?`<div class="mistake-list">${entries.map(q=>{const t=topicOf(q.id),index=t.questions.indexOf(q);return `<article class="mistake-card"><div class="top"><span>${esc(t.title)} · ${sourceLabel(q)}</span><span>${labels[q.difficulty]} · ${q.answer.length>1?'Choose two':'Choose one'}</span></div><p lang="en">${esc(q.stem)}</p><div class="actions"><a class="text-button" href="${questionLink(t,index)}">Review feedback ↗</a><button type="button" class="text-button" data-action="retry-question" data-question="${q.id}">Hide answers and retry →</button></div></article>`;}).join('')}</div>`:'<div class="empty">No unresolved mistakes. Keep practicing to check your understanding.<br><a class="text-button" href="#home">Back to concept map →</a></div>'}`;
  }
  function route() {
    const parts=location.hash.slice(1).split('/');
    return { page:parts[0]||'home',t:topics.find(t=>t.id===parts[1]),index:Number(parts[2]) };
  }
  function render() {
    const r=route();
    for (const link of document.querySelectorAll('.nav>a')) link.classList.toggle('active',link.getAttribute('href')===`#${r.page==='topic'||r.page==='result'?'home':r.page}`);
    if (r.page==='topic'&&r.t) quiz(r.t,Number.isInteger(r.index)&&r.index>=0&&r.index<5?r.index:0);
    else if (r.page==='result'&&r.t) result(r.t);
    else if (r.page==='catalog') catalogPage();
    else if (r.page==='mistakes') mistakes();
    else home();
    main.focus({preventScroll:true}); window.scrollTo(0,0);
  }
  function choose(choice) {
    const r=route();if(r.page!=='topic'||!r.t)return;
    const a=attempt(r.t),q=r.t.questions[a.position];if(a.answers[q.id])return;
    let selected=[...(a.drafts[q.id]||[])];
    if (q.answer.length===1) selected=[choice];
    else if(selected.includes(choice))selected=selected.filter(x=>x!==choice);
    else if(selected.length<q.answer.length)selected.push(choice);
    else { announce('You can select at most two options. Deselect one first.');return; }
    a.drafts[q.id]=selected;save();
    document.querySelectorAll('.option').forEach((button,i)=>{button.classList.toggle('selected',selected.includes(i));button.setAttribute('aria-pressed',String(selected.includes(i)));});
    document.querySelector('[data-action="submit"]').disabled=selected.length!==q.answer.length;
    const note=document.querySelector('.multi-note');if(note)note.textContent=`Selected  ${selected.length} / 2  · Click again to deselect`;
    announce(`Selected  ${letters(selected)}${q.answer.length>1?`， has  ${selected.length} `:''}`);
  }
  function submit() {
    const r=route();if(r.page!=='topic'||!r.t)return;
    const a=attempt(r.t),q=r.t.questions[a.position],selected=a.drafts[q.id]||[];
    if(a.answers[q.id]||selected.length!==q.answer.length)return;
    const correct=same(selected,q.answer);a.answers[q.id]={selected:[...selected],correct};
    if(!correct)state.wrong[q.id]={selected:[...selected],resolved:false};
    else if(state.wrong[q.id])state.wrong[q.id].resolved=true;
    if(completed(r.t)===5)state.best[r.t.id]=Math.max(state.best[r.t.id]||0,score(r.t));
    save();CSPProgress.report(r.t.id,{points:score(r.t),max_points:5,answered:completed(r.t),total:5,completed:completed(r.t)===5});
    const scrollY=window.scrollY;quiz(r.t,a.position);window.scrollTo(0,scrollY);
    announce(correct?'Correct.':`The correct answer is  ${letters(q.answer)}。Read the explanation.`);
    const feedback=document.querySelector('.feedback');feedback.setAttribute('tabindex','-1');feedback.focus({preventScroll:true});feedback.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  function preparePrint() {
    const root=document.querySelector('#print-root');
    root.innerHTML=`<div class="print-cover"><p>AP COMPUTER SCIENCE PRINCIPLES · THE INTERNET</p><h1>Network practice · One concept at a time</h1><p>${topics.length}  concepts × 5  questions = ${questions.length}  questions. Practice first, then source questions, from easier to harder.<br>This collection includes  ${questions.filter(q=>q.source==='authored').length}  authored questions and  ${questions.filter(q=>q.source==='original').length}   PDF source questions.<br>Name: ________________　Class: ________________　Date: ________________</p><p>Choose one answer for single-choice questions and two for double-choice questions. Answers and explanations follow the questions.<br>Source: TB_Networkmcq.pdf。Source question numbers and pages are shown; PDF has no official key. Answers and explanations are inferred for this exercise.</p></div>${topics.map((t,i)=>`<section class="print-topic"><h2>${String(i+1).padStart(2,'0')} · ${esc(t.title)}</h2><p>${esc(t.description)} · ${labels[t.level]} · ${esc(t.type)}</p>${t.questions.map((q,j)=>`<article class="print-question"><h3>${i+1}.${j+1}　${sourceLabel(q)}${q.page?` / PDF page  ${q.page} `:''}　· ${labels[q.difficulty]} · ${q.answer.length>1?'Choose exactly two':'Choose one'}</h3><p class="question-stem" lang="en">${esc(q.stem)}</p>${figure(q)}<div class="print-options">${q.options.map((opt,k)=>`<div class="print-option"><span>${'ABCD'[k]}.</span><span>${esc(opt)}${q.optionImages?.[k]?`<img src="${esc(q.optionImages[k])}" alt="Option  ${'ABCD'[k]}  network diagram">`:''}</span></div>`).join('')}</div><p>Answer: ____________</p></article>`).join('')}</section>`).join('')}<div class="print-answers"><h2>Answers and explanations</h2>${topics.map((t,i)=>`<section><h3>${i+1} · ${esc(t.title)}</h3>${t.questions.map((q,j)=>`<p><b>${i+1}.${j+1}　${letters(q.answer)}</b>　${esc(q.explanation)}</p>`).join('')}</section>`).join('')}</div><div class="print-catalog"><h2>42  source question index</h2><table><thead><tr><th>Question number / Page</th><th>Focus / Concept</th><th>Question type</th><th>Difficulty</th><th>Use</th></tr></thead><tbody>${catalogRows(catalog,true)}</tbody></table></div>`;
    return root;
  }
  function printAll() {
    const root=preparePrint();
    const loaded=Array.from(root.querySelectorAll('img')).map(img=>img.complete?Promise.resolve():new Promise(resolve=>{img.onload=resolve;img.onerror=resolve;}));
    Promise.all(loaded).then(()=>window.print());
  }
  document.addEventListener('click',event=>{
    if(event.target.closest('.skip')){event.preventDefault();main.focus();main.scrollIntoView({block:'start'});return;}
    const target=event.target.closest('[data-action]');if(!target)return;
    const action=target.dataset.action;
    if(action==='choose')choose(Number(target.dataset.choice));
    else if(action==='submit')submit();
    else if(action==='filter-level'){homeLevel=Number(target.dataset.level);home();document.querySelector(`[data-level="${homeLevel}"]`).focus();}
    else if(action==='print')printAll();
    else if(action==='open-original'){
      const q=questions.find(q=>q.originalNumber===Number(target.dataset.number));const t=topicOf(q.id);location.hash=questionLink(t,t.questions.indexOf(q));
    } else if(action==='restart'){
      const t=topics.find(t=>t.id===target.dataset.topic);if(!t)return;
      if(!window.confirm('Restart this group of  5  questions? Current answers will reset. Your best score and unresolved mistakes will remain.'))return;
      CSPProgress.newAttempt(t.id);state.attempts[t.id]={answers:{},drafts:{},position:0};save();location.hash=questionLink(t);render();
    } else if(action==='retry-question'){
      const q=byId.get(target.dataset.question);if(!q)return;const t=topicOf(q.id),a=attempt(t);delete a.answers[q.id];delete a.drafts[q.id];save();location.hash=questionLink(t,t.questions.indexOf(q));
    } else if(action==='reset'){
      if(!window.confirm('Reset all answers, mistakes and best scores for this exercise?'))return;
      topics.forEach(t=>CSPProgress.newAttempt(t.id));state=fresh();save();updateAssist();location.hash='home';render();announce('Exercise records cleared.');
    }
  });
  document.addEventListener('change',event=>{
    if(event.target.id==='type-filter'){homeType=event.target.value;home();document.querySelector('#type-filter').focus();}
    if(event.target.id==='catalog-topic'){catalogTopic=event.target.value;updateCatalog();}
    if(event.target.id==='catalog-usage'){catalogUsage=event.target.value;updateCatalog();}
  });
  document.addEventListener('input',event=>{if(event.target.id==='catalog-search'){catalogQuery=event.target.value;updateCatalog();}});
  document.addEventListener('keydown',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.repeat||['INPUT','SELECT','TEXTAREA'].includes(event.target.tagName)||route().page!=='topic')return;
    if(event.target.closest('.toolbar,.nav,.footer,summary,details'))return;
    const index='abcd'.indexOf(event.key.toLowerCase()), numeric='1234'.indexOf(event.key);
    if(index>=0||numeric>=0){event.preventDefault();choose(index>=0?index:numeric);}
    else if(event.key==='Enter'&&!event.target.closest('button,a')){event.preventDefault();const next=document.querySelector('[data-next]');if(next)next.click();else submit();}
  });
  window.addEventListener('hashchange',render);
  window.addEventListener('beforeprint',()=>{if(!document.querySelector('#print-root').childElementCount)preparePrint();});
  updateAssist();save();render();
})();
