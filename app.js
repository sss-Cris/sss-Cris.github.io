// Navigation and shared components
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)]
const main=$('main'), popup=$('dialog'), ids=Object.keys(tabs)
let lang=0
try{lang=Number(localStorage.getItem('yifan-lang')==='1')}catch{}
const tr=(zh,en)=>lang?en:zh, pick=pair=>pair[lang]
const state={slide:0,nodes:'chunks',graph:0,iteration:0,filter:'all',search:'',view:'cabinet',category:'all',season:'',flipped:false,section:'projects'}
const gh='https://github.com/'+person.handle
const paperVenue=p=>p.preprint?p.venue+tr(' · 预印本',' · Preprint'):p.venue
const paperLink=p=>link(p.url||'https://doi.org/'+p.doi,p.preprint?tr('阅读预印本','Read preprint'):tr('阅读论文','Read paper'))
const paperList=()=>publications.map(p=>paperEntry(p)).join('')
const pic=(id,cl='')=>`<img class="${cl}" src="images/${id}.png" alt="">`
const svg=id=>`<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`
const arrow=()=>'<b class="chev" aria-hidden="true"></b>'
const badge=(s)=>`<span class="flag">${s}</span>`
const pending=()=>badge(tr('待补充','Coming soon'))
const number=i=>String(i).padStart(2,'0')
const link=(url,text,cl='text-link')=>`<a class="${cl}" href="${url}" target="_blank" rel="noopener">${text} ${svg('out')}</a>`
const tags=p=>`<div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>`
const btn=(href,s,light=false)=>`<a href="#/${href}" class="btn ${light?'light':''}">${light?'':svg('play')}${s}</a>`
const forward=(id,text)=>`<a class="go" href="#/${id}">${text} ${arrow()}</a>`
const head=(zh,en,end='',icon='')=>`<div class="heading flex"><div class="flex">${icon?pic(icon):''}<h2>${tr(zh,en)}</h2><small>${en.toUpperCase()}</small></div>${end}</div>`
const switcher=(key,entries,value)=>`<div class="switch">${entries.map(([k,s])=>`<button data-key="${key}" data-value="${k}" aria-pressed="${k===value}">${s}</button>`).join('')}</div>`
function cover(id,graphic,extra=''){
 const i=ids.indexOf(id)
 return `<section class="cover ${id}"><div class="shell flex"><div class="coverTitle"><div class="eyebrow">YIFAN FC &nbsp; / &nbsp; ${number(i)}</div><h1>${tr(tabs[id][0],menuLabels[i])}</h1><strong>${menuLabels[i]}</strong>${extra}</div>${graphic}</div></section>`
}
function showDialog(title,html){
 popup.innerHTML=`<button class="close" aria-label="${tr('关闭','Close')}">×</button><h2 id="popupTitle">${title}</h2>${html}`
 popup.showModal()
}
function tile(p){
 return `<a class="card" href="#/projects/${p.name}"><img src="${p.art}" alt=""><span class="id">${number(projects.indexOf(p)+1)}</span><div class="copy"><h3 class="project-title">${p.name} ${arrow()}</h3><p class="desc">${pick(p.summary)}</p>${tags(p)}</div></a>`
}
function paperEntry(publication=paper){
 return `<article class="panel paper"><div class="eyebrow">${paperVenue(publication)} · ${publication.year}</div><h3 lang="en">${publication.title}</h3><p>${publication.authors.replace(person.name,'<b>'+person.name+'</b>')}</p>
 <div class="row">${paperLink(publication)} ${forward('projects/'+publication.project,tr('相关项目','View project'))}</div></article>`
}
const pad=()=>`<svg class="pad" viewBox="0 0 32 22" aria-hidden="true"><path fill="#101938" d="M3 5h2V3h22v2h2v4h2v11h-7v-2h-3v-2H11v2H8v2H1V9h2z"/><path fill="#748bbb" d="M5 6h22v5h2v7h-4v-2h-3v-2H10v2H7v2H3v-7h2z"/><path fill="#e5f2ff" d="M5 5h22v2h-6v5H11v-2H5z"/><path fill="#101938" d="M7 7h2v2h2v2H9v2H7v-2H5V9h2z"/><path fill="#ff3749" d="M21 10h3v3h-3z"/><path fill="#ffdc32" d="M24 7h3v3h-3z"/></svg>`
function highlightContent(){
 return state.section==='projects'?`<div class="grid">${projects.map(tile).join('')}</div>`:state.section==='research'?paperList():shelf()
}
function home(){
 const pitch=$('#pitch').content.cloneNode(true)
 pitch.querySelector('[data-t]').textContent=tr('个人作品集','PORTFOLIO')
 pitch.querySelector('.player').setAttribute('aria-label',pick(tabs.profile))
 pitch.querySelector('.pitchCopy').textContent=pick(person.tagline)
 pitch.querySelector('.actions').innerHTML=btn('profile',tr('球探报告','Profile'))+btn('projects',tr('查看作品','Projects'),true)
 const scoreboard=[['projects','projects',tr('项目作品','Projects'),number(projects.length)],['research','book',tr('学术论文','Papers'),number(collection[0].items.length)],['honors','honors',tr('荣誉表彰','Honors'),collection[1].items.length?number(collection[1].items.length):'—'],['honors','medal',tr('竞赛获奖','Contests'),collection[2].items.length?number(collection[2].items.length):'—']]
 main.innerHTML=`<div class="score"><div class="shell">${scoreboard.map(([id,icon,text,n])=>`<a href="#/${id}">${pic(icon)}<span>${text}</span><b>${n}</b></a>`).join('')}</div></div>
 <div class="shell">
 <section class="block menuArea"><div class="heading flex"><div class="flex">${pad()}<h2>${tr('生涯菜单','Career menu')}</h2><small>CAREER MENU</small></div></div>
 <div class="portals">${ids.slice(1).map((id,i)=>`<a href="#/${id}" class="portal ${id}"><div class="stamp">${pic(id)}</div><div><h3>${pick(tabs[id])}</h3><small>${menuLabels[i+1]}</small></div>${arrow()}</a>`).join('')}</div></section>
 <section class="block">${head('精选成果','Highlights',switcher('section',[['projects',tr('项目','Projects')],['research',tr('论文','Papers')],['honors',tr('荣誉','Honors')]],state.section),'honors')}
 ${highlightContent()}</section>
 <section class="block">${head('最新动态','Latest news','','book')}
 <a class="news panel" href="#/research/${mghrlPaper.project}"><b>${mghrlPaper.year}</b>${badge(tr('预印本','Preprint'))}<span>${tr('MGHRL 预印本已在 arXiv 公开','MGHRL preprint available on arXiv')}</span>${arrow()}</a>
 <a class="news panel" href="#/research/${paper.project}"><b>${paper.year}</b>${badge(tr('论文','Paper'))}<span>${tr('GFork 论文收录于','GFork in')} <em>${paper.venue}</em></span>${arrow()}</a></section></div>`
 main.prepend(pitch)
}
// Scouting report and printable CV share the same public data
function report(resume){
 const name=tr(person.cn,person.name)
 const current=pick(person.currentSchool)
 const education=[{school:current,title:['计算机科学与技术 · 博士研究生','Computer Science and Technology · PhD'],dates:tr('在读','Present')},...person.education]
 const line=(title,dates,description,extra="")=>`<div class="cv-entry"><div class="cv-title"><h3>${title}</h3><time>${dates}</time></div><p>${description}</p>${extra}</div>`
 const edu=education.map((item,i)=>line(item.school||pick(person.school),item.dates,pick(item.title))).join('')
 const jobs=person.experience.map((item,i)=>line(pick(item.title),item.dates,pick(item.text),item.proof?`<button class="proofLink" data-job="${i}">${tr('查看实习证明','View internship certificate')}</button>`:''))
 const panels=person.applied.map(item=>`<div class="cv-entry"><h3>${pick(item.title)}</h3><p>${pick(item.text)}</p></div>`).join('')
 const papers=paperList()+`<div class="inventions">${patents.map((pt,j)=>`<button data-item="3" data-entry="${j}"><span>${pt.year}</span><div><b>${pick(pt.title)}</b><p>${pick(pt.detail)} · ${pt.code}</p></div>${arrow()}</button>`).join('')}</div>`
 const awards=[...contests,distinctions[0]].map(item=>{
 const k=contests.indexOf(item)
 return `<button data-item="${k<0?1:2}" data-entry="${k<0?0:k}"><span>${item.year}</span><div><b>${pick(item.title)}</b>${k<0?'':`<p>${pick(item.detail)}</p>`}</div>${proofLink(item)}${arrow()}</button>`
 }).join('')
 const skills=`<div class="skillset"><p>${pick(person.focus)}</p>${tags({tags:person.skills})}</div>`
 const parts=[
 [tr('教育经历','Education'),edu],
 [tr('实践经历','Experience'),resume?jobs.join(''):jobs[0]+`<details class="campus"><summary>${tr('校园经历 · 2 项','Campus leadership · 2 roles')}</summary>${jobs.slice(1).join('')}</details>`],
 [tr('项目经历','Selected projects'),panels],
 [tr('科研成果','Publication & patents'),papers],
 [tr('荣誉奖励','Selected honors'),`<div class="awardlist">${awards}</div>${forward('honors',tr('全部成果','All achievements'))}`]
 ]
 if(resume) parts.splice(1,0,[tr('专业技能','Technical skills'),skills])
 const portrait=`<img class="realPhoto" src="${person.photo}" alt="${name}">`
 const card=`<aside><button class="playercard ${state.flipped?'flipped':''}" aria-pressed="${state.flipped}" data-do="flip">
 <span class="row"><strong>${person.number}</strong> <span>★ YIFAN FC</span></span>
 ${state.flipped?`<div class="reverse">${portrait}</div>`:`<div class="portrait">${pic('player')}</div>`}
 <strong>${person.name.toUpperCase()}</strong><span class="flip">↻ &nbsp; ${tr('翻转球员卡','Flip player card')}</span></button>
 <div class="basic panel"><div><div class="eyebrow">PLAYER NO. ${person.number}</div><h3>${name}</h3></div>
 <div class="club"><b>${current}</b><p>${pick(person.currentProgram)}</p></div>
 <div class="areas"><b>${tr('研究与技能','Research & skills')}</b>${skills}</div>${link(gh,'@'+person.handle)}</div></aside>`
 const contact=`<div class="cvContact"><div><b>${current}</b><p>${pick(person.currentProgram)}</p>${link(gh,'github.com/'+person.handle)}</div>${portrait}</div>`
 main.innerHTML=`<div class="shell report ${resume?'resume':''}">
 <div class="titlebar"><div><div class="eyebrow">${resume?'CURRICULUM VITAE':'SCOUTING REPORT'}</div><h1>${resume?name:pick(tabs.profile)}</h1></div>
 <div class="row">${resume?`<a class="go" href="#/profile">← ${pick(tabs.profile)}</a><button class="btn" data-do="print">${tr('打印 / 存为 PDF','Print / Save PDF')}</button>`:btn('resume',tr('简历视图','Résumé view'),true)}</div></div>
 <div class="reportBody">${resume?contact:card}
 <div class="sheet panel">${parts.map(([title,html],i)=>`<section><h2><span>${number(i+1)}</span>${title}</h2>${html}</section>`).join('')}</div>
 </div></div>`
}

// Both gallery views and the season card use the same underlying entries.
const galleryItems=group=>group.items.concat(group.extra||[])
function galleryRows(){
 return collection.flatMap((group,i)=>galleryItems(group).map((entry,j)=>({group,i,entry,j})))
  .sort((a,b)=>(b.entry.year||0)-(a.entry.year||0))
}
function shelf(){
 return `<div class="shelf cabinet">${collection.map((group,i)=>{
   const entry=group.items[0]
   if(!entry||group.listOnly)return ''
   return `<button data-item="${i}" aria-haspopup="dialog">${pic(group.icon)}<span><b>${pick(group.name)}</b><small>${pick(entry.short||entry.title)} <time>${entry.year}</time></small></span></button>`
 }).join('')}</div>`
}
function honorsList(rows){
 const cats=[['all',tr('全部','All')],...collection.map((g,i)=>[String(i),pick(g.name)])]
 const visible=rows.filter(r=>state.category==='all'||String(r.i)===state.category)
 const count=visible.length
 return `<div class="collectionTools"><div class="categories">${switcher('category',cats,state.category)}</div>
 <small role="status">${tr('共 '+count+' 项',count+' '+(count===1?'entry':'entries'))}</small></div>
 <div class="shelf list">${visible.map(({group,i,entry,j})=>{
 if(group.listOnly)return `<article class="honorSummary">${pic(entry.icon||group.icon)}
 <div>${state.category==='all'?`<small>${pick(group.name)}</small>`:''}<b>${pick(entry.title)}</b><p class="entryMeta">${pick(entry.detail)}</p></div></article>`
 const summary=entry.publication?paperVenue(entry.publication):pick(entry.detail)
 const action=entry.action?pick(entry.action):entry.publication?tr('论文详情','Paper'):entry.record?tr('专利详情','Patent'):entry.proof?tr('查看证书','Certificate'):tr('详情','Details')
 return `<button data-item="${i}" data-entry="${j}" aria-haspopup="dialog">${pic(group.icon)}
 <span><small>${entry.year} · ${pick(group.name)}</small><b>${entry.publication?.title||pick(entry.title)}</b>
 <span class="entryMeta">${summary}</span></span>
 <strong class="itemAction${entry.proof?' proofLink':''}">${action}</strong>${arrow()}</button>`
 }).join('')}</div>`
}
function annualCard(rows){
 const years=[...new Set(rows.map(r=>String(r.entry.year)))]
 const year=years.includes(state.season)?state.season:years[0]
 const entries=rows.filter(r=>String(r.entry.year)===year)
 return `<section class="block seasonArchive">
 ${head('年度限定球员卡','Season card',switcher('season',years.map(y=>[y,y]),year))}
 <div class="ticket" aria-live="polite">
 <div class="ticketPlayer">${pic('player')}<b>22</b><small>YIFAN GUAN</small></div>
 <div class="ticketBody"><div class="ticketTop"><b>${year}</b><small>YIFAN FC &nbsp; / &nbsp; SEASON</small></div>
 ${entries.map(({entry,i,j,group})=>`<button data-item="${i}" data-entry="${j}" aria-haspopup="dialog">${pic(entry.icon||group.icon)}<span>${entry.publication?entry.publication.project+' · '+paperVenue(entry.publication):pick(entry.short||entry.title)}</span>${arrow()}</button>`).join('')}</div>
 </div></section>`
}
function honors(){
 const all=galleryRows(),rows=all.filter(r=>!r.entry.annualOnly),list=state.view==='list'
 const note=tr('展柜展示四个板块的代表性成果。切换到「列表」可查看全部 '+rows.length+' 项，选择「其他」可查看奖学金、集体荣誉等。','The cabinet features four highlights. Choose List for all '+rows.length+' entries or filter by Other for scholarships, group honors and more.')
 main.innerHTML=cover('honors',`<div class="displayCase">${pic('honors')}${pic('jersey','kit')}${pic('honors')}</div>`)+`<div class="shell trophyRoom">
 <section class="block">${head('荣誉收藏','Collection',switcher('view',[['cabinet',tr('展柜','Cabinet')],['list',tr('列表','List')]],state.view))}
 ${list?honorsList(rows):`<p class="collection-note">${note}</p>${shelf()}`}</section>
 ${list?'':annualCard(all.filter(r=>r.entry.year))}</div>`
}


function proofLink(entry){
 return entry.proof?`<strong class="proofLink">${tr('查看证书','View certificate')}</strong>`:''
}
function proofPreview(entry){
 const file=entry.record||entry.proof
 if(!file)return ''
 const caption=entry.caption?pick(entry.caption):entry.record?tr('专利著录信息','Patent record'):tr('证书预览 · 已遮挡隐私信息','Certificate · Personal details redacted')
 return `<div class="proofView">
 <div class="proofBar"><small>${caption}</small><button data-do="zoom" aria-pressed="false">${tr('放大','Zoom in')}</button></div>
 <div class="proofFrame" tabindex="0"><img src="${file}" alt="${pick(entry.title)} · ${caption}"></div></div>`
}
function showItem(i,j){
 const group=collection[i],entry=galleryItems(group)[j]
 if(!entry)return showDialog(pick(group.name),`<div class="vacant">${pic(group.icon)}<p>${tr('展位预留，相关成果待补充。','This space is reserved for future entries.')}</p></div>`)
 if(entry.record)return showDialog(pick(group.name),`<h3>${pick(entry.title)}</h3><p class="patentDetail">${pick(entry.detail)} · <time>${entry.date}</time></p><b class="mono">${entry.codeLabel?pick(entry.codeLabel)+' ':''}${entry.code}</b>${proofPreview(entry)}`)
 showDialog(pick(group.name),entry.publication?paperEntry(entry.publication):`<h3>${pick(entry.title)} · ${entry.year}</h3><p>${entry.code?entry.code+" · ":""}${entry.detail?pick(entry.detail):''}</p>${proofPreview(entry)}`)
}


// Intro match. The only entry points are the site root and #/game.
function startMatch(){
 const root=document.createElement('section')
 root.className='opening'
 const art=['runner','football','stadium','kickoff','press','gol','player']
 root.innerHTML=`<canvas aria-hidden="true"></canvas><div hidden class="matchAssets">${art.map(n=>pic(n)).join('')}</div>
 <div class="matchShade"></div>
 <div class="matchTop"><div class="matchLang"><button lang="zh-CN" aria-label="中文">中</button><button lang="en" aria-label="English">EN</button></div>
 <div class="matchScore" hidden>${pic('football')} YIFAN FC <b>0 – 0</b></div>
 <button class="matchSkip"><span></span><i aria-hidden="true"></i></button></div>
 <button class="startGame" aria-label="Start Game">${svg('play')}${pic('press')}</button>
 <div class="choosePlayer" hidden><h1></h1><button class="matchChoice">
 <span class="matchCard"><span><b>22</b>★ YIFAN FC</span>${pic('player')}<strong>YIFAN GUAN</strong></span>
 <span class="matchAction confirmPlayer">${svg('play')}<span></span></span></button></div>
 <div class="playHint" role="status" hidden></div>
 <button class="matchAction shootBall" hidden>${pic('football')}<span></span></button>
 <div class="matchLive" style="position:absolute;clip-path:inset(100%)" aria-live="polite"></div>`
 document.body.append(root)
 document.body.classList.add('inMatch')
 const el=s=>root.querySelector(s),canvas=el('canvas'),ctx=canvas.getContext('2d',{alpha:false})
 const sprites=Object.fromEntries(art.map((id,i)=>[id,el('.matchAssets').children[i]]))
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 const controls=new AbortController(),on=(o,t,fn)=>o.addEventListener(t,fn,{signal:controls.signal})
 const held=new Set(),round=Math.round,clamp=(x,l,h)=>Math.max(l,Math.min(h,x)),pi=Math.PI
 let W,H,cx,phase='title',elapsed=0,clock=0,last=0,raf=0,alive=true
 let distance=52.5,x=0,step=0,moving=false,pointer=null,target=0,particles=[],aim=1
 let shotStart=null,prevBall=null,trail=[],leaving=false
 const bg=document.createElement('canvas')
 const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(round(x),round(y),Math.max(1,round(w)),Math.max(1,round(h)))}
 function line(x,y,u,v,c,size=1){
  const count=Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y),1))
  ctx.fillStyle=c
  for(let i=0;i<=count;i++)ctx.fillRect(round(x+(u-x)*i/count),round(y+(v-y)*i/count),size,size)
 }
 function oval(x,y,a,b,c){
  b=Math.max(1,round(b))
  for(let j=-b;j<=b;j++){
   const w=round(a*Math.sqrt(1-j*j/(b*b)))
   box(x-w,y+j,2*w+1,1,c)
  }
 }
 function image(id,x,y,w,h=w*sprites[id].naturalHeight/sprites[id].naturalWidth){
  if(!sprites[id].naturalWidth)return
  ctx.drawImage(sprites[id],round(x-w/2),round(y-h/2),round(w),round(h))
 }
 function sparkle(x,y,s,c){
  box(x-s,y,s*2+1,1,c);box(x,y-s,1,s*2+1,c)
  if(s>=3)box(x-1,y-1,3,3,c)
 }
 function labels(){
  document.documentElement.lang=lang?'en':'zh-CN'
  document.title='YIFAN FC · '+tr('开场赛','Kickoff')
  root.setAttribute('aria-label',tr('22 号开场赛','Number 22 kickoff'))
  root.querySelectorAll('.matchLang button').forEach((b,i)=>b.setAttribute('aria-pressed',i===lang))
  el('.matchSkip span').textContent=tr('直接进入主页','Skip to home')
  el('.choosePlayer h1').textContent=tr('选择球员','SELECT PLAYER')
  el('.confirmPlayer span').textContent=tr('选择关燚凡','Select Yifan')
  el('.playHint').innerHTML=`<span class="keysHint">${tr('按住 <b>↑ / W</b> 带球前进　<b>← → / A D</b> 变向','Hold <b>↑ / W</b> to dribble · <b>← → / A D</b> to steer')}</span><span class="touchHint">${tr('按住球场前进，左右拖动变向','Hold the pitch to run · Drag to steer')}</span>`
  el('.shootBall span').innerHTML=tr('射门','SHOOT')+`<span class="keysHint"> · ${tr('空格','SPACE')}</span>`
 }
 function clearInput(){held.clear();pointer=null;moving=false}
 function change(next){
  phase=root.dataset.stage=next;elapsed=0;clearInput()
  const menu=phase==='title'||phase==='select'
  for(const [selector,visible] of [['.startGame',phase==='title'],['.choosePlayer',phase==='select'],['.playHint',phase==='play'],['.shootBall',phase==='ready'],['.matchLang',menu],['.matchScore',!menu]]){
   el(selector).hidden=!visible
  }
  if(phase==='select')el('.matchChoice').focus({preventScroll:true})
  if(phase==='ready')el('.matchLive').textContent=tr('到达禁区，按空格或点击射门','In range. Press space or tap Shoot.')
  if(phase==='goal'){
   el('.matchScore b').textContent='1 – 0'
   el('.matchLive').textContent=tr('进球！即将进入主页。','Goal! Entering the portfolio.')
   if(!reduce)for(let i=0;i<160;i++){
    const dir=i%2?1:-1
    particles.push({x:dir===1?0:W,y:H*(.46+Math.random()*.4),u:dir*W*(.11+.39*Math.random()),v:-H*(.3+Math.random()*.88),t:Math.random()*.45,c:['#ffe03c','#ff3459','#fff9e8','#59f8ff','#ff893c'][i%5]})
   }
  }
  if(phase==='exit'){
   root.insertAdjacentHTML('beforeend','<div class="exitStripes">'+Array.from({length:12},(_,i)=>`<i style="--order:${i}"></i>`).join('')+'</div>')
  }
  if(menu||phase==='play')size()
 }
 function finish(){
  if(!alive||leaving)return
  leaving=true
  if(phase==='exit'&&!reduce){
   const wipe=el('.exitStripes')
   wipe.classList.add('revealPitch')
   document.body.append(wipe)
   setTimeout(()=>wipe.remove(),620)
  }
  location.replace('#/home')
 }
 function size(){
  const ratio=root.clientWidth/Math.max(1,root.clientHeight)
  H=ratio<.85?480:360
  W=Math.max(150,round(H*ratio));cx=W/2
  canvas.width=bg.width=W;canvas.height=bg.height=H;ctx.imageSmoothingEnabled=false
  const g=bg.getContext('2d');g.imageSmoothingEnabled=false
  const idle=phase==='title'||phase==='select'
  const horizon=round(H*(idle?.535:.34)),width=round(Math.max(W,H*(idle?1.53:1.45))),height=round(width*137/640)
  g.fillStyle='#278cf0';g.fillRect(0,0,W,H)
  if(sprites.stadium.naturalWidth)g.drawImage(sprites.stadium,0,0,640,137,round((W-width)/2),horizon-height,width,height)
  if(shotStart&&prevBall){shotStart=null;prevBall=null;trail=[]}
 }
 function shoot(){
  if(phase!=='ready')return
  aim=x<-.3?1:-1;shotStart=prevBall
  change('shot')
 }
 function advance(){
  if(phase==='title')change('select')
  else if(phase==='select')change('play')
  else if(phase==='ready')shoot()
 }
 on(el('.startGame'),'click',advance)
 on(el('.matchChoice'),'click',advance)
 on(el('.shootBall'),'click',shoot)
 on(el('.matchSkip'),'click',finish)
 on(el('.matchLang'),'click',e=>{
  if(!e.target.lang)return
  lang=Number(e.target.lang==='en')
  try{localStorage.setItem('yifan-lang',String(lang))}catch{}
  labels()
 })
 on(window,'keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='Escape'){finish();return}
  if(['Space','Enter'].includes(e.code)){
   if(e.target.closest?.('.matchLang,.matchSkip')&&e.code==='Enter')return
   e.preventDefault()
   if(!e.repeat)advance()
   return
  }
  if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight'].includes(e.code)){
   e.preventDefault()
   if(phase==='play')held.add(e.code)
  }
 })
 on(window,'keyup',e=>held.delete(e.code))
 on(canvas,'pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  if(phase==='ready'){shoot();return}
  if(phase!=='play')return
  pointer=e.pointerId;canvas.setPointerCapture(pointer)
  target=e.clientX/root.clientWidth-.5
 })
 on(canvas,'pointermove',e=>{if(pointer===e.pointerId)target=e.clientX/root.clientWidth-.5})
 for(const event of ['pointercancel','pointerup','lostpointercapture'])on(canvas,event,e=>{if(e.pointerId===pointer)pointer=null})
 on(window,'blur',clearInput)
 on(document,'visibilitychange',()=>{clearInput();last=0})
 on(window,'resize',size)
 function update(dt){
  elapsed+=dt;clock+=dt
  if(phase==='play'){
   const key=(a,b)=>Number(held.has(a)||held.has(b))
   let dx=key('ArrowRight','KeyD')-key('ArrowLeft','KeyA')
   let dz=key('ArrowUp','KeyW')-key('ArrowDown','KeyS')
   if(pointer!==null){dz=1;dx=clamp((target*24-x)*.5,-1,1)}
   const old=x,dist=distance
   x=clamp(x+dx*dt*5.9,-6.5,6.5)
   distance=clamp(distance-dz*dt*9.5,15,52.5)
   const traveled=Math.hypot(x-old,dist-distance)
   moving=traveled>0
   step+=traveled*1.62
   if(distance<=15)change('ready')
  }else if(phase==='shot'&&elapsed>=.8)change('goal')
  else if(phase==='goal'&&elapsed>(reduce?1.35:2.55))change('exit')
  else if(phase==='exit'&&elapsed>(reduce?.02:.6)){finish();return}
 }

 function drawPitch(idle){
  const horizon=round(H*(idle?.535:.34)),base=H*(idle?.724:.773)
  const near=idle?13:16
  const scale=Math.min(H*(idle?.078:.094),W*(idle?.075:.091))
  const camX=x*.75
  const perspective=z=>near/(near+distance-z)
  const X=(a,z)=>cx+(a-camX)*scale*perspective(z),Y=z=>horizon+(base-horizon)*perspective(z)
  ctx.drawImage(bg,0,0)
  for(let y=horizon;y<H;y++){
   const t=(y-horizon)/(base-horizon),z=distance+near-near/Math.max(.01,t)
   const stripe=Math.floor((z+2)/5)&1
   const c=y<Y(0)?'#60b549':stripe?(t>1.75?'#159453':'#2dae52'):(t>1.75?'#24a456':'#4ebe53')
   box(0,y,W,1,c)
  }
  // The same blade of grass stays fixed to its world coordinate as the camera advances.
  for(let i=0;i<1550;i++){
   const z=(i*631%1009)/16-3
   if(z>=distance+near*.8||z<0)continue
   const f=perspective(z),sx=X(((i*1171)%4093)/68-30,z),sy=Y(z)
   if(sx<0||sx>=W||sy>=H)continue
   box(sx,sy,Math.max(1,f*2),f*.65,i%3?'#0b803e45':'#b9f06275')
  }
  function paint(a,b,c,d){
   if(Math.min(b,d)>distance+near*.78)return
   const z=Math.min(b,distance+near*.78),k=Math.min(d,distance+near*.78)
   line(X(a,z),Y(z),X(c,k),Y(k),'#eaffd3',clamp(round(perspective((z+k)/2)*2.3),1,4))
  }
  paint(-34,0,34,0);paint(-34,0,-34,53);paint(34,0,34,53)
  if(distance>43){
   paint(-34,52.5,34,52.5)
   oval(X(0,52.5),Y(52.5),4,2,'#f7ffe1')
  }
  function curve(z,r,a,b){
   const n=68
   let lastX,lastY
   for(let k=0;k<=n;k++){
    const t=a+(b-a)*k/n,zz=z+r*Math.sin(t)
    if(zz>distance+near*.71){lastX=null;continue}
    const u=X(Math.cos(t)*r,zz),v=Y(zz)
    if(lastX!=null)line(lastX,lastY,u,v,'#edffdc',clamp(round(perspective(zz)*2.4),1,5))
    lastX=u;lastY=v
   }
  }
  if(distance>34)curve(52.5,idle?6.9:9.15,0,2*pi)
  if(!idle){
   for(let [width,z] of [[20.16,16.5],[9.16,5.5]]){
    paint(-width,0,-width,z);paint(-width,z,width,z);paint(width,z,width,0)
   }
   curve(11,9.15,.646,pi-.646)
   oval(X(0,11),Y(11),3,1,'#eaffd3')
  }
  return {base,horizon,scale,px:X(x,distance),gx:X(0,0),gy:Y(0),gw:Math.min(W*.69,scale*perspective(0)*10.1)}
 }
 function drawGoal(g,u,scored){
  const {gx,gy,gw}=g,h=gw*.35,l=gx-gw/2,r=gx+gw/2,top=gy-h
  const post=Math.max(2,round(gw/42)),pulse=scored?Math.max(0,1-elapsed*2):0
  const navy='#19324a',white='#fffdec'
  box(l,gy,gw*1.12,3,'#03624089')
  box(l,top,gw,h,'#13465d88')
  for(let i=0;i<=18;i++){
   const x=l+gw*i/18,j=Math.sin(pi*i/18)*pulse*gw*.07*aim
   line(x,top,x+j,gy,'#d7f7efba')
  }
  for(let i=0;i<=7;i++){
   const y=top+h*i/7
   line(l,y,r,y,'#f1ffedb2')
  }
  for(const [a,b,c,d]of [[l,top,l,gy],[r,top,r,gy],[l,top,r,top]]){
   line(a-1,b-1,c-1,d-1,navy,post+2)
   line(a,b,c,d,white,post)
  }
  // The keeper commits to the opposite corner.
  const dive=clamp((u-.2)*1.65,0,1),s=gw/100
  const kx=gx-aim*gw*.26*dive,ky=gy+2-s*10-s*8*Math.sin(dive*pi)
  ctx.save();ctx.translate(round(kx),round(ky));ctx.rotate(-aim*dive*1.18);ctx.scale(s,s)
  const limb=(x1,y1,x2,y2,c,w)=>{line(x1-1,y1-1,x2-1,y2-1,'#101938',w+2);line(x1,y1,x2,y2,c,w)}
  for(const dir of [-1,1]){
   limb(dir*2-2,2,dir*5-2,9,'#192451',4)
   limb(dir*3-2,-5,dir*10-2,-7-round(2*Math.sin(clock*4)),'#ffcd1a',4)
   box(dir*11-2,-8-round(2*Math.sin(clock*4)),4,4,white)
  }
  box(-6,-7,12,12,navy);box(-5,-7,10,9,'#ffdc31');box(-3,-8,6,1,'#ffe788')
  box(-5,-16,10,10,navy);box(-4,-13,8,6,'#f2a363');box(-2,-11,1,2,navy);box(2,-11,1,2,navy)
  ctx.restore()
 }
 function ballAt(b){
  oval(b.x,b.ground,b.r*1.04,b.r*.27,'#06334275')
  ctx.save();ctx.translate(round(b.x),round(b.y));ctx.rotate(b.angle)
  image('football',0,0,b.r*2.26);ctx.restore()
 }
 function drawPlayer(px,ground,h,frame,yLift=0){
  const w=h*160/168
  oval(px,ground,w*.35,h*.044,'#04394a77')
  if(sprites.runner.naturalWidth)ctx.drawImage(sprites.runner,frame*160,0,160,168,round(px-w*.5),round(ground-h*.94-yLift),round(w),round(h))
 }
 function mark(x,y){
  const bob=reduce?0:round(2*Math.sin(clock*4))
  const letters=['0110011110','1110010011','0110010011','0110011110','0110011000','0110011000','1111011000']
  for(const outline of [2,0])letters.forEach((row,j)=>[...row].forEach((pixel,k)=>{
   if(pixel==='1')box(x-10+k*2-outline,y+bob-15+j*2-outline,2+2*outline,2+2*outline,outline?'#101938':'#ffdf37')
  }))
  for(let j=0;j<5;j++)box(x-5+j,y+3+bob+j,11-j*2,2,'#101938')
  for(let j=0;j<3;j++)box(x-3+j,y+4+bob+j,7-j*2,1,'#ffdf37')
 }
 function drawTitle(g){
  const w=Math.min(W*.78,H*1.14),y=H*.292
  const lift=reduce?0:round(Math.sin(clock*2)*1.3)
  const by=y-w*.112-H*.055+lift,rad=H*.046
  for(let sign of [-1,1])for(let i=0;i<3;i++){
   const width=(1.62-i*.38)*rad
   const x=cx+sign*(rad*1.28+width*.5)
   box(x-width/2,by+(i-1)*rad*.42,width,rad*.23,'#164688')
   box(x-width/2,by+(i-1)*rad*.42-1,width,rad*.19,i===1?'#ffdb3a':'#fff9e1')
  }
  image('football',cx,by,rad*2.2)
  image('kickoff',cx,y+lift,w)
  for(let i=0;i<8;i++){
   const x=cx+(i%2?-1:1)*(w*(.18+.093*(i%4))),sy=i<4?y-w*.13-4:y+w*.13+3
   const size=reduce?2:round(2+1.4*Math.sin(clock*3+i*2))
   sparkle(x,sy,size,i%3?'#fcfff5':'#ffda2d')
  }
  const ph=Math.min(H*.25,W*.42)
  drawPlayer(cx,g.base,ph,0)
  mark(cx,g.base-ph-6)
  ballAt({x:cx+ph*.36,y:g.base-ph*.077,ground:g.base,r:ph*.078,angle:0})
 }
 function effects(){
  if(!reduce)for(let i=0;i<6;i++){
   const t=elapsed-(i*.25+.08)
   if(t<0||t>.74)continue
   const r=Math.min(H*.17,W*.19)*(1-Math.exp(-3.2*t))
   const x=W*(i%2?.84:.16),y=H*(.31-.052*(i%3))
   ctx.globalAlpha=clamp((.74-t)*3.5,0,1)
   for(let k=0;k<13;k++){
    const a=k*pi*2/13,dx=r*Math.cos(a),dy=r*Math.sin(a)
    const fall=t*t*26,c=k%2?'#fff8a1':i%3?'#fff':'#ff6a30'
    line(x+dx*.8,y+dy*.8+fall,x+dx,y+dy+fall,c,2)
    sparkle(x+dx,y+dy+fall,2,c)
   }
   ctx.globalAlpha=1
  }
  for(const p of particles){
   const t=elapsed-p.t
   if(t<0)continue
   const x=p.x+p.u*t,y=p.y+p.v*t+H*.47*t*t
   if(y<H)box(x,y,Math.cos(t*9)*2+2,3+Math.sin(t*11)*2,p.c)
  }
  const w=Math.min(W*.74,H*.83)*(reduce?1:1+.08*Math.sin(elapsed*11)*Math.exp(-elapsed*2))
  image('gol',cx,H*.23,w)
  for(let i=0;i<10;i++){
   const t=2*pi*i/10
   sparkle(cx+Math.cos(t)*w*.56,H*.23+Math.sin(t)*w*.205,reduce?2:round(2+Math.sin(10*elapsed+i)*1.5),'#ffef72')
  }
 }
 function draw(){
  const idle=phase==='title'||phase==='select',scored=phase==='goal'||phase==='exit'
  const g=drawPitch(idle)
  if(idle){if(phase==='title')drawTitle(g);return}
  const {px,base,gx,gy,gw}=g
  const u=scored?1:phase==='shot'?clamp((elapsed-.12)/.68,0,1):0
  drawGoal(g,u,scored)
  const h=Math.min(H*.202,W*.356)
  if(phase==='play'&&distance>23){
   for(let k=0;k<3;k++){
    const y=base-h-17-k*8
    if(y<gy+3)continue
    const col=reduce||Math.floor(clock*5)%3===k?'#ffda31':'#fcffdb'
    line(px-6,y,px,y-4,'#0f614e',3);line(px,y-4,px+6,y,'#0f614e',3)
    line(px-6,y,px,y-4,col,2);line(px,y-4,px+6,y,col,2)
   }
  }
  const cycle=step%(2*pi)
  const frame=moving?1+Math.floor(cycle/(2*pi)*8):phase==='shot'&&elapsed<.38?9:0
  // Roll just ahead of the right boot. Its outside arc keeps the ball visible.
  const dribble=moving?(1-Math.sin(step))*.5:0
  const bx=px+h*(.32+.064*dribble)
  const by=base-h*(.045+.185*dribble)
  const foot={x:bx,y:by-h*.082-(moving?Math.abs(Math.sin(step*2))*3:0),r:h*.083,ground:by,angle:step*2}
  let ball=foot
  if(phase==='shot'||scored){
   const a=shotStart||foot,v=1-(1-u)**1.65
   const endX=gx+aim*gw*.32,endY=gy-gw*.215
   ball={x:a.x+(endX-a.x)*v+aim*Math.sin(pi*u)*gw*.06,
     y:a.y+(endY-a.y)*v-Math.sin(pi*u)*H*.086,
     ground:a.ground+(gy-a.ground)*v,r:a.r+(gw*.033-a.r)*v,angle:step+u*14}
   if(scored){
    ball.y=endY+Math.min(1,elapsed*elapsed*3.6)*gw*.19-Math.max(0,1-Math.abs(elapsed-.72)*7)*gw*.04
    ball.x-=aim*Math.min(1,elapsed)*gw*.06
   }else if(u>0&&!reduce){
    trail.push(ball);if(trail.length>7)trail.shift()
    trail.forEach((p,i)=>{ctx.globalAlpha=(i+1)*.075;oval(p.x,p.y,p.r,p.r,'#feffae')});ctx.globalAlpha=1
   }
  }
  prevBall=ball
  if(scored){
   ballAt(ball)
   const t=phase==='exit'?2.5:elapsed
   const jump=reduce?0:Math.max(0,Math.sin((t-.12)*7))*h*.18
   const scale=1+.49*clamp(t*2,0,1)
   drawPlayer(px+(cx-px)*clamp(t*1.7,0,1),base+H*.08*clamp(t*2,0,1),h*scale,jump>1?11:10,jump)
   effects()
  }else{
   drawPlayer(px,base,h,frame)
   ballAt(ball)
  }
 }
 function frame(now){
  if(!alive)return
  const idle=phase==='title'||phase==='select'
  if(idle&&last&&now-last<50){raf=requestAnimationFrame(frame);return}
  const dt=last?Math.min(.06,(now-last)/1000):0
  last=now
  update(dt);draw()
  raf=requestAnimationFrame(frame)
 }
 labels();change('title')
 Promise.allSettled(Object.values(sprites).map(i=>i.decode())).then(()=>{if(alive){size();raf=requestAnimationFrame(frame)}})
 return ()=>{
  alive=false;cancelAnimationFrame(raf);controls.abort()
  document.body.classList.remove('inMatch');root.remove()
 }
}


// Projects
function tv(){
 const p=projects[state.slide]
 return `<div class="tv"><div class="feet"></div><div class="screen"><a href="#/projects/${p.name}"><img src="${p.art}" alt="${p.name}"></a></div><div class="knobs"><i></i><i></i><div></div></div></div>
 <div class="mvp"><div class="eyebrow">★ &nbsp; ${tr('精选项目','FEATURED PROJECT')} &nbsp; ${number(state.slide+1)} / ${number(projects.length)}</div><h2>${p.name}</h2>
 <p>${pick(p.headline)}</p><div class="row">${btn('projects/'+p.name,tr('查看详情','Details'))}
 <div class="row remotes"><button data-do="prev" aria-label="${tr('上一个项目','Previous project')}">◀</button><button data-do="next" aria-label="${tr('下一个项目','Next project')}">▶</button></div></div></div>`
}
function filterProjects(){
 const tokens=state.search.toLowerCase().trim().split(/\s+/)
 const entries=projects.filter(p=>{
  if(state.filter!=='all'&&state.filter!==p.group)return false
  const fields=[p.name,p.repo,...p.tags,...p.summary,...p.detail,...p.notes,p.terms,p.paper?.title,p.paper?.venue,...groups[p.group]].join(' ').toLowerCase()
  return tokens.every(t=>t==='c'?p.tags.includes('C'):fields.includes(t))
 })
 $('.matchCount').textContent=entries.length+' / '+projects.length
 $('.results').innerHTML=entries.length?entries.map(tile).join(''):`<div class="empty"><p>${tr('没有符合条件的项目','No matching projects')}</p><button class="text-link" data-do="reset">${tr('查看全部项目','Show all projects')}</button></div>`
}
function library(){
 const options=Object.entries(groups).filter(([k])=>k==='all'||projects.some(p=>p.group===k)).map(([k,v])=>[k,pick(v)])
 main.innerHTML=`<section class="cinema"><div class="shell"><h1>${tr('比赛集锦','Match highlights')} ${lang?'':'<small>MATCH HIGHLIGHTS</small>'}</h1><div class="theatre" aria-live="polite">${tv()}</div></div></section>
 <section class="shell block projectLibrary">${head('全部作品','All projects',link(gh+'?tab=repositories','GitHub'),'projects')}
 <div class="filters">${switcher('filter',options,state.filter)}
 <label class="search"><i></i><input type="search" aria-label="${tr('搜索项目','Search projects')}" placeholder="${tr('搜索项目或技术…','Search name or topic…')}"><output class="matchCount"></output></label></div>
 <div aria-live="polite" class="grid results"></div></section>`
 const input=$('.search input');input.value=state.search
 input.oninput=()=>{state.search=input.value;filterProjects()};filterProjects()
}
function phraseDemo(){
 const chunks=state.nodes==='chunks'
 const tokens=chunks?['Player 22','scored.','He','celebrated.']:['Player','22','scored.','He','celebrated.']
 return `<div class="demoTitle"><h2>${tr('从文本到节点','From text to nodes')}</h2>
 ${switcher('nodes',[['words',tr('单词','Words')],['chunks',tr('短语','Phrases')]],state.nodes)}</div>
 <div class="demoScreen tokenDemo" lang="en">${tokens.map((word,i)=>`<b class="${chunks&&(i===0||word==='He')?'mention':''}">${word}</b>`).join('')}</div>
 <p>${chunks?tr('短语示意中，“Player 22”和“He”指同一个人。图中的共指边把两个黄色节点连起来。','“Player 22” and “He” refer to the same person. A coreference edge connects the two highlighted nodes.'):tr('按单词切分时，“Player”和“22”是两个节点。切换到短语视图，看看它们如何合并。','At word level, “Player” and “22” are separate nodes. Switch to phrases to see how they combine.')}</p>`
}
function graphDemo(){
 const [,nodes,edges,score]=graphSizes[state.graph]
 return `<div class="demoTitle"><h2>${tr('节点分类结果','Classification results')}</h2>
 <select id="graphSize" aria-label="${tr('选择数据集','Select dataset')}">${graphSizes.map(([name],i)=>`<option value="${i}" ${state.graph===i?'selected':''}>${name}</option>`).join('')}</select></div>
 <div class="demoScreen graphDemo" aria-live="polite">${[[nodes,tr('节点','Nodes')],[edges,tr('边','Edges')],[score.toFixed(2)+'%',tr('测试准确率','Accuracy')]].map(([v,name])=>`<div><strong>${v.toLocaleString('en-US')}</strong><small>${name}</small></div>`).join('')}</div>
 <p>${tr('7 个数据集的平均测试准确率为 86.84%。数据来自预印本','Mean test accuracy across seven datasets was 86.84%. See')} ${link('https://arxiv.org/pdf/2609.05574v1#page=7',tr('表 1 和表 2','Tables 1 and 2'))}</p>`
}
// A fixed symmetric example, independent of the C executable.
function qrExample(step){
 let a=2,b=1,d=2
 for(let i=0;i<step;i++){
  const norm=Math.hypot(a,b),c=a/norm,s=b/norm
  const r12=c*b+s*d,r22=c*d-s*b
  a=norm*c+r12*s;b=r22*s;d=r22*c
 }
 return [a,b,b,d]
}
function matrixValues(){
 return qrExample(state.iteration).map((v,i)=>`<b class="${i===0||i===3?'diagonal':''}">${v.toFixed(4)}</b>`).join('')
}
function matrixDemo(){
 return `<div class="demoTitle"><h2>${tr('QR 迭代示例','QR iteration example')}</h2><output for="steps" class="stepLabel">${state.iteration} / 50</output></div>
 <div class="demoScreen matrixDemo"><div class="matrixGrid">${matrixValues()}</div>
 <label>${tr('迭代次数','Iterations')}<input type="range" id="steps" min="0" max="50" value="${state.iteration}"></label></div>
 <p>${tr('拖动滑块，观察黄色对角线上的两个数如何从 2 逐渐接近 3 和 1。示例保留四位小数。','Move the slider to see the two yellow diagonal entries approach 3 and 1. Values are rounded to four decimal places.')}</p>`
}
function project(p){
 const idx=projects.indexOf(p),prev=projects[(idx+projects.length-1)%projects.length],next=projects[(idx+1)%projects.length]
 const repo=gh+'/'+p.repo
 const demo={GFork:phraseDemo,MGHRL:graphDemo,Matrix:matrixDemo}[p.name]
 main.innerHTML=`<div class="shell project">
 <a class="go" href="#/projects">← ${tr('返回作品列表','Back to projects')}</a>
 <div class="projectHead"><img src="${p.art}" alt=""><div><div class="eyebrow">${pick(groups[p.group])} / PROJECT ${number(idx+1)}</div>
 <h1>${p.name}</h1><p>${pick(p.summary)}</p>${tags(p)}<div class="row">${link(repo,svg('git')+tr('查看源码','View code'),'btn')}${p.paper?paperLink(p.paper):''}</div></div></div>
 <div class="sheet panel matchSheet">
 <section><h2>${tr('项目介绍','Overview')}</h2><p>${pick(p.detail)}</p></section>
 ${demo?`<section class="projectDemo">${demo()}</section>`:''}
 <section><h2>${pick(p.section)}</h2><p>${pick(p.notes)}</p>
 ${p.paper?`<div class="paperCredit"><strong lang="en">${p.paper.title}</strong><br>${p.paper.authors.replace(person.name,'<b>'+person.name+'</b>')}<br><em>${paperVenue(p.paper)}</em> · ${p.paper.year}</div>`:''}
 <div class="row fileLinks">${p.files.map(([file,zh,en])=>link(repo+'/blob/'+p.branch+'/'+file,tr(zh,en)+' · '+file.split('/').pop())).join('')}</div></section></div>
 <div class="row projectEnd"><a class="go" href="#/projects/${prev.name}">← ${prev.name}</a>${forward('projects/'+next.name,next.name)}</div></div>`
 if($('#graphSize'))$('#graphSize').onchange=e=>{
  state.graph=+e.target.value
  const [,n,m,score]=graphSizes[state.graph]
  $$('.graphDemo strong').forEach((el,i)=>el.textContent=i===2?score.toFixed(2)+'%':[n,m][i].toLocaleString('en-US'))
 }
 if($('#steps'))$('#steps').oninput=e=>{
  state.iteration=+e.target.value
  $('.stepLabel').textContent=state.iteration+' / 50'
  $('.matrixGrid').innerHTML=matrixValues()
 }
}


// Research articles share bibliographic metadata with the profile and honors list.
function bibtex(p){
 const surnameFirst=p.authors.split(', ').map(name=>{
  const parts=name.split(' ')
  return parts.pop()+', '+parts.join(' ')
 }).join(' and ')
 const fields={
  title:'{'+p.title+'}',author:surnameFirst,year:p.year,
  ...(p.preprint?{eprint:p.venue.split(':')[1],archivePrefix:'arXiv',primaryClass:p.primaryClass,url:p.url}
    :{journal:p.venue,volume:p.volume,pages:p.article,doi:p.doi})
 }
 return '@'+(p.preprint?'misc':'article')+'{'+p.key+',\n'+Object.entries(fields).map(([k,v])=>'  '+k+' = {'+v+'}').join(',\n')+'\n}'
}
function citePaper(p){
 const citation=bibtex(p)
 showDialog('BibTeX · '+p.project,`<div class="citation">
  <textarea aria-label="BibTeX" readonly spellcheck="false" dir="ltr"></textarea>
  <div class="row"><button class="btn" data-do="copy-cite">${tr('复制引用','Copy citation')}</button>
  <a class="text-link" href="data:application/x-bibtex;charset=utf-8,${encodeURIComponent(citation)}" download="${p.project}.bib">${tr('下载 .bib','Download .bib')}</a></div>
  <div role="status"></div></div>`)
 popup.querySelector('textarea').value=citation
}
async function copyCitation(){
 const box=popup.querySelector('.citation textarea'),status=popup.querySelector('.citation [role=status]')
 let copied=false
 try{await navigator.clipboard.writeText(box.value);copied=true}
 catch{
  box.focus();box.select()
  try{copied=document.execCommand('copy')}catch{}
 }
 status.textContent=copied?tr('引用已复制','Citation copied'):tr('已选中引用，请手动复制。','Citation selected. Copy it with your keyboard.')
}
function study(p,index){
 const project=projects.find(item=>item.name===p.project)
 const venue=p.preprint?p.venue:p.venue+' '+p.volume+', '+p.article
 const status=p.preprint?tr('预印本','Preprint'):tr('期刊论文','Journal article')
 return `<article class="paper panel study" id="study-${p.project}">
  <div class="studyTopic">
   <img src="${project.art}" alt="">
   <div><small>${number(index+1)} / ${p.project}</small><h3>${pick(p.area)}</h3>
   ${forward('projects/'+p.project,tr('项目演示','Project demo'))}</div>
  </div>
  <div class="studyInfo">
   <div class="studyVenue"><span>${status}</span><b>${p.year}</b><span>${venue}</span></div>
   <h3 lang="en">${p.title}</h3>
   <p class="byline" lang="en">${p.authors.split(', ').map(a=>a===person.name?'<b>'+a+'</b>':'<span>'+a+'</span>').join(', ')}</p>
   <p class="abstract">${pick(p.finding)}</p>
   <div class="row studyLinks">${paperLink(p)}${link(gh+'/'+project.repo,svg('git')+tr('源码','Code'))}
   <button class="text-link" data-cite="${index}" aria-haspopup="dialog" aria-label="${p.project+' BibTeX'}">BibTeX</button></div>
  </div></article>`
}
function research(){
 main.innerHTML=cover('research',`<div class="lab">${pic('mghrl')}${pic('research')}</div>`)+`<section class="shell block studies">
 ${head('研究方向与论文','Research & publications','','book')}
 ${publications.map(study).join('')}</section>`
}


function life(){
 main.innerHTML=cover('life',`<div class="locker">${pic('jersey')}${pic('life')}${pic('football')}</div>`)+`<div class="shell block">${head('生活相册','Albums')}<div class="grid albums">
 ${lifePosts.map((post,i)=>{
 const inner=`<div class="scene scene${i}">${pic(post.icon)}</div><div class="copy"><h3>${pick(post.title)}</h3>${post.text?`<p>${pick(post.text)}</p>`:pending()}</div>`
 return post.text?`<button class="card" data-post="${i}">${inner}</button>`:`<article class="panel">${inner}</article>`
 }).join('')}</div></div>`
}
function menu(open){
 $('nav').classList.toggle('open',open)
 $('.menuBtn').setAttribute('aria-expanded',String(open))
}
function render(){
 if(popup.open)popup.close()
 const [,key,name]=location.hash.split('/')
 const route=ids.includes(key)||key==='resume'?key:'home'
 const active=route==='resume'?'profile':route
 const p=route==='projects'&&projects.find(a=>a.name===name)
 document.documentElement.lang=lang?'en':'zh-CN'
 document.title=(p?p.name:pick(tabs[active]))+' · Yifan Guan'
 $('.menuBtn').setAttribute('aria-label',tr('导航菜单','Navigation menu'))
 $$('.lang button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===lang)))
 menu(false)
 $('nav').innerHTML=ids.map(id=>`<a href="#/${id}" ${id===active?'aria-current="page"':''}>${pick(tabs[id])}</a>`).join('')
 $('footer').innerHTML=`<div class="shell flex"><span class="mono">© Yifan Guan</span>${link(gh,svg('git')+' @'+person.handle)}${route==='home'?`<a class="replay" href="#/game">↻ ${tr('重玩开场','Replay intro')}</a>`:''}<button data-do="up">${tr('回到顶部','Back to top')} ↑</button></div>`
 const pages={home,profile:()=>report(false),resume:()=>report(true),honors,projects:()=>p?project(p):library(),research,life}
 pages[route]()
}
function redraw(){
 const current=window.scrollY
 render()
 window.scrollTo({top:current,behavior:'instant'})
}
document.addEventListener('click',e=>{
 const target=e.target.closest('a,button')
 if(!e.target.closest('nav,.menuBtn'))menu(false)
 if(e.target===popup){
  const box=popup.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)popup.close()
 }
 if(!target)return
 const {key,value,item,post,do:action}=target.dataset
 if(target.matches('.menuBtn'))menu(!$('nav').classList.contains('open'))
 if(target.matches('.close'))popup.close()
 if(target.matches('.lang button')){
  lang=Number(target.lang==='en')
  try{localStorage.setItem('yifan-lang',String(lang))}catch{}
  redraw()
 }
 if(target.matches('a[href^="#/"]')){
   menu(false)
   if(target.hash===location.hash){e.preventDefault();window.scrollTo({top:0})}
 }
 if(key){
  if(key==='view'&&state.view!==value)state.category='all'
  state[key]=value
  redraw()
  document.querySelector(`[data-key="${key}"][data-value="${value}"]`)?.focus({preventScroll:true})
 }
 if(item!==undefined)showItem(+item,Number(target.dataset.entry||0))
 if(post!==undefined){
  let p=lifePosts[post];showDialog(pick(p.title),`<div class="scene scene0">${pic(p.icon)}</div><p>${pick(p.text)}</p>`)
 }
 if(target.dataset.cite!==undefined)citePaper(publications[Number(target.dataset.cite)])
 if(action==='copy-cite')copyCitation()
 if(action==='up')window.scrollTo({top:0})
 if(target.dataset.job!==undefined){
  const job=person.experience[Number(target.dataset.job)]
  if(job?.proof)showDialog(pick(job.title),proofPreview(job))
 }
 if(action==='zoom'){
  const frame=popup.querySelector('.proofFrame')
  const zoom=frame.classList.toggle('zoomed')
  target.setAttribute('aria-pressed',String(zoom))
  target.textContent=zoom?tr('还原','Fit'):tr('放大','Zoom in')
  frame.scrollTo(0,0)
 }
 if(action==='print')window.print()
 if(action==='flip'){state.flipped=!state.flipped;redraw();$('.playercard').focus({preventScroll:true})}
 if(action==='reset'){state.search='';state.filter='all';redraw()}
 if(action==='next'||action==='prev'){
  state.slide=(state.slide+(action==='next'?1:-1)+projects.length)%projects.length
  $('.theatre').innerHTML=tv()
  $('button[data-do="'+action+'"]').focus({preventScroll:true})
 }
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('.menuBtn').focus()}})
let disposeMatch
function openRoute(){
 if(disposeMatch){disposeMatch();disposeMatch=null}
 render()
 if(!location.hash||location.hash==='#/'||location.hash==='#/game'){
  window.scrollTo({top:0,behavior:'instant'})
  disposeMatch=startMatch()
  return
 }
 const [,section,project]=location.hash.split('/')
 const study=section==='research'&&project&&document.getElementById('study-'+project)
 if(study){
  study.classList.add('linkedStudy')
  study.scrollIntoView({block:'start',behavior:'instant'})
 }else window.scrollTo({top:0,behavior:'instant'})
}
window.addEventListener('hashchange',openRoute)
openRoute()

