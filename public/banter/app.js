const $ = selector => document.querySelector(selector)
const stage = $('#stage')
const sheet = $('#sheet')
const storageKey = 'banter.demo.v1'
const pages = {discover:'Discover', likes:'Likes', chats:'Chats', humor:'My humor'}
const icons = {
  humor:'<circle cx="12" cy="12" r="9.5"/><path d="M7 13q5 8 10 0M8 8v1M14 9q1-2 3 0"/>',
  discover:'<circle cx="12" cy="12" r="9.5"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
  likes:'<path d="M20.7 5.9c-2.6-2.6-6.3-2.1-8.7.7-2.4-2.8-6.1-3.3-8.7-.7-4.3 4.5.9 10 8.7 15 7.8-5 13-10.5 8.7-15Z"/>',
  chats:'<path d="M21.7 11.4c0 5.2-4.4 9-9.7 9-1.7 0-3.5-.4-5-1.2l-5 1.5L3.6 16a8.5 8.5 0 0 1-1.3-4.6C2.3 6.5 6.6 2.7 12 2.7s9.7 3.8 9.7 8.7Z"/><path d="M8 10h8M8 14h5"/>',
  pin:'<path d="M19.5 10C19.5 15.5 12 22 12 22S4.5 15.5 4.5 10a7.5 7.5 0 0 1 15 0z"/><circle cx="12" cy="10" r="2.6"/>',
  spark:'<path fill="currentColor" stroke="none" d="M10 2Q11 12 20 13 11 14 10 24 9 14 0 13 9 12 10 2M19 0Q19.5 5 24 5.5 19.5 6 19 11 18.5 6 14 5.5 18.5 5 19 0"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5M12 7.5h.01"/>',
  pen:'<path d="M14.5 5.5l4 4M4 16 17 3c2.6-2.5 6.5 1.4 4 4L8 20l-5 1zM13 21h8"/>',
  pass:'<path d="m4 5 10 7-10 7zM19 5v14"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  undo:'<path d="M4 10h10a6 6 0 0 1 0 12h-3M9 5l-5 5 5 5"/>',
  person:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2c0-7 16-7 16 0v2"/>'
}
function icon(name){
  return `<svg class="icon" width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
}
function esc(value){
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
}
const path = p => './images/'+p.id+(p.id==='mira'?'.png':'.jpg')
const ids=profiles.map(p=>p.id)
const byId=Object.fromEntries(profiles.map(p=>[p.id,p]))
const blank = () => ({
  index:0,order:[...ids],round:0,lines:[],picks:{},quiz:[],
  likes:{},messages:[],name:'Jamie',bio:'Always ready for a bit.',note:'',undo:null
})
let temporary=false
function restore(){
  const initial=blank()
  try {
    const s=JSON.parse(localStorage.getItem(storageKey))
    if (!s || !Number.isInteger(s.index) || s.index<0 || s.index>ids.length) return initial
    if (Array.isArray(s.order) && s.order.length===ids.length && ids.every(id=>s.order.includes(id))) initial.order=s.order
    initial.index=s.index
    if(typeof s.name==='string' && s.name.trim())initial.name=s.name
    if(typeof s.bio==='string')initial.bio=s.bio
    if(Array.isArray(s.messages))initial.messages=s.messages.filter(m=>typeof m==='string')
    if(Array.isArray(s.quiz) && s.quiz.length===assessment.length && assessment.every((q,i)=>Number.isInteger(s.quiz[i]) && q.answers[s.quiz[i]]))initial.quiz=s.quiz
    for(const p of profiles){
      const item=s.likes?.[p.id]
      if(item && typeof item.answer==='string' && typeof item.note==='string'){
        initial.likes[p.id]={answer:item.answer,note:item.note,round:[1,2].includes(item.round)?item.round:0}
      }
      p.jokes.forEach((j,i)=>{
        const key=p.id+i
        if(j.tags.includes(s.picks?.[key]) && s.picks[key].length===1)initial.picks[key]=s.picks[key]
      })
    }
    // Earlier demos stored a single answer for the current person.
    function progress(record){
      const lines=Array.isArray(record.lines)?record.lines.slice(0,3).map(x=>typeof x==='string'?x:''):[record.answer||''].filter(x=>typeof x==='string')
      return {index:record.index,lines,round:[1,2].includes(record.round)?record.round:0,note:typeof record.note==='string'?record.note:''}
    }
    if(s.index>0 && s.undo?.index===s.index-1) initial.undo=progress(s.undo)
    return {...initial,...progress(s)}
  }catch{return initial}
}
let state=restore()
let page='discover'
const current=()=>byId[state.order[state.index]]
const tally=tags=>Object.fromEntries(Object.keys(styles).map(k=>[k,tags.filter(t=>t===k).length]))
function myTags(){
  return [...Object.values(state.picks),...state.quiz.map((a,i)=>assessment[i].tags[a])]
}
function theirTags(p){
  return [...p.quiz,...p.jokes.map(q=>q.tags[q.pick])]
}
// The overlap is the shared area of two normalized histograms.
function score(p){
  const mine=myTags(), theirs=theirTags(p)
  if(!mine.length)return null
  const a=tally(mine), b=tally(theirs)
  return Math.round(100*Object.keys(styles).reduce((n,k)=>n+Math.min(a[k]/mine.length,b[k]/theirs.length),0))
}
function ranked(people){
  return [...people].sort((a,b)=>score(b)-score(a))
}
function reorder(start){
  state.order.splice(start,ids.length,...ranked(state.order.slice(start).map(id=>byId[id])).map(p=>p.id))
}
let quizStep=0
let trial=null
function scoreLabel(p){
  const n=myTags().length
  if(!n)return ''
  return `<span class="fit">${score(p)}% humor overlap${n<4?' · early':''}</span>`
}
function humor(){
  if(trial){
    const q=assessment[quizStep]
    return `<section class="test">
      <div class="kicker"><span class="tag">${icon('spark')} Humor test · ${quizStep+1} of ${assessment.length}</span>
      <button class="plain" data-action="quit">Cancel</button></div>
      <progress value="${quizStep+1}" max="${assessment.length}"></progress>
      <h1>${q.prompt}</h1><p class="hint">Pick the line that makes you laugh.</p>
      <div class="choices">${q.answers.map((line,i)=>`<button data-action="testpick" class="choice" data-id="${i}" aria-pressed="${trial[quizStep]===i}"><span>${'ABCD'[i]}</span>${line}</button>`).join('')}</div>
      <div class="actions"><button class="plain" data-action="back" ${quizStep===0?'disabled':''}>Back</button>
        <button class="primary" data-action="next" ${trial[quizStep]==null?'disabled':''}>${quizStep===assessment.length-1?'See my scores':'Next'}</button></div>
    </section>`
  }
  const tags=myTags()
  const counts=tally(tags)
  const sorted=Object.keys(styles).sort((a,b)=>counts[b]-counts[a])
  const n=tags.length
  const top=sorted.filter(k=>counts[k]===counts[sorted[0]])
  return `<section class="report">
    <div class="summary">
      <span class="tag">${icon('spark')} My humor</span>
      <h1>${n?(top.length===1?styles[top[0]]+' leads the way.':'A mix of styles.'):'What makes you laugh?'}</h1>
      <p class="hint">${n?'Based on '+n+' pick'+(n===1?'':'s')+(n<4?'. Your first few answers can shift these scores a lot.':'. Your next introductions start with the closest humor overlap.'):'Choose your favorite punchlines in six quick scenes or play on Discover. Your choices help sort the lineup.'}</p>
      ${n?sorted.map(k=>`<div class="stat"><strong>${styles[k]}</strong><span>${counts[k]} of ${n}</span><progress value="${counts[k]}" max="${n}"></progress></div>`).join(''):''}
      <div class="actions"><button class="primary" data-action="test">${state.quiz.length?'Retake humor test':'Take humor test'}</button>
      <button class="plain" data-action="discover">Discover</button></div>
      <details><summary>How the score works</summary>
      <p>Each preset punchline counts toward one style. We compare the share of each style in your picks with the shares in each person’s nine picks. If you picked 40% deadpan and they picked 30%, that adds 30 points. We add the four shared amounts to get humor overlap.</p>
      <p>Each joke counts once. Replaying replaces that pick, and retaking the test replaces your six test picks. We leave written answers unscored. The score describes joke preferences only.</p></details>
    </div>
    <div class="ranking"><h2>${n?'Closest in humor':'Meet the lineup'}</h2>
    <p>${n?'Tap a person to compare your styles.':'Your scores will appear as you play.'}</p>
    ${ranked(profiles).map(p=>`<button class="rank" data-action="profile" data-id="${p.id}"><img src="${path(p)}" alt=""><strong>${p.name}</strong><span>${n?score(p)+'%':'View'}</span>${icon('info')}</button>`).join('')}
    </div></section>`
}
function breakdown(p){
  if(!p.quiz || !myTags().length)return ''
  const mine=myTags(),theirs=theirTags(p)
  const a=tally(mine), b=tally(theirs)
  return `<details class="breakdown" ${page==='humor'?'open':''}>
    <summary>${scoreLabel(p)}</summary>
    <table><thead><tr><th>Humor style</th><th>You</th><th>${p.name}</th></tr></thead><tbody>
    ${Object.keys(styles).map(k=>`<tr><th>${styles[k]}</th><td>${Math.round(100*a[k]/mine.length)}%</td><td>${Math.round(100*b[k]/theirs.length)}%</td></tr>`).join('')}
    </tbody></table>
    <small>Based on ${mine.length} of your picks and ${theirs.length} of ${p.name}’s. Each shared portion adds to your overlap.</small>
  </details>`
}

function save(){
  try { localStorage.setItem(storageKey,JSON.stringify(state)) }
  catch {temporary=true}
  if(temporary) $('footer').textContent='Demo · Storage unavailable · Changes last until reload'
}
let timeout
function notify(text){
  clearTimeout(timeout)
  $('.toast').textContent=text
  timeout=setTimeout(()=>$('.toast').textContent='',3000)
}
function navigation(){
  $('nav').innerHTML=Object.entries(pages).map(([key,label])=>
    `<button data-action="${key}" ${key===page?'aria-current="page"':''}>${icon(key)}${label}</button>`
  ).join('')
  document.title='Banter · '+pages[page]
}
function sticker(){
  return `<svg class="seal" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 1 59 13 73 6 76 22 93 22 88 39 100 48 88 58 94 74 77 76 75 93 59 87 49 100 40 87 25 94 22 78 6 76 12 60 0 51 12 40 5 25 22 23 24 7 40 13Z" fill="#c6afff"/>
    <g fill="none" stroke="#211d1a" stroke-width="5.2" stroke-linecap="round">
      <path d="M26 55c8 26 41 26 48 0M54 42q6-11 14-2"/>
      <ellipse cx="38" cy="39" rx="1.5" ry="5.4"/>
    </g></svg>`
}
function portrait(p){
  return `<button class="portrait ${p.id}" data-action="profile" data-id="${p.id}" aria-label="About ${p.name}">
    <img class="photo" src="${path(p)}" alt="">
    ${sticker()}
    <span class="caption"><strong>${p.name}, ${p.age}</strong><span>${icon('pin')}${p.area}</span></span>
    <span class="information">${icon('info')}</span>
  </button>`
}
function pass(){
  return `<button class="plain pass" data-action="pass">${icon('pass')}Pass</button>`
}
function undo(){
  return state.undo?`<button class="plain undo" data-action="undo">${icon('undo')}Undo pass</button>`:''
}
function discover(){
  const p=current()
  if(!p) return empty('That’s the whole lineup.', 'Try another punchline or revisit the people you liked.',
    `<button class="primary" data-action="replay">Play again</button><button class="plain" data-action="likes">View likes</button>${undo()}`)
  const joke=p.jokes[state.round]
  const answer=state.lines[state.round]
  return `<div class="spread">
    ${portrait(p)}
    <section class="question">
      <div class="kicker"><span class="tag">${icon('spark')}${p.name} · Joke ${state.round+1} of 3</span>${undo()}</div>
      <h1>${joke.prompt}</h1>
      ${answer?reveal(p,joke,answer):`
        <p class="hint">Pick a punchline to reveal ${p.name}’s answer.</p>
        <div class="choices">${joke.answers.map((line,i)=>`
          <button class="choice" data-action="choose" data-id="${i}">
            <span>${'ABC'[i]}</span>${line}
          </button>`).join('')}
        </div>
        <div class="actions">
          <button class="plain" data-action="write">${icon('pen')}Write your own</button>
          ${pass()}
        </div>`}
      ${rounds(p)}
      <button class="score-link" data-action="humor">${icon('humor')}${scoreLabel(p)||'Find your humor score'}</button>
    </section>
  </div>`
}
function rounds(p){
  if(!state.lines.some(Boolean))return ''
  return `<div class="rounds" role="group" aria-label="Jokes with ${p.name}">
    ${p.jokes.map((q,i)=>`<button data-action="round" data-id="${i}" aria-label="Joke ${i+1}${state.lines[i]?', answered':''}" aria-pressed="${state.round===i}" ${!state.lines[i] && !state.lines[i-1]?'disabled':''}>${i+1}</button>`).join('')}
    <small>${state.lines.filter((text,i)=>text===p.jokes[i].answers[p.jokes[i].pick]).length} shared · ${state.lines.filter(Boolean).length} played</small>
  </div>`
}
function comparison(p,answer,round){
  const {answers,pick}=p.jokes[round]
  const their=answers[pick]
  const same=answer===their
  return `<div class="comparison">
    <div class="picked"><strong>${same?'You both picked '+ 'ABC'[pick]:p.name+' picked '+ 'ABC'[pick]}</strong><div>${their}</div></div>
    ${same?'':`<div><strong>You picked</strong><div>${esc(answer)}</div></div>`}
  </div>`
}
function reveal(p,joke,answer){
  const next=p.jokes.findIndex((_,i)=>!state.lines[i])
  return `<div class="reveal">${comparison(p,answer,state.round)}
    ${next<0?'':`<button class="another" data-action="round" data-id="${next}">${icon('spark')}Another joke with ${p.name}</button>`}
    <label for="note">Add a note <span>(optional)</span></label>
    <textarea id="note" maxlength="300" rows="2" placeholder="${esc(joke.opener)}">${esc(state.note)}</textarea>
    <div class="actions">
      <button class="primary" data-action="like">${icon('likes')}${state.likes[p.id]?'Update like':'Like '+p.name}</button>
      ${pass()}
    </div>
  </div>`
}
function empty(title,description,buttons){
  return `<section class="empty">${sticker()}<h1>${title}</h1><p>${description}</p><div class="group">${buttons}</div></section>`
}
function likes(){
  const saved=profiles.filter(p=>state.likes[p.id])
  if(!saved.length)return empty('No likes yet.', 'Pick a punchline, see their answer and like someone to find them here.', '<button class="primary" data-action="discover">Discover people</button>')
  return `<section class="collection"><h1>Likes</h1><p class="hint">People you’ve liked. Only you can see this list.</p>
    <div class="grid">${saved.map(p=>`<button class="saved" data-action="profile" data-id="${p.id}">
      <img src="${path(p)}" alt=""><strong>${p.name}, ${p.age}</strong>
      <span>${esc(state.likes[p.id].note || state.likes[p.id].answer)}</span>
    </button>`).join('')}</div>
  </section>`
}
function chats(){
  return `<section class="thread">
    <div class="chat-title">
      <button class="contact" data-action="profile" data-id="alex"><img src="${path(match)}" alt="">Alex, 30 ${icon('info')}</button>
      <span class="tag">Simulated chat</span>
    </div>
    <div class="messages" role="log" aria-label="Chat with Alex" tabindex="0">
      <div class="origin"><small>Sample match · You both picked</small><strong>${match.prompt}</strong>${match.answer}</div>
      ${[...match.history,...state.messages.map(text=>['me',text])].map(([who,text])=>
        `<p class="bubble ${who}"><span class="sr">${who==='me'?esc(state.name):'Alex'} said </span>${esc(text)}</p>`).join('')}
    </div>
    <form class="composer" id="message">
      <input maxlength="500" aria-label="Message Alex" placeholder="Write a message…" autocomplete="off" required>
      <button class="primary" disabled>Send</button>
    </form>
    <small>Messages stay on this device. Alex is a fictional match.</small>
  </section>`
}
function render(focus=true){
  navigation()
  stage.innerHTML=({discover,likes,chats,humor})[page]()
  if(focus)stage.focus({preventScroll:true})
  window.scrollTo(0,0)
  if(page==='chats')$('.messages').scrollTop=$('.messages').scrollHeight
}

function dialog(title,body){
  sheet.innerHTML=`<div class="dialog-top"><h2 id="dialog-title">${title}</h2>
    <button class="plain" data-action="close" aria-label="Close">${icon('close')}</button></div>${body}`
  if(!sheet.open) sheet.showModal()
  sheet.scrollTop=0
  sheet.querySelector('[autofocus]')?.focus()
}
function profile(p){
  const like=state.likes[p.id]
  dialog(p.name+', '+p.age,`<img src="${path(p)}" class="bio-image" alt="${p.name}">
    <p class="location">${icon('pin')}${p.area}</p>
    <p>${p.bio}</p>
    <div class="interests">${p.interests.map(i=>`<span>${i}</span>`).join('')}</div>
    ${breakdown(p)}
    ${like && page==='likes'?`
      <h3>${p.jokes[like.round].prompt}</h3>${comparison(p,like.answer,like.round)}
      ${like.note?`<p class="note"><b>Your note</b> ${esc(like.note)}</p>`:''}
      <button class="plain remove" data-action="remove" data-id="${p.id}">Remove like</button>`:''}`)
}
function choose(line,option){
  const p=current()
  const key=p.id+state.round
  if(option===undefined)delete state.picks[key]
  else state.picks[key]=p.jokes[state.round].tags[option]
  if(!state.lines.some(Boolean))state.note=state.likes[p.id]?.note||''
  state.lines[state.round]=line
  reorder(state.index+1)
  save()
  render()
  const revealPanel=$('.comparison')
  revealPanel.tabIndex=-1
  revealPanel.focus({preventScroll:true})
  if($('.reveal .primary').getBoundingClientRect().bottom>window.innerHeight-80)
    $('.question').scrollIntoView({block:'start'})
}
function advance(like){
  const p=current()
  if(like){
    state.likes[p.id]={round:state.round,answer:state.lines[state.round],note:state.note.trim()}
    state.undo=null
  }else state.undo={index:state.index,round:state.round,lines:state.lines,note:state.note}
  state.index++
  state.round=0
  state.lines=[]
  state.note=''
  save()
  render()
  if(like)notify(p.name+' saved to Likes')
}
function preferences(){
  dialog('Your demo profile',`<form id="settings">
    <label for="name">First name</label><input id="name" maxlength="30" required value="${esc(state.name)}">
    <label for="bio">About me</label><textarea rows="3" maxlength="200" id="bio">${esc(state.bio)}</textarea>
    <p class="hint">This demo uses fictional people. Your profile, likes and messages stay in this browser.</p>
    <div class="actions"><button class="primary">Save profile</button>
      <button class="plain" type="button" data-action="reset">Reset demo</button></div>
    </form>`)
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button[data-action]')
  if(!button) return
  const {action,id}=button.dataset
  if(Object.hasOwn(pages,action)){
    page=action
    render()
    return
  }
  const p=current()
  switch(action){
    case 'close': sheet.close();break
    case 'me': preferences();break
    case 'profile': profile(id===match.id?match:profiles.find(item=>item.id===id));break
    case 'choose': choose(p.jokes[state.round].answers[Number(id)],Number(id));break
    case 'round':
      state.round=Number(id)
      save()
      render()
      if(window.innerWidth<=760)$('.question').scrollIntoView({block:'start'})
      break
    case 'test':
      trial=[...state.quiz]
      quizStep=0
      render()
      break
    case 'testpick':
      trial[quizStep]=Number(id)
      document.querySelectorAll('[data-action="testpick"]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
      $('[data-action="next"]').disabled=false
      break
    case 'back':
      quizStep--
      render()
      break
    case 'quit':
      trial=null
      render()
      break
    case 'next':
      if(quizStep<assessment.length-1)quizStep++
      else{
        state.quiz=trial
        trial=null
        // Preserve an active exchange. A fresh card can move after the test.
        reorder(state.index+Number(state.lines.some(Boolean)))
        save()
      }
      render()
      break
    case 'write':
      dialog('Write your own',`<p>${p.jokes[state.round].prompt}</p>
        <form id="write"><label for="line">Your punchline</label>
          <textarea autofocus rows="3" required maxlength="180" id="line" placeholder="Make it yours…"></textarea>
          <button class="primary" disabled>Show ${p.name}’s pick</button>
        </form>`)
      break
    case 'like': if(state.lines[state.round])advance(true);break
    case 'pass': advance(false);break
    case 'undo':
      if(state.undo){
        Object.assign(state,state.undo,{undo:null})
        reorder(state.index+1)
        save()
        render()
      }
      break
    case 'remove':
      delete state.likes[id]
      save()
      sheet.close()
      render()
      notify('Like removed')
      break
    case 'replay':
      state.index=0
      state.order=ranked(profiles).map(p=>p.id)
      state.undo=null
      save()
      render()
      break
    case 'reset':
      dialog('Reset Banter?',`<p>This clears your local profile, humor scores, likes, answers and chat messages.</p>
      <div class="actions"><button class="plain" autofocus data-action="me">Cancel</button><button class="primary" data-action="confirm">Reset demo</button></div>`)
      break
    case 'confirm':
      state=blank()
      trial=null
      save()
      sheet.close()
      page='discover'
      render()
      break
  }
})
document.addEventListener('input',event=>{
  const field=event.target
  if(field.id==='note'){
    state.note=field.value
    save()
  }else if(field.id==='name'){
    field.setCustomValidity(field.value.trim()?'':'Enter a first name.')
  }else if(field.closest('#message,#write')){
    field.form.querySelector('button').disabled=!field.value.trim()
  }
})
document.addEventListener('submit',event=>{
  event.preventDefault()
  switch(event.target.id){
    case 'write': {
      const line=$('#line').value.trim()
      if(!line)return
      sheet.close()
      choose(line)
      break
    }
    case 'settings':
      if(!$('#name').value.trim())return
      state.name=$('#name').value.trim()
      state.bio=$('#bio').value.trim()
      save()
      sheet.close()
      if(page==='chats') render(false)
      notify('Demo profile saved')
      break
    case 'message': {
      const field=$('#message input')
      const text=field.value.trim()
      if(!text)return
      state.messages.push(text)
      save()
      const bubble=document.createElement('p')
      bubble.className='bubble me'
      bubble.textContent=text
      $('.messages').append(bubble)
      $('.messages').scrollTop=$('.messages').scrollHeight
      field.value=''
      $('#message button').disabled=true
      field.focus()
      break
    }
  }
})
render(false)

