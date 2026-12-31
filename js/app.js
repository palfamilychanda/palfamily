const $ = (s, root=document) => root.querySelector(s);
const sample = {
  branches: [
    {id:'branch-a',name:'PAL Family — Branch A',description:'A branch of the PAL family'},
    {id:'branch-b',name:'PAL Family — Branch B',description:'Another branch of the PAL family'},
    {id:'branch-c',name:'PAL Family — Extended Branch',description:'Relatives connected across generations'}
  ],
  members: [
    {name:'Family elder 1',relation:'Grandparent generation',branch:'Chanda family branch'},
    {name:'Family elder 2',relation:'Grandparent generation',branch:'Pal family branch'},
    {name:'Family member 1',relation:'Parent generation',branch:'Chanda family branch'},
    {name:'Family member 2',relation:'Parent generation',branch:'Pal family branch'},
    {name:'Family member 3',relation:'Younger generation',branch:'Extended family'}
  ],
  events: [
    {title:'Family get-together',type:'Family gathering',date:'2027-01-20',description:'A day to meet, catch up and make memories.'},
    {title:'Family celebration',type:'Celebration',date:'2027-02-14',description:'Add your family celebration details here.'}
  ],
  announcements: [
    {title:'Welcome to PAL Family',body:'Welcome to our shared online space for family stories, milestones and memories. More family updates will be added here.'}
  ],
  albums: [
    {title:'Family gatherings',description:'Photographs from reunions and get-togethers'},
    {title:'Celebrations',description:'Weddings, festivals and special occasions'},
    {title:'Old memories',description:'A place for photographs from earlier generations'}
  ]
};
const pages = {home:'Home',family:'Family directory',tree:'Our family tree',events:'Events & birthdays',gallery:'Photo memories',announcements:'Family noticeboard'};
let page = location.hash.slice(1) || 'home';
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prettyDate = d => new Date(`${d}T12:00:00`).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
function heading(kicker,title,subtitle){return `<div class="page-heading"><p class="eyebrow">${kicker}</p><h1>${title}</h1><p>${subtitle}</p></div>`}
function go(p){page=pages[p]?p:'home';history.replaceState(null,'',`#${page}`);render()}
function home(){return `${heading('পাল পরিবারের গল্প · OUR STORY','Every branch belongs to one tree.','A shared place for the people, stories and moments that make us family.')}<section class="welcome-card"><div><p class="eyebrow">WELCOME TO OUR FAMILY SPACE</p><h2>পাল পরিবার · একসাথে, প্রজন্ম থেকে প্রজন্মে</h2><p>Many branches, one family. Let’s keep our stories close and our connections strong.</p><a class="light-link" href="#tree" data-nav="tree">Explore our family tree <span>→</span></a></div><div class="welcome-art" aria-hidden="true"><span>প</span><small>পাল পরিবার</small></div></section><section class="stats-grid"><article class="stat-card"><span>Family branches</span><b>${sample.branches.length}</b><small>Connected branches</small></article><article class="stat-card"><span>People in our sample directory</span><b>${sample.members.length}</b><small>Replace with family details</small></article><article class="stat-card"><span>Upcoming events</span><b>${sample.events.length}</b><small>Sample calendar entries</small></article><article class="stat-card"><span>Photo albums</span><b>${sample.albums.length}</b><small>Albums ready for memories</small></article></section><section class="home-grid"><article class="content-card"><div class="card-heading"><div><p class="eyebrow">STAY CONNECTED</p><h2>Upcoming events</h2></div><a href="#events" data-nav="events">View all →</a></div>${sample.events.map(e=>`<div class="event-line"><div class="date-box"><b>${new Date(`${e.date}T12:00:00`).getDate()}</b><small>${new Date(`${e.date}T12:00:00`).toLocaleDateString('en-IN',{month:'short'})}</small></div><div><b>${esc(e.title)}</b><small>${esc(e.type)} · ${prettyDate(e.date)}</small></div></div>`).join('')}</article><article class="content-card"><div class="card-heading"><div><p class="eyebrow">FROM THE FAMILY</p><h2>Noticeboard</h2></div><a href="#announcements" data-nav="announcements">Read all →</a></div>${sample.announcements.map(a=>`<div class="announcement-preview"><b>${esc(a.title)}</b><p>${esc(a.body)}</p></div>`).join('')}</article></section><p class="demo-note"><b>Starter content:</b> Names, dates and descriptions currently shown are examples. Replace them with information you have permission to share.</p>`}
function family(){return `${heading('OUR PEOPLE','Family directory','A place to recognise every branch and every generation.')}<div class="notice-strip">This first version uses sample entries. No real family information has been published.</div><div class="member-grid">${sample.members.map((m,i)=>`<article class="member-card"><div class="member-avatar">${['দ','প','অ','স','ম'][i%5]}</div><div><h3>${esc(m.name)}</h3><p>${esc(m.relation)}</p><small>${esc(m.branch)}</small></div></article>`).join('')}</div>`}
function tree(){return `${heading('OUR ROOTS','One family, many branches','A simple starting view of how the extended family can be organised.')}<section class="tree-board"><div class="tree-root"><span>পাল পরিবার</span><b>PAL Family</b></div><div class="tree-branches">${sample.branches.map((b,i)=>`<article class="tree-branch"><div class="branch-node">${esc(b.name)}</div><div class="branch-desc">${esc(b.description)}</div><div class="branch-count">Branch ${i+1}</div></article>`).join('')}</div><p class="tree-hint">Next iteration: connect individual people through parent, child and spouse relationships to create a true interactive genealogy tree.</p></section>`}
function events(){return `${heading('MARK THE MOMENTS','Events & birthdays','Keep family celebrations, milestones and gatherings together.')}<div class="event-list">${sample.events.map(e=>`<article class="event-card"><div class="date-box large"><b>${new Date(`${e.date}T12:00:00`).getDate()}</b><small>${new Date(`${e.date}T12:00:00`).toLocaleDateString('en-IN',{month:'short'})}</small></div><div><p class="eyebrow">${esc(e.type)}</p><h3>${esc(e.title)}</h3><p>${prettyDate(e.date)}</p><small>${esc(e.description)}</small></div></article>`).join('')}</div><p class="demo-note">Calendar entries are examples and can be replaced with your family’s dates.</p>`}
function gallery(){return `${heading('LITTLE MOMENTS, FOREVER','Photo memories','A future home for family photographs, albums and stories.')}<div class="album-grid">${sample.albums.map((a,i)=>`<article class="album-card"><div class="album-art art-${i+1}"><span>${['✿','❋','◌'][i]}</span></div><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p><small>Album placeholder · Photos not uploaded</small></article>`).join('')}</div><div class="notice-strip">We’ll add photo uploads and secure storage when family access controls are introduced. Avoid adding private family photographs to this public version.</div>`}
function announcements(){return `${heading('FAMILY UPDATES','Noticeboard','News, celebrations and messages for everyone.')}<div class="announcement-list">${sample.announcements.map(a=>`<article class="announcement-card"><span class="announcement-symbol">✦</span><div><h3>${esc(a.title)}</h3><p>${esc(a.body)}</p></div></article>`).join('')}</div>`}
function render(){const view={home,family,tree,events,gallery,announcements};$('#page-content').innerHTML=view[page]();document.querySelectorAll('[data-page]').forEach(a=>a.classList.toggle('active',a.dataset.page===page));$('#main-nav').classList.remove('open');}
document.addEventListener('click',e=>{const link=e.target.closest('[data-nav],[data-page]');if(!link)return;e.preventDefault();go(link.dataset.nav||link.dataset.page)});
$('#menu-toggle').addEventListener('click',()=>$('#main-nav').classList.toggle('open'));
window.addEventListener('hashchange',()=>{page=location.hash.slice(1)||'home';render()});
render();
