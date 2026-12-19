const $ = selector => document.querySelector(selector)
const stage = $('#stage')
const sheet = $('#sheet')
const storageKey = 'banter.demo.v1'
const pages = {discover:'Discover', likes:'Likes', chats:'Chats'}
const icons = {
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
const blank = () => ({index:0,answer:'',likes:{},messages:[],name:'Jamie',bio:'Always ready for a bit.',note:'',undo:null})
let temporary = false
function restore(){
  const initial=blank()
  try {
    const s=JSON.parse(localStorage.getItem(storageKey))
    if (!s || !Number.isInteger(s.index) || s.index<0 || s.index>profiles.length) return initial
    for (const key of ['name','bio','answer','note']) if(typeof s[key]!=='string') return initial
    if (!s.name.trim() || !Array.isArray(s.messages) || s.messages.some(m=>typeof m!=='string')) return initial
    for(const {id} of profiles){
      const item=s.likes?.[id]
      if(item && typeof item.answer==='string' && typeof item.note==='string') initial.likes[id]=item
    }
    if (s.undo && s.undo.index===s.index-1 && s.index>0 && typeof s.undo.answer==='string' && typeof s.undo.note==='string') initial.undo=s.undo
    return {...initial,index:s.index,answer:s.answer,note:s.note,name:s.name,bio:s.bio,messages:s.messages}
  } catch { return initial }
}
let state=restore()
let page='discover'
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
  const p=profiles[state.index]
  if(!p) return empty('That’s the whole lineup.', 'Try another punchline or revisit the people you liked.',
    `<button class="primary" data-action="replay">Play again</button><button class="plain" data-action="likes">View likes</button>${undo()}`)
  return `<div class="spread">
    ${portrait(p)}
    <section class="question">
      <div class="kicker"><span class="tag">${icon('spark')}${p.name}’s prompt</span>${undo()}</div>
      <h1>${p.prompt}</h1>
      ${state.answer?reveal(p):`
        <p class="hint">Pick a punchline to reveal ${p.name}’s answer.</p>
        <div class="choices">${p.answers.map((line,i)=>`
          <button class="choice" data-action="choose" data-id="${i}">
            <span>${'ABC'[i]}</span>${line}
          </button>`).join('')}
        </div>
        <div class="actions">
          <button class="plain" data-action="write">${icon('pen')}Write your own</button>
          ${pass()}
        </div>`}
    </section>
  </div>`
}
function comparison(p,answer){
  const their=p.answers[p.pick]
  const same=answer===their
  return `<div class="comparison">
    <div class="picked"><strong>${same?'You both picked '+ 'ABC'[p.pick]:p.name+' picked '+ 'ABC'[p.pick]}</strong><div>${their}</div></div>
    ${same?'':`<div><strong>You picked</strong><div>${esc(answer)}</div></div>`}
  </div>`
}
function reveal(p){
  return `<div class="reveal">${comparison(p,state.answer)}
    <label for="note">Add a note <span>(optional)</span></label>
    <textarea id="note" maxlength="300" rows="2" placeholder="${esc(p.opener)}">${esc(state.note)}</textarea>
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
  stage.innerHTML=({discover,likes,chats})[page]()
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
    ${like && page==='likes'?`
      <h3>${p.prompt}</h3>${comparison(p,like.answer)}
      ${like.note?`<p class="note"><b>Your note</b> ${esc(like.note)}</p>`:''}
      <button class="plain remove" data-action="remove" data-id="${p.id}">Remove like</button>`:''}`)
}
function choose(line){
  state.answer=line
  state.note=state.likes[profiles[state.index].id]?.note||''
  save()
  render()
  const revealPanel=$('.comparison')
  revealPanel.tabIndex=-1
  revealPanel.focus({preventScroll:true})
  if($('.reveal .primary').getBoundingClientRect().bottom>window.innerHeight-80)
    $('.question').scrollIntoView({block:'start'})
}
function advance(like){
  const p=profiles[state.index]
  if(like){
    state.likes[p.id]={answer:state.answer,note:state.note.trim()}
    state.undo=null
  }else state.undo={index:state.index,answer:state.answer,note:state.note}
  state.index++
  state.answer=state.note=''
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
  const p=profiles[state.index]
  switch(action){
    case 'close': sheet.close();break
    case 'me': preferences();break
    case 'profile': profile(id===match.id?match:profiles.find(item=>item.id===id));break
    case 'choose': choose(p.answers[Number(id)]);break
    case 'write':
      dialog('Write your own',`<p>${p.prompt}</p>
        <form id="write"><label for="line">Your punchline</label>
          <textarea autofocus rows="3" required maxlength="180" id="line" placeholder="Make it yours…"></textarea>
          <button class="primary" disabled>Show ${p.name}’s pick</button>
        </form>`)
      break
    case 'like': if(state.answer)advance(true);break
    case 'pass': advance(false);break
    case 'undo':
      if(state.undo){
        Object.assign(state,state.undo,{undo:null})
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
      state.undo=null
      save()
      render()
      break
    case 'reset':
      dialog('Reset Banter?',`<p>This clears your local profile, likes, answers and chat messages.</p>
      <div class="actions"><button class="plain" autofocus data-action="me">Cancel</button><button class="primary" data-action="confirm">Reset demo</button></div>`)
      break
    case 'confirm':
      state=blank()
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

