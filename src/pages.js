import {readFileSync} from 'node:fs'
import {projects} from './projects.js'

const fragment=name=>readFileSync('src/'+name+'.html','utf8').trim()
const links={
  LinkedIn:'https://www.linkedin.com/in/kevin-dai-b72952281/',
  GitHub:'https://github.com/yukevindai',
  Devpost:'https://devpost.com/codedai517',
  Instagram:'https://www.instagram.com/kevinroams.exe/'
}
const nav={research:'Research',projects:'Projects',about:'About',resume:'Résumé'}
const instagram=`<a class="creator-link" href="${links.Instagram}" aria-label="Content creator @kevinroams.exe on Instagram">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.25"/><circle cx="17.4" cy="6.7" r="1.2" fill="currentColor" stroke="none"/>
  </svg>@kevinroams.exe ↗</a>`
const sigil=key=>`<span class="sigil ${key}" aria-hidden="true"><img src="assets/marks/${key}.png" alt=""></span>`

function page(active,title,body,layout=''){
  const menu=Object.entries(nav).map(([key,label])=>
    `<a href="${key}.html"${key===active?' aria-current="page"':''}>${label}</a>`).join('\n        ')
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} — Kevin Dai</title>
  <meta name="description" content="Kevin Dai studies chemical engineering and AI at the University of Toronto. Explore his battery research, publications, engineering projects and videos as @kevinroams.exe.">
  <meta name="theme-color" content="#f9f6ee">
  <link rel="icon" href="assets/kd.svg">
  <link rel="preload" href="assets/bebas-neue.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="style.css">
  ${layout==='detail'?'<script defer src="site.js"></script>':''}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header><div class="wrap top">
    <a class="brand" href="index.html" aria-label="Kevin Dai home">Kevin’s field notes</a>
    <nav aria-label="Main">
        ${menu}
    </nav>
  </div></header>
  <main class="wrap ${layout}" id="main">
    ${body}
  </main>
  <footer><div class="wrap bottom">
    <span>© 2026 Kevin Dai</span>
    <div><a href="contact.html">Contact</a>${Object.entries(links).map(([label,url])=>`<a href="${url}">${label}</a>`).join('')}</div>
  </div></footer>
</body>
</html>
`.replace(/[ \t]+$/gm,'')
}

const hero=`<section class="intro">
  <div class="words">
    <span class="hello">hey, I’m</span>
    <h1>Kevin Dai<span>.</span></h1>
    <p>I study chemical engineering at the University of Toronto. I build batteries by hand and use machine learning to study how they age.</p>
    <a class="button primary" href="#research">Explore my research <span aria-hidden="true">↘</span></a>
  </div>
  <div class="snapshots">
    <a class="print portrait" href="about.html" aria-label="About Kevin Dai">
      <img src="assets/kevin.png" width="800" height="800" fetchpriority="high" alt="Kevin overlooking the Golden Gate Bridge">
      <span>San Francisco, CA</span>
    </a>
    <a class="print team" href="biochar.html" aria-label="Explore my Green Technology Lab research">
      <img src="assets/biochar-team.jpg" alt="At the lab bench with a teammate">
      Green Tech Lab ’25
    </a>
  </div>
  <svg class="draw" viewBox="0 0 160 92" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M3 7C28 49 84 60 88 25 91 1 32 29 58 63Q79 86 149 56M127 49l26 6-14 20"/></svg>
</section>
<section aria-label="Highlights" class="highlights">
  <a href="#publications">03 Publications</a>
  <span aria-hidden="true">✳</span>
  <a href="#software">${String(projects.filter(p=>p.award).length).padStart(2,'0')} Hackathon highlights</a>
  <span aria-hidden="true">✳</span>
  ${instagram}
</section>`

const skills={
  'AI & data':['Python','PyTorch','scikit-learn','XGBoost','SHAP'],
  'Software':['TypeScript','FastAPI','Next.js','PostgreSQL','Git'],
  'Engineering':['MATLAB','Aspen Plus','OR-Tools','Arduino'],
  'Lab techniques':['Cell testing','CV / GCD','SEM / EDS','Electrode fabrication']
}
const tags=items=>`<div class="tags">${items.map(t=>`<span>${t}</span>`).join('')}</div>`
const skillsBlock=`<section id="skills"><h2 class="label">Skills</h2>
  <div class="skills">${Object.entries(skills).map(([key,items])=>`<div><strong>${key}</strong>${tags(items)}</div>`).join('')}</div>
</section>`
const awardCredit=award=>award.track?[award.track,award.sponsor]:[award.placement,award.event]
const facts=p=>{
  const items=p.award?[awardCredit(p.award),...p.facts]:p.facts
  return `<div class="facts${p.standings?' standings':''}">${items.map(([value,label])=>`<div><b>${value}</b>${label}</div>`).join('')}</div>`
}
const topic=label=>`<span class="topic">${label}</span>`
const awardSeal=award=>award?`<span class="winner-seal">${award.placement?`<span>${award.placement}</span>`:'Winner'}</span>`:''
const posterLink=({name,poster})=>`<a class="resource-link" href="assets/${poster.file}" target="_blank" rel="noopener" aria-label="Open ${name} poster in a new tab">View poster (${poster.file.endsWith('.pdf')?'PDF':'JPG'}) ↗</a>`
const projectCard=(p,compact=false)=>`<article class="card">
  <a class="project-link" href="${p.slug}.html">
  <div class="cover${p.poster?' poster-cover':''}"><img loading="lazy" src="assets/${p.cover}" alt="">${p.poster?'':topic(p.topic)}${awardSeal(p.award)}</div>
  <div class="card-info">
    <div class="category"><img loading="lazy" src="assets/marks/${p.mark}" alt="">${p.category}${p.poster?topic(p.topic):''}</div>
    <h4>${p.title}</h4>
    <p>${p.subtitle}</p>
    ${compact && p.award?`<div class="award-credit">${awardCredit(p.award).join(' · ')}</div>`:''}
    ${!compact||p.standings?facts(p):''}
    ${compact?'':tags(p.tags)}
  </div>
  </a>
  ${p.poster?posterLink(p):''}
  ${p.interview?`<a class="resource-link" href="${p.interview.url}" target="_blank" rel="noopener">Read our ${p.interview.outlet} interview ↗</a>`:''}
</article>`
const projectGroup=(id,name,items,compact)=>`<section class="group" id="${id}"><h3>${name}</h3>
  <div class="cards${items.length===2?' two':''}">${items.map(p=>projectCard(p,compact)).join('\n')}</div>
</section>`
const sections=[
  ['software','Hackathon highlights'],
  ['agents','Multi-agent systems'],
  ['hardware','Hardware prototypes'],
  ['energy','Summer research']
].map(([id,name])=>({id,name,items:projects.filter(p=>p.group===id)}))
const groups=(sectionsToShow,compact)=>sectionsToShow.map(({id,name,items})=>projectGroup(id,name,items,compact)).join('\n')
const labCards=compact=>`<div class="cards two">${projects.filter(p=>p.lab).map(p=>projectCard(p,compact)).join('')}</div>`
const publications=`<section id="publications"><h2 class="label">Peer-reviewed publications</h2>${fragment('papers')}</section>`
const experience=`<section id="experience"><h2 class="label">Experience</h2>${fragment('experience')}</section>`
const reels=[
  ['DhWt8y7gN8n','Behind the memes'],
  ['Dex0Z9sgD0w','Freezing cold · 冷死了'],
  ['DdG266NMEec','Back to school · UGC']
]
const creator=`<div class="creator-intro">
    <p>I’m also a content creator on Instagram. I teach Chinese slang through memes and everyday situations. “Back to school” is an example of my UGC work.</p>
    <div class="creator-stat"><strong>13M views</strong> in my best month</div>
  </div>
  <div class="reels">${reels.map(([id,label])=>{
    const url=`https://www.instagram.com/reel/${id}/`
    return `<figure>
      <iframe loading="lazy" title="Instagram Reel by @kevinroams.exe · ${label}" src="${url}embed/" scrolling="no" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>
      <figcaption><a href="${url}" target="_blank" rel="noopener" aria-label="Open ${label} on Instagram">${label} ↗</a></figcaption>
    </figure>`
  }).join('')}</div>`
const aboutBlock=`<section class="note" id="creator"><h2 class="label">Outside the lab</h2>${creator}
  <div class="actions">${instagram}<a class="text-link" href="about.html">More about me →</a><a class="text-link" href="contact.html">Get in touch →</a></div></section>`
const home=`${hero}
<section id="research">
  <h2 class="label">Research</h2>
  <div id="energy">${labCards(true)}</div>
  <a class="text-link" href="research.html">Research notes & posters →</a>
</section>
${publications}
<section id="projects">
  <h2 class="label">Projects</h2>
  ${groups(sections.filter(s=>s.id!=='energy'),true)}
  <a class="text-link" href="projects.html">All projects →</a>
</section>
${experience}
${skillsBlock}
${aboutBlock}`

const listing=`<div class="label">Projects</div>
<h1>Engineering projects</h1>
<div class="actions">
  ${sections.map(({id,name,items})=>`<a class="button" href="#${id}">${name} (${items.length})</a>`).join('\n')}
</div>
${groups(sections,false)}
<a class="text-link" href="${links.GitHub}?tab=repositories">More on GitHub ↗</a>`
const research=`<div class="label">Research</div>
<h1>Battery materials & machine learning</h1>
<p class="lead">I publish as Yu Kevin Dai. My contributions include assembling and testing coin cells, analyzing cell performance, and drafting manuscripts.</p>
${publications}
<section id="posters"><h2 class="label">Lab projects & posters</h2>
${labCards(false)}</section>`
const about=`<div class="label">About</div><h1>Kevin Dai</h1>
<div class="about-intro">
  <img src="assets/aiche.webp" alt="Kevin Dai at the AIChE conference">
  <div><div class="school">${sigil('uoft')}<div><b>University of Toronto</b><p>Chemical Engineering · AI Engineering minor</p><p>Expected graduation in April 2028</p></div></div>
  <p>I'm a chemical engineering student in Toronto. My lab work has taken me from testing electrodes made of wood to figuring out how the same battery recipe ended up in both the training and test sets of a model.</p>
  <p>At IESO, I work on long-term planning for Ontario’s electricity grid. Outside work, I’ve been building assistive devices with friends, including smart glasses and a wearable that helps people find objects.</p></div>
</div>
<section id="creator"><h2 class="label">Outside the lab</h2>
${creator}
<div class="actions">${instagram}<a class="button" href="https://www.youtube.com/@kevinroams9">YouTube ↗</a><a class="button" href="https://www.tiktok.com/@kevinroams.exe">TikTok ↗</a></div>
<h3>Teaching at Cal Hacks</h3><p>I led a workshop on building with CREAO AI at Cal Hacks 13.0.</p></section>
${experience}${skillsBlock}`
const contact=`<div class="label">Contact</div><h1>Get in touch</h1>
<p class="lead">For engineering roles, research, or a project you’d like to work on together, send me a message on LinkedIn.</p>
<div class="contacts">${Object.entries(links).map(([label,url],i)=>`<a href="${url}"><span>${label}</span><strong>${['Kevin Dai','yukevindai','codedai517','@kevinroams.exe'][i]} ↗</strong></a>`).join('')}</div>`

function gallery(items){
  if(!items.length) return ''
  const slides=items.map(([file,caption],i)=>{
    const medium=file.endsWith('.mp4')
      ?`<video controls playsinline preload="metadata" src="assets/${file}" aria-label="${caption}"></video>`
      :`<a class="full-image" href="assets/${file}" target="_blank" rel="noopener" aria-label="Open full size in a new tab — ${caption}"><img src="assets/${file}" alt="${caption}" ${i?'loading="lazy"':''}></a>`
    const credit=file==='toronto-block.svg'?' · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>':''
    return `<figure ${i?'hidden':''}>${medium}<figcaption>${caption}${credit}</figcaption></figure>`
  })
  const thumbnails=items.length>1
    ?`<div class="thumbnails">${items.map(([file,caption],i)=>`<button type="button" aria-label="Show ${caption}" aria-current="${i===0}">${file.endsWith('.mp4')?'<span aria-hidden="true">▶</span>':`<img src="assets/${file}" alt="" loading="lazy">`}</button>`).join('')}</div>`:''
  return `<div class="gallery" role="region" aria-label="Project media">${slides.join('\n')}
    ${slides.length>1?`<div class="switch"><button aria-label="Previous slide">←</button><span aria-live="polite">1 / ${slides.length}</span><button aria-label="Next slide">→</button></div>`:''}
    ${thumbnails}
  </div>`
}
function demo({name,youtubeId}){
  return `<figure class="demo">
    <iframe title="${name} demo" src="https://www.youtube-nocookie.com/embed/${youtubeId}"
      referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
    <figcaption>${name} demo <a class="text-link" href="https://youtu.be/${youtubeId}">Watch on YouTube ↗</a></figcaption>
  </figure>`
}
function researchPoster(p){
  const {file,caption}=p.poster
  return `<figure class="poster">
    <a href="assets/${file}" target="_blank" rel="noopener" aria-label="Open full-size ${p.name} poster in a new tab">
      <img src="assets/${p.cover}" alt="${caption}" width="1600" height="1200">
    </a>
    <figcaption>Summer research · 2025 ${posterLink(p)}</figcaption>
  </figure>`
}
function detail(p,i){
  const next=projects[(i+1)%projects.length]
  const feature=p.poster?researchPoster(p):p.youtubeId?demo(p):''
  return `<a class="back" href="projects.html">← All projects</a>
  <div class="category"><img src="assets/marks/${p.mark}" alt="">${p.category}${awardSeal(p.award)}</div>
  <h1>${p.title}</h1><p class="lead">${p.subtitle}</p>
  <div class="byline">${topic(p.topic)}<span>${p.tech}</span></div>
  ${facts(p)}
  ${feature||gallery(p.media)}
  <div class="story">${p.story[0].heading?'':'<h2 class="label">Project notes</h2>'}
    ${p.story.map(t=>typeof t==='string'?`<p>${t}</p>`:`<h2 class="label">${t.heading}</h2><p>${t.text}</p>`).join('')}
    ${p.interview?`<a class="interview" href="${p.interview.url}" target="_blank" rel="noopener">
      <span>${p.interview.outlet} · Team interview by ${p.interview.author}</span>
      <strong>${p.interview.title} ↗</strong>
    </a>`:''}
    ${tags(p.tags)}
    ${p.links.length?`<div class="actions">${p.links.map(([text,href],j)=>`<a class="button ${j?'':'primary'}" href="${href}">${text} ↗</a>`).join('')}</div>`:''}
  </div>
  ${feature?gallery(p.media):''}
  <div class="next"><a href="projects.html">← All projects</a><a href="${next.slug}.html">${next.name} →</a></div>`
}

export const pages={
  index:page('','Battery Research & Chemical Engineering',home,'home'),
  projects:page('projects','Projects',listing,'listing'),
  research:page('research','Research',research,'research'),
  about:page('about','About',about,'about'),
  contact:page('contact','Contact',contact,'contact'),
  resume:page('resume','Résumé',fragment('resume'),'resume')
}
projects.forEach((p,i)=>{pages[p.slug]=page(p.lab?'research':'projects',p.name,detail(p,i),'detail')})
