/* A shared teaching sequence for the seven programming sites. No code execution is implied. */
(() => {
  'use strict';
  const path=window.CSP_PROGRAMMING_PATH;
  const lessonLink=g=>`../programming-path/${g.slug}.html`;
  const lesson=path.find(item=>item.id===CSPProgress.lesson.id);
  if(!lesson)return;
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const store=CSPProgress.storage,key='programming-path-v1';
  let state;
  try{state=JSON.parse(store.getItem(key)||'{}');}catch{state={};}
  if(!state||typeof state!=='object'||Array.isArray(state))state={};
  state.units??={};
  const record=unit=>state.units[unit.number]??={choices:Array(unit.questions.length).fill(null),submitted:null};
  const save=()=>store.setItem(key,JSON.stringify(state));
  const code=(label,text)=>`<div class="path-code"><div class="path-code-label">${esc(label)}</div><pre><code>${esc(text)}</code></pre></div>`;
  const sectionHead=(n,title,text)=>`<div class="path-section-head"><span class="path-step">${n}</span><div><p class="path-eyebrow">STEP ${n} OF 5</p><h2>${title}</h2><p>${text}</p></div></div>`;
  document.title=`${lesson.label} · ${lesson.title} · CSP Studio`;
  const host=document.querySelector('#path-root');
  host.innerHTML=`<a class="path-skip" href="#concepts">Skip to lesson</a><header class="path-header"><a href="../../index.html?category=programming#catalog" target="_top" class="path-brand"><span>{ }</span> CSP Studio <small>PROGRAMMING PATH</small></a><span class="path-position">SITE ${lesson.order} OF ${path.length} · ${esc(lesson.label)}</span></header>
  <div class="path-layout"><aside class="path-sidebar"><p class="path-eyebrow">YOUR LEARNING PATH</p><nav aria-label="Programming sites">${path.map(g=>`<a href="${lessonLink(g)}" target="_top" ${g===lesson?'aria-current="page"':''}><span>${String(g.order).padStart(2,'0')}</span><div><strong>${esc(g.title)}</strong><small>${esc(g.label)}</small></div></a>`).join('')}</nav><div class="path-sidebar-note"><strong>Predict. Trace. Explain.</strong><p>Read the idea before the code. Follow the values before choosing an answer.</p></div><a class="path-directory" href="../../index.html?category=programming#catalog" target="_top">← Programming directory</a></aside>
  <div class="path-content"><section class="path-hero"><p class="path-eyebrow">${esc(lesson.label)} · AP PSEUDOCODE + PYTHON</p><h1>${esc(lesson.title)}</h1><p class="path-lead">${esc(lesson.description)}</p><p class="path-prerequisite">${esc(lesson.prerequisite)}</p><div class="path-hero-facts"><span>${lesson.units.length} unit${lesson.units.length===1?'':'s'}, one site</span><span>${lesson.units.reduce((sum,u)=>sum+u.questions.length,0)} practice questions</span><span>Learn at your own pace</span></div></section>
  <nav class="path-section-nav" aria-label="Lesson stages"><a href="#concepts">01 Concept</a><a href="#examples">02 Code</a><a href="#trace">03 Trace</a><a href="#practice">04 Questions</a><a href="#results">05 Results</a></nav>
  <section id="concepts" class="path-section">${sectionHead('01','Understand the concepts','Build the ideas first. Each unit has one clear goal.')}<div class="path-unit-links">${lesson.units.map(u=>`<a href="#concept-${u.number}">Unit ${u.number} · ${esc(u.title)}</a>`).join('')}</div>${lesson.units.map(u=>`<article class="path-unit" id="concept-${u.number}"><p class="path-eyebrow">UNIT ${u.number}</p><h3>${esc(u.title)}</h3><p class="path-goal"><strong>Your goal:</strong> ${esc(u.goal)}</p><div class="path-concept-grid">${u.concepts.map((c,i)=>`<div class="path-concept"><span>${String(i+1).padStart(2,'0')}</span><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></div>`).join('')}</div><div class="path-callout"><strong>Common mistake</strong><p>${esc(u.mistake)}</p></div></article>`).join('')}</section>
  <section id="examples" class="path-section">${sectionHead('02','Read the same idea in two languages','The problem, values and operations match. Compare each line before moving on.')}<p class="path-note">These are code examples for reading and tracing. This page does not execute Python.</p>${lesson.units.map(u=>u.examples.map((example,i)=>`<article class="path-example"><p class="path-eyebrow">UNIT ${u.number} · WORKED EXAMPLE ${i+1}</p><h3>${esc(example.title)}</h3><p>${esc(example.problem)}</p><div class="path-code-pair">${code('AP CSP pseudocode',example.pseudocode)}${code('Python 3',example.python)}</div><p class="path-language-note"><strong>Translation note:</strong> ${esc(example.note)}</p><a class="path-text-link" href="#trace-${u.number}-${i}">Trace this example →</a></article>`).join('')).join('')}</section>
  <section id="trace" class="path-section">${sectionHead('03','Predict, then trace','Make a prediction first. Step through the prepared example and watch the values change.')}<p class="path-note">Traces are prepared walkthroughs, not a code runner. Prediction checks are unscored.</p>${lesson.units.map(u=>u.examples.map((example,i)=>`<article class="path-trace" id="trace-${u.number}-${i}" data-unit="${u.number}" data-example="${i}"><p class="path-eyebrow">UNIT ${u.number} · ${esc(example.title)}</p><h3>Pause and predict</h3><label for="prediction-${u.number}-${i}">${esc(example.prediction)}</label><textarea id="prediction-${u.number}-${i}" class="path-prediction" rows="2" placeholder="Write your prediction and explain why."></textarea><button type="button" class="path-button secondary" data-reveal>Reveal & trace</button><div class="path-trace-body" hidden><p class="path-prediction-answer">${esc(example.predictionAnswer)}</p><div class="path-trace-status" aria-live="polite"></div><div class="path-trace-controls"><button type="button" class="path-button secondary" data-trace-back>← Previous step</button><button type="button" class="path-button" data-trace-next>Next step →</button></div><div class="path-table-wrap"><table><caption>${esc(example.title)} · value trace</caption><thead><tr><th scope="col">Step</th>${example.trace.columns.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody></tbody></table></div><a class="path-text-link" href="#quiz-unit-${u.number}">Try Unit ${u.number} questions →</a></div></article>`).join('')).join('')}</section>
  <section id="practice" class="path-section">${sectionHead('04','Check your understanding','Choose one answer per question. Submit each unit to see your score and reasoning.')}<p class="path-note">Reading examples and revealing a trace do not add score points. Each unit quiz is saved separately; unsubmitted choices are drafts.</p>${lesson.units.map(unit=>`<form class="path-quiz" id="quiz-unit-${unit.number}" data-unit="${unit.number}"><p class="path-eyebrow">UNIT ${unit.number} · ${unit.questions.length} QUESTIONS</p><h3>${esc(unit.title)}</h3><p>Understand → Trace → Debug → Apply</p>${unit.questions.map((q,i)=>`<fieldset class="path-question" id="question-${unit.number}-${i}"><legend>${i+1}. ${esc(q.prompt)}</legend><div class="path-question-tags"><span>${esc(q.skill)}</span><span>${esc(q.language)}</span></div>${q.code?`<pre class="path-question-code"><code>${esc(q.code)}</code></pre>`:''}<div class="path-options">${q.options.map((option,j)=>`<label class="path-option"><input type="radio" name="unit-${unit.number}-q-${i}" value="${j}"><span class="path-option-letter">${'ABCD'[j]}</span><span>${esc(option)}</span></label>`).join('')}</div><div class="path-question-feedback" hidden></div></fieldset>`).join('')}<div class="path-quiz-actions"><button type="submit" class="path-button">Submit Unit ${unit.number} answers</button><button type="button" class="path-button secondary" data-reset="${unit.number}">Start a new Unit ${unit.number} attempt</button></div><p class="path-quiz-status" role="status"></p></form>`).join('')}</section>
  <section id="results" class="path-section">${sectionHead('05','Review your progress','Use your results to choose what to revisit. Completing a quiz means submitting all its questions, regardless of the score.')}<div id="path-results" aria-live="polite"></div><a class="path-button secondary" href="../../scores.html" target="_top">View all lesson scores →</a></section>
  <footer class="path-footer"><a href="${lesson.order>1?lessonLink(path[lesson.order-2]):'../../index.html?category=programming#catalog'}" target="_top">← ${lesson.order>1?esc(path[lesson.order-2].title):'Programming directory'}</a>${lesson.order<path.length?`<a href="${lessonLink(path[lesson.order])}" target="_top">Next: ${esc(path[lesson.order].title)} →</a>`:'<a href="../../scores.html" target="_top">Review the whole pathway →</a>'}</footer><p class="path-fineprint">CSP Studio · Original learning practice · English lessons with optional Chinese word hints</p></div></div>`;
  function grade(unit,choices){return choices.reduce((sum,choice,i)=>sum+(choice===unit.questions[i].answer?1:0),0);}
  function updateResults(){
    const total=lesson.units.reduce((sum,u)=>sum+u.questions.length,0);
    const points=lesson.units.reduce((sum,u)=>sum+(record(u).submitted?grade(u,record(u).submitted):0),0);
    const completed=lesson.units.filter(u=>record(u).submitted).length;
    document.querySelector('#path-results').innerHTML=`<div class="path-result-summary"><strong>${completed?`${points} / ${total}`:'Not started'}</strong><span>${completed} / ${lesson.units.length} unit quizzes submitted</span></div><div class="path-result-grid">${lesson.units.map(u=>{const r=record(u),score=r.submitted?grade(u,r.submitted):null;return `<article class="path-result"><p class="path-eyebrow">UNIT ${u.number}</p><h3>${esc(u.title)}</h3><strong>${score===null?'Not submitted':`${score} / ${u.questions.length}`}</strong><p>${score===null?'Read the examples, then submit your quiz.':score===u.questions.length?'All answers correct. Continue when you can explain the reasoning.':'Revisit the feedback and trace the examples again.'}</p><a href="#${score===null?'quiz-unit':'concept'}-${u.number}" class="path-text-link">${score===null?'Open questions':'Review concept'} →</a></article>`;}).join('')}</div><p>${CSPProgress.user?'Wait for “Saved to your account” in the save bar before leaving.':'You are practicing as a guest. Sign in before starting a lesson to save scores to an account.'} A new attempt keeps your previous submitted scores in My scores.</p>`;
  }
  lesson.units.forEach(unit=>{
    const r=record(unit),form=document.querySelector(`#quiz-unit-${unit.number}`),message=form.querySelector('.path-quiz-status');
    if(!Array.isArray(r.choices)||r.choices.length!==unit.questions.length)r.choices=Array(unit.questions.length).fill(null);
    if(!Array.isArray(r.submitted)||r.submitted.length!==unit.questions.length||r.submitted.some((c,i)=>!Number.isInteger(c)||!unit.questions[i].options[c]))r.submitted=null;
    function feedback(){
      unit.questions.forEach((q,i)=>{
        const node=form.querySelector(`#question-${unit.number}-${i}`),explanation=node.querySelector('.path-question-feedback');
        const correct=r.submitted?.[i]===q.answer;
        explanation.hidden=!r.submitted;
        node.classList.toggle('graded-correct',!!r.submitted&&correct);node.classList.toggle('graded-incorrect',!!r.submitted&&!correct);
        if(r.submitted)explanation.innerHTML=`<strong>${correct?'Correct.':'Review this answer.'}</strong> Your submitted answer: ${esc(q.options[r.submitted[i]])}. Correct answer: ${esc(q.options[q.answer])}.<p>${esc(q.why)}</p>`;
      });
      if(r.submitted){const score=grade(unit,r.submitted);message.textContent=`Submitted: ${score} / ${unit.questions.length} correct. ${JSON.stringify(r.choices)!==JSON.stringify(r.submitted)?'Choices changed. Submit again to update your score.':'Read the explanations before moving on.'}`;}
      else message.textContent=`Draft: ${r.choices.filter(c=>c!==null).length} / ${unit.questions.length} answers chosen. Not submitted.`;
    }
    r.choices.forEach((choice,i)=>{if(Number.isInteger(choice))form.querySelector(`input[name="unit-${unit.number}-q-${i}"][value="${choice}"]`)?.setAttribute('checked','');});
    form.addEventListener('change',event=>{
      if(event.target.type!=='radio')return;
      const match=event.target.name.match(/-q-(\d+)$/);r.choices[+match[1]]=+event.target.value;save();feedback();
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const missing=r.choices.findIndex(c=>c===null);
      if(missing>=0){message.textContent=`Question ${missing+1} is unanswered. Answer all ${unit.questions.length} before submitting.`;form.querySelector(`#question-${unit.number}-${missing} input`).focus();return;}
      const score=grade(unit,r.choices);
      // A changed submission is a new completed attempt; unchanged rechecks stay idempotent.
      const changed=JSON.stringify(r.choices)!==JSON.stringify(r.submitted);
      if(changed&&r.submitted)CSPProgress.newAttempt(`unit-${unit.number}`);
      r.submitted=[...r.choices];save();
      CSPProgress.report(`unit-${unit.number}`,{points:score,max_points:unit.questions.length,answered:unit.questions.length,total:unit.questions.length,completed:true});
      feedback();updateResults();message.focus();
    });
    message.tabIndex=-1;
    form.querySelector('[data-reset]').addEventListener('click',()=>{
      if(r.choices.some(c=>c!==null)&&!confirm(`Start a new Unit ${unit.number} attempt? Current draft answers will clear. Previously submitted scores stay in My scores.`))return;
      r.choices=Array(unit.questions.length).fill(null);r.submitted=null;CSPProgress.newAttempt(`unit-${unit.number}`);form.reset();form.querySelectorAll('input[type=radio]').forEach(input=>{input.checked=false;input.defaultChecked=false;});save();feedback();updateResults();form.querySelector('input').focus();
    });
    feedback();
  });
  document.querySelectorAll('.path-trace').forEach(article=>{
    const unit=lesson.units.find(u=>u.number===+article.dataset.unit),example=unit.examples[+article.dataset.example];
    const draftKey=`prediction-${unit.number}-${article.dataset.example}`,input=article.querySelector('textarea');input.value=state[draftKey]||'';
    input.oninput=()=>{state[draftKey]=input.value;save();};
    let step=0;
    function render(){const s=example.trace.steps[step];article.querySelector('.path-trace-status').innerHTML=`<p class="path-eyebrow">STEP ${step+1} / ${example.trace.steps.length}</p><h4>${esc(s.action)}</h4><p>${esc(s.why)}</p>`;
      article.querySelector('tbody').innerHTML=example.trace.steps.slice(0,step+1).map((row,i)=>`<tr ${i===step?'class="current-step"':''}><th scope="row">${i+1}</th>${row.values.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('');
      article.querySelector('[data-trace-back]').disabled=step===0;article.querySelector('[data-trace-next]').disabled=step===example.trace.steps.length-1;
    }
    article.querySelector('[data-reveal]').onclick=event=>{article.querySelector('.path-trace-body').hidden=false;event.target.hidden=true;render();};
    article.querySelector('[data-trace-next]').onclick=()=>{step=Math.min(example.trace.steps.length-1,step+1);render();};
    article.querySelector('[data-trace-back]').onclick=()=>{step=Math.max(0,step-1);render();};
  });
  updateResults();
  // Content is generated by this deferred script, after the browser first reads the URL fragment.
  window.addEventListener('load',()=>{
    const target=document.getElementById(location.hash.slice(1));
    if(target)target.scrollIntoView({block:'start',behavior:'instant'});
  },{once:true});
})();
