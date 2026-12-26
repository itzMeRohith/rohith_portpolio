const menuButton=document.getElementById('menuButton');const navLinks=document.getElementById('navLinks');menuButton?.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open))});document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}));

const progress=document.getElementById('progressBar');const updateProgress=()=>{const h=document.documentElement;const max=h.scrollHeight-h.clientHeight;progress.style.width=(max?window.scrollY/max*100:0)+'%'};addEventListener('scroll',updateProgress,{passive:true});updateProgress();

document.getElementById('year').textContent=new Date().getFullYear();

const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const sections=[...document.querySelectorAll('main section[id]')];const navAnchors=[...document.querySelectorAll('.nav-links a[href^="#"]')];const navObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navAnchors.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}})},{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>navObserver.observe(s));

document.querySelectorAll('.project-filters button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.project-filters button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;document.querySelectorAll('.case').forEach(card=>{const cats=(card.dataset.category||'').split(' ');card.classList.toggle('is-hidden',f!=='all'&&!cats.includes(f))})}));

const projectData={
azli: {
  kicker: 'E-commerce · Bangalore, India',
  title: 'My Azli Fresh',
  summary: 'A production e-commerce ecosystem where I worked across backend architecture, APIs, application services, ordering, payments, delivery workflows, AI bot integration and analytics.',
  points: ['Full-stack development', 'Backend architecture & APIs', 'Order / payment / delivery workflows', 'AI bot and analytics integration', 'Production support'],
  tech: 'Node.js · Python · FastAPI · Firebase',
  links: [
    ['Website', 'https://myazlifresh.com/'],
    ['App Store', 'https://apps.apple.com/in/app/my-azli-fresh/id1668533922'],
    ['Google Play', 'https://play.google.com/store/apps/details?hl=en_US&id=com.repad.asli']
  ]
},
factory:{kicker:'Manufacturing Automation',title:'Jogger · Styllo · Winheals',summary:'I visited the factories, studied the real footwear production process and conveyor flow, identified operational requirements and helped convert those workflows into a digital scanning and production-tracking system.',points:['On-site factory study','Workflow digitization planning','Scanning-based pair tracking','Production stage & parameter management','Frontend + backend implementation'],tech:'Node.js · MongoDB · Flutter · Firebase'},
raco:{kicker:'Transportation / Billing · Saudi Arabia',title:'RACO Transport',summary:'Student management and transportation billing software with individual fee management, parent-facing payment workflows and ZATCA-related integration.',points:['Student management','Individual billing','Parent payment workflows','Transportation operations','ZATCA-related integration'],tech:'Flutter · Node.js · React · Firebase',links:[['Website','https://racotransport.com/'],['iOS','https://apps.apple.com/in/app/raco-transport/id6753672763']]},
zaap:{kicker:'Food Delivery · Pattaya, Thailand',title:'Zaap.life / FoodZap',summary:'Food ordering and delivery platform where I worked on Node.js backend services and Flutter-based frontend workflows.',points:['Backend API development','Business logic','Food ordering workflows','Flutter frontend development','Backend/mobile integration'],tech:'Node.js · Flutter · Firebase',links:[['Website','https://zaap.life/']]},
tcs:{kicker:'Engineering / MEP · Dubai, UAE',title:'TCS Building Energy Efficiency Services',summary:'Internal engineering operations system for managing employees, engineers, work assignments, field activities, projects and engineering data.',points:['Employee & engineer management','Work assignment','Field activity tracking','Engineering data management','Operational workflow digitization'],links:[['Website','https://tcstech.me/']]},
salesx: {
  kicker: 'AI Sales Training · Virtual Captains',
  title: 'SalesX',
  summary: 'SalesX uses OpenAI and ElevenLabs to simulate buyer conversations. Learners can try different sales scenarios and use the feedback to decide what to work on in their next practice session.',
  points: ['Simulated sales calls', 'Objection handling', 'Feedback on pitch clarity and voice delivery', 'Practice with pricing conversations'],
  tech: 'OpenAI · ElevenLabs',
  links: [
    ['Open SalesX', 'https://app.salesx.virtualcaptains.com/'],
    ['Virtual Captains', 'https://www.virtualcaptains.com/']
  ]
},
ai:{kicker:'AI / Analytics / Data Integration · Ongoing',title:'AI Analytics Integration Platform',summary:'A plugin-style analytics system designed to connect external APIs or datasets, synchronize business information and support centralized analytics, reporting and AI-assisted insights.',points:['API & dataset integration','Automated synchronization','Sales / business analytics','Centralized data management','Workflow orchestration & automation'],tech:'AI Integrations · API Sync · Analytics · Automation'},
pink:{kicker:'Jewellery Manufacturing',title:'PinkCarot',summary:'Business automation for a gold manufacturing operation, digitizing order taking, order management, distribution and internal workflows.',points:['Order taking','Order management','Distribution workflows','Internal operations','Web-based management']},
stock:{kicker:'Inventory Management',title:'Stock AI',summary:'Inventory and business operations system supporting product management, sales, purchases, stock movements and transaction tracking.',points:['Inventory management','Sales','Purchases','Stock in / out','Transaction records']},
lms:{kicker:'Education / LMS',title:'Aksha Academy / Aaple',summary:'Learning management functionality supporting student administration and individual learner management.',points:['Student management','Individual learner management','Academic records','User management','Administrative workflows'],links:[['Platform','https://aaple.online/']]},
nahla: {
  kicker: 'Customer Ordering · Saudi Arabia',
  title: 'Nahla Al Wadi',
  summary: 'Customer-facing mobile application built in Flutter for ordering, account information, invoices, balances, receipt history and notification interfaces.',
  points: ['Flutter application development', 'Customer ordering UI', 'API integration', 'Invoice / balance / receipt views', 'Notification interfaces'],
  tech: 'Flutter · Firebase',
  links: [
    ['Website', 'https://nahlaalwadi.com/'],
    ['App Store', 'https://apps.apple.com/in/app/nahla-online-customers-app/id6740073374'],
    ['Google Play', 'https://play.google.com/store/apps/details?hl=en_US&id=com.nahlaonline.store']
  ]
}
};

const modal=document.getElementById('projectModal');const modalContent=document.getElementById('modalContent');document.querySelectorAll('.case-open').forEach(btn=>btn.addEventListener('click',()=>{const key=btn.closest('.case').dataset.project;const d=projectData[key];if(!d)return;modalContent.innerHTML=`<div class="modal-inner"><div class="eyebrow">${d.kicker}</div><h3>${d.title}</h3><p>${d.summary}</p>${d.tech?`<div class="case-tech"><span>${d.tech.split(' · ').join('</span><span>')}</span></div>`:''}<div class="modal-points">${(d.points||[]).map(x=>`<div>${x}</div>`).join('')}</div>${d.links?`<div class="modal-links">${d.links.map(([l,u])=>`<a href="${u}" target="_blank" rel="noopener">${l} ↗</a>`).join('')}</div>`:''}</div>`;modal.showModal();document.body.classList.add('modal-open')}));document.querySelector('.modal-close')?.addEventListener('click',()=>modal.close());modal?.addEventListener('close',()=>document.body.classList.remove('modal-open'));modal?.addEventListener('click',e=>{const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()});
