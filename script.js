const menuButton = document.getElementById('menuButton');
const navLinks = document.getElementById('navLinks');

function setNavigationOpen(open) {
  navLinks.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menuButton.addEventListener('click', () => setNavigationOpen(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setNavigationOpen(false)));
menuButton.closest('nav').addEventListener('keydown', event => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) {
    setNavigationOpen(false);
    menuButton.focus();
  }
});

const progress=document.getElementById('progressBar');const updateProgress=()=>{const h=document.documentElement;const max=h.scrollHeight-h.clientHeight;progress.style.width=(max?window.scrollY/max*100:0)+'%'};addEventListener('scroll',updateProgress,{passive:true});updateProgress();

document.getElementById('year').textContent=new Date().getFullYear();

const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const sections=[...document.querySelectorAll('main section[id]')];const navAnchors=[...document.querySelectorAll('.nav-links a[href^="#"]')];const navObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navAnchors.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id))}})},{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>navObserver.observe(s));

const projectDetails = {
  pink: {
    requirement: 'Track jewellery from manufacturing order and department work through material reconciliation, finished stock and sales.',
    solution: 'Integrated the ERP frontend and backend around Job Cards, department operations, gold and diamond movements, and permanent barcodes for finished pieces. The system connects approved stock to quotations and sales workflows.',
    role: 'Worked on manufacturing workflows and frontend/backend integration across Job Cards, material accounting, barcodes and finished stock conversion.',
    features: [
      'Manufacturing orders, Job Cards and department operations',
      'Gold and diamond inventory, material issues and returns',
      'Material gain and loss calculations',
      'Barcode generation and piece-level tracking',
      'Hallmarking where required and finished product conversion',
      'Quotations and sales integration'
    ],
    outcome: 'The ERP connects manufacturing, stock and sales. Recent changes to department assignments, approval and historical Job Card corrections have been reviewed in source and are pending end-to-end runtime validation.'
  },
  salesx: {
    requirement: 'Give learners a way to rehearse sales conversations and receive feedback before speaking with customers.',
    solution: 'The platform uses OpenAI and ElevenLabs for simulated buyer conversations. Learners can replay sales scenarios and review feedback on their delivery.',
    role: 'As Technical Lead, I led the development team, coordinated implementation, and oversaw final delivery and handover.',
    features: ['Simulated sales calls', 'Objection handling', 'Pitch and voice delivery feedback', 'Pricing conversation practice'],
    outcome: 'The team completed and delivered SalesX, and I oversaw its successful handover to Virtual Captains.',
    links: [
      ['Product overview', 'https://www.virtualcaptains.com/salesx'],
      ['Virtual Captains', 'https://www.virtualcaptains.com/']
    ]
  },
  ai: {
    requirement: 'Bring business data from separate systems together for reporting and AI-assisted analysis.',
    solution: 'Built a plugin-style integration layer that connects external APIs or datasets, synchronizes the records and makes them available for reporting and analysis.',
    role: 'Completed the technical implementation, including application development, data integration and AI integration.',
    features: ['API and dataset connections', 'Automated data synchronization', 'Centralized analytics and reporting', 'AI-assisted analysis'],
    outcome: 'The planned software implementation is complete. Marketing and commercial launch preparation are the next phase.'
  },
  factory: {
    requirement: 'Track footwear pairs by production stage and connect conveyor-line activity to packing and stock movements.',
    solution: 'Translated factory steps into barcode scanning workflows. The system associates scans with pairs, production stages and factory stock, then tracks packing and finished goods movements.',
    role: 'Visited the factories, studied the conveyor process, designed the digital workflow and contributed to frontend and backend implementation.',
    features: ['Pair identification and stage scans', 'Colour and production parameters', 'Barcode-linked packing and box lookup', 'Finished goods stock in and stock out'],
    outcome: 'Production and inventory scan workflows were exercised locally, including pair allocation, box tracking and stock movements. The later inventory rollout and physical print-and-rescan acceptance still need production verification.'
  },
  clinic: {
    requirement: 'Give clinics a shared system for patient records and appointments while allowing each clinic to manage its own users, plan and features.',
    solution: 'The modular multi-tenant design separates clinic, platform administration and public booking workflows. The proposed backend uses Express.js, TypeScript, MySQL and TypeORM. The verified frontend uses React and TypeScript to demonstrate tenant administration and role-specific views.',
    role: 'Worked on the clinic and platform workflows and the frontend prototype for administration, patient management and booking.',
    features: [
      'Clinic administration and patient CRM',
      'Public appointment booking prototype',
      'Role-based permissions design',
      'Subscription and feature management previews',
      'WhatsApp notification and booking workflow design'
    ],
    outcome: 'The frontend demonstrates the clinic, administration and booking flows using sample data. Backend enforcement of permissions, persistence and live WhatsApp delivery remain unverified.'
  },
  zaap: {
    requirement: 'Allow customers to order from a Pattaya cloud kitchen and connect those orders to the kitchen’s delivery operation.',
    solution: 'Connected a Flutter customer app to Node.js services for food ordering and backend processing, including the order and delivery workflows.',
    role: 'Developed backend APIs and order logic and worked on the Flutter customer interface and its API integration.',
    features: ['Food catalogue and customer ordering', 'Backend order processing', 'Customer delivery workflows'],
    outcome: 'The customer app was previously published. Current store availability and production operation are unverified.',
    links: [['Website', 'https://zaap.life/']]
  },
  azli: {
    requirement: 'Connect grocery browsing and checkout to payment and delivery operations.',
    solution: 'Designed backend services and APIs for the catalogue, cart, order, payment and delivery flows and integrated them with the mobile app.',
    role: 'Worked as a Full-Stack Developer and Backend Architect, with responsibility for backend design, APIs, mobile integration and production support.',
    features: ['Catalogue, cart and ordering', 'Payment and delivery workflows', 'Mobile integration', 'Analytics and AI bot integration'],
    outcome: 'The platform reached production and the customer app was published.',
    links: [
      ['Website', 'https://myazlifresh.com/'],
      ['App Store', 'https://apps.apple.com/in/app/my-azli-fresh/id1668533922'],
      ['Google Play', 'https://play.google.com/store/apps/details?hl=en_US&id=com.repad.asli']
    ]
  },
  raco: {
    requirement: 'Manage transportation charges for individual students and allow parents to pay them.',
    solution: 'Connected student and transportation records to individual billing, fee collection and ZATCA-related invoicing workflows.',
    role: 'Contributed to delivery of the student management, billing and parent payment workflows.',
    features: ['Student transportation records', 'Individual fee management', 'Parent payments', 'ZATCA-related invoicing integration'],
    outcome: 'Delivered student management and fee collection workflows with parent payment support.',
    links: [
      ['Website', 'https://racotransport.com/'],
      ['iOS', 'https://apps.apple.com/in/app/raco-transport/id6753672763']
    ]
  },
  tcs: {
    requirement: 'Coordinate engineering teams and field assignments for building-energy projects.',
    solution: 'Digitized employee and engineer records, assignments, projects and field activity in an internal operations tool.',
    role: 'Contributed to digitizing engineering work assignments and operational tracking.',
    features: ['Staff and engineer records', 'Work assignments', 'Project and field activity tracking', 'Engineering data management'],
    outcome: 'The system brought work assignments and engineering records into a shared workflow.',
    links: [['Company website', 'https://tcstech.me/']]
  },
  stock: {
    requirement: 'Track products and inventory changes alongside the transactions behind them.',
    solution: 'Linked product management, purchases, sales and stock-in and stock-out workflows in an inventory application.',
    role: 'Contributed to inventory and transaction management functionality.',
    features: ['Product management', 'Purchases and sales', 'Stock movement', 'Transaction records'],
    outcome: 'The documented implementation connects inventory movements to purchases and sales.'
  },
  lms: {
    requirement: 'Organize learner information and academic records for education administrators.',
    solution: 'Added student and individual learner tools to the learning management workflow.',
    role: 'Worked on student administration and individual learner management functionality.',
    features: ['Student management', 'Individual learner management', 'Academic records', 'Administrative workflows'],
    outcome: 'The documented implementation supports learner records and academic administration.',
    links: [['Platform', 'https://aaple.online/']]
  },
  nahla: {
    requirement: 'Give customers a mobile way to place orders and keep track of balances and documents.',
    solution: 'Built Flutter interfaces connected to the ordering and account APIs for invoices, receipts, balances and notifications.',
    role: 'Worked on Flutter development, customer ordering screens and API integration.',
    features: ['Customer ordering', 'Invoices and account balances', 'Receipt history', 'Notifications'],
    outcome: 'The customer app was published on the App Store and Google Play.',
    links: [
      ['Website', 'https://nahlaalwadi.com/'],
      ['App Store', 'https://apps.apple.com/in/app/nahla-online-customers-app/id6740073374'],
      ['Google Play', 'https://play.google.com/store/apps/details?hl=en_US&id=com.nahlaonline.store']
    ]
  }
};

const filters = [...document.querySelectorAll('.project-filters button')];
const projectCards = [...document.querySelectorAll('.case[data-project]')];
const projectGroups = [...document.querySelectorAll('.project-group')];
const filterStatus = document.getElementById('projectFilterStatus');

for (const button of filters) {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;

    for (const filter of filters) {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    }

    let visibleCount = 0;
    for (const card of projectCards) {
      const visible = category === 'all' || card.dataset.category.split(' ').includes(category);
      card.hidden = !visible;
      if (visible) visibleCount++;
    }

    for (const group of projectGroups) {
      group.hidden = !group.querySelector('.case:not([hidden])');
    }

    filterStatus.textContent = `${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'} shown.`;
  });
}

const modal = document.getElementById('projectModal');
const closeModal = modal.querySelector('.modal-close');
const modalBody = modal.querySelector('.modal-inner');
const modalTitle = document.getElementById('projectModalTitle');
const modalDomain = document.getElementById('projectModalDomain');
const modalOverview = document.getElementById('projectModalOverview');
const modalRequirement = document.getElementById('projectModalRequirement');
const modalSolution = document.getElementById('projectModalSolution');
const modalRole = document.getElementById('projectModalRole');
const modalTech = document.getElementById('projectModalTech');
const modalStatus = document.getElementById('projectModalStatus');
const modalFeatures = document.getElementById('projectModalFeatures');
const modalOutcome = document.getElementById('projectModalOutcome');
const modalLinks = document.getElementById('projectModalLinks');
let modalOpener;

for (const card of projectCards) {
  const details = projectDetails[card.dataset.project];
  const button = card.querySelector('.case-open');
  const title = card.querySelector('h4').textContent;
  const tech = card.querySelector('.case-tech');
  const projectLink = card.querySelector('.case-link');

  button.setAttribute('aria-label', `View case study for ${title}`);
  button.addEventListener('click', () => {
    modalTitle.textContent = title;
    modalDomain.textContent = card.querySelector('.case-domain').textContent;
    modalOverview.textContent = card.querySelector('.case-overview').textContent;
    modalRequirement.textContent = details.requirement;
    modalSolution.textContent = details.solution;
    modalRole.textContent = details.role;
    modalTech.replaceChildren(tech ? tech.cloneNode(true) : 'Stack details pending confirmation.');
    modalStatus.textContent = card.querySelector('.case-status').textContent;
    modalOutcome.textContent = details.outcome;

    modalFeatures.replaceChildren(...details.features.map(feature => {
      const item = document.createElement('li');
      item.textContent = feature;
      return item;
    }));

    modalLinks.replaceChildren();
    if (projectLink) modalLinks.append(projectLink.cloneNode(true));
    for (const [label, url] of details.links ?? []) {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = label;
      modalLinks.append(link);
    }
    modalLinks.hidden = !modalLinks.childElementCount;

    modalOpener = button;
    modal.showModal();
    modalBody.scrollTop = 0;
    document.body.classList.add('modal-open');
  });
}

closeModal.addEventListener('click', () => modal.close());
modal.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  modalOpener?.focus();
});
modal.addEventListener('click', event => {
  if (event.target !== modal) return;

  const bounds = modal.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) {
    modal.close();
  }
});
