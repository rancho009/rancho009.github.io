// =========================================================
// Ranjeet N Naik — Portfolio Interactivity
// =========================================================

const MODAL_DATA = {
  hackathon: {
    kicker: 'NATIONAL HACKATHON // TOP 30 OF 250',
    title: 'National Hackathon Shortlisted Finalist',
    subtitle: 'Srinivas Institute of Technology, Valachil',
    desc: 'Competed in a high-stakes National Hackathon featuring 250 participating teams and earned a coveted shortlist spot among the top 30 teams.',
    points: [
      'Ranked within the top 12% of all competing teams across the nation.',
      'Designed, structured, and debugged working logic under tight hackathon deadlines.',
      'Demonstrated strong teamwork, technical pitching, and rapid iteration under pressure.'
    ],
    tags: ['Top 30 / 250 Teams', 'National Hackathon', 'Problem Solving', 'Rapid Prototyping'],
    link: null
  },
  drone: {
    kicker: 'AVIATION & UAV // 1 KAR AIR SQN NCC',
    title: 'Basic & Advanced Drone Training',
    subtitle: '1 Karnataka Air Squadron NCC',
    desc: 'Completed both Basic and Advanced Drone Training certifications under 1 KAR AIR SQN NCC, gaining hands-on exposure to UAV technology and disciplined flight operations.',
    points: [
      'Completed foundational UAV mechanics, safety checks, and flight control during Basic Training.',
      'Advanced to complex operational maneuvers and mission-focused drone handling.',
      'Combined technical curiosity with Air Wing NCC precision and discipline.'
    ],
    tags: ['Basic Drone Training', 'Advanced Drone Training', '1 KAR AIR SQN NCC', 'UAV Systems'],
    link: null
  },
  gsa: {
    kicker: 'CAMPUS TECH LEADERSHIP // MITE',
    title: 'Google Student Ambassador',
    subtitle: 'Mangalore Institute of Technology and Engineering (MITE)',
    desc: 'Serving as a Google Student Ambassador on campus—representing Google developer initiatives and inspiring fellow students to learn, collaborate, and build.',
    points: [
      'Advocating modern developer tools, app development, and AI/ML exploration among peers.',
      'Acting as a bridge between student builders and tech community programs at MITE.',
      'Fostering a practical, builder-first engineering culture across campus.'
    ],
    tags: ['Google Student Ambassador', 'Community Leadership', 'MITE Campus', 'Developer Advocacy'],
    link: null
  },
  ncc: {
    kicker: 'UNIFORMED LEADERSHIP // 18 KAR BN NCC',
    title: 'Sergeant — MITE NCC Sub-Unit',
    subtitle: '18 Karnataka Battalion NCC',
    desc: 'Holding the rank of Sergeant in the MITE NCC Sub-Unit under 18 KAR BN NCC—balancing engineering rigor with leadership, accountability, and team command.',
    points: [
      'Leads and mentors junior cadets in drill, coordination, and unit discipline.',
      'Develops resilience, punctuality, and clear decision-making under pressure.',
      'Applies the same structured discipline to software engineering and debugging.'
    ],
    tags: ['Sergeant', '18 KAR BN NCC', 'MITE NCC Sub-Unit', 'Leadership & Discipline'],
    link: null
  },
  mechfinder: {
    kicker: 'FEATURED WEB APP // ROADSIDE ASSISTANCE',
    title: 'MechFinder',
    subtitle: 'On-Demand Mechanic Finder for Stranded Travelers',
    desc: 'Built a practical web application designed to help drivers whose vehicles break down in unfamiliar places by connecting them with reliable nearby mechanics at reasonable charges.',
    points: [
      'Solves a high-stress real-world problem: getting stranded in an unknown location with a broken vehicle.',
      'Helps users quickly discover and reach trustworthy mechanics without overcharging.',
      'Focused on clear, intuitive navigation so anyone in an emergency can use it effortlessly.'
    ],
    tags: ['Web Application', 'Emergency Utility', 'Fair Pricing', 'Real-World Impact'],
    link: { label: 'View GitHub Profile', url: 'https://github.com/rancho009' }
  },
  bustracker: {
    kicker: 'FEATURED MOBILE APP // DART',
    title: 'Bus Tracking App',
    subtitle: 'Real-Time Transit Companion Built with Dart',
    desc: 'Developed a dedicated bus tracking mobile application using Dart to give commuters and students real-time visibility into bus locations and routes.',
    points: [
      'Built using Dart with clean state logic and responsive mobile UI patterns.',
      'Reduces daily waiting time and commute uncertainty with live bus tracking.',
      'Reflects a strong passion for mobile app development and reliable user experiences.'
    ],
    tags: ['Dart', 'Mobile App Development', 'Real-Time Tracking', 'Transit Tech'],
    link: { label: 'View GitHub Profile', url: 'https://github.com/rancho009' }
  },
  vehicleml: {
    kicker: 'FEATURED ML PROJECT // PREDICTIVE ANALYTICS',
    title: 'Vehicle Price & Best-Time-to-Buy ML Model',
    subtitle: 'Smart Vehicle Valuation & Timing Predictor',
    desc: 'Engineered a machine learning model that not only predicts fair vehicle prices but also determines the optimal time to buy a vehicle for maximum value.',
    points: [
      'Predicts vehicle pricing based on key features and historical market trends.',
      'Goes beyond basic valuation by forecasting the best buying window for customers.',
      'Demonstrates analytical modeling, data preprocessing, and algorithmic logic.'
    ],
    tags: ['Machine Learning', 'Price Prediction', 'Market Timing', 'Data Logic'],
    link: { label: 'View GitHub Profile', url: 'https://github.com/rancho009' }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initScrollProgressAndHeader();
  initMobileMenu();
  initRevealAnimations();
  initNavMotionBubble();
  initMobileDockBubble();
  initAchievementFilters();
  initModal();
  initCopyEmail();
  initCardTilt();
  initActiveNavTracking();
});

let syncNavBubbleToActive = () => {};
let syncMobileDockToSection = () => {};

function initNavMotionBubble() {
  const nav = document.getElementById('navLinks');
  const bubble = document.getElementById('navBubble');
  if (!nav || !bubble) return;

  const links = Array.from(nav.querySelectorAll('.nav-link'));
  if (!links.length) return;

  let currentTarget = links[0];
  let isHoveringNav = false;
  let glideTimer;

  const positionBubble = (target, { animateSheen = false } = {}) => {
    if (!target || nav.offsetParent === null) return;
    const navRect = nav.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    if (rect.width === 0) return;

    const left = rect.left - navRect.left;
    bubble.style.setProperty('--bx', `${left.toFixed(1)}px`);
    bubble.style.width = `${rect.width.toFixed(1)}px`;
    bubble.classList.add('is-visible');

    if (animateSheen && currentTarget !== target) {
      bubble.classList.remove('is-gliding');
      void bubble.offsetWidth;
      bubble.classList.add('is-gliding');
      clearTimeout(glideTimer);
      glideTimer = setTimeout(() => bubble.classList.remove('is-gliding'), 560);
    }

    currentTarget = target;
    links.forEach((l) => l.classList.toggle('is-bubbled', l === target));
  };

  syncNavBubbleToActive = () => {
    if (isHoveringNav) return;
    const active = nav.querySelector('.nav-link.is-active') || links[0];
    positionBubble(active);
  };

  links.forEach((link) => {
    link.addEventListener('pointerenter', () => {
      isHoveringNav = true;
      positionBubble(link, { animateSheen: true });
    });

    link.addEventListener('pointermove', (e) => {
      const rect = link.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      bubble.style.setProperty('--mx', `${(relX * 100).toFixed(1)}%`);
      bubble.style.setProperty('--my', `${(relY * 100).toFixed(1)}%`);
      bubble.style.setProperty('--mag-x', `${((relX - 0.5) * 6).toFixed(2)}px`);
      bubble.style.setProperty('--mag-y', `${((relY - 0.5) * 3.5).toFixed(2)}px`);
    });

    link.addEventListener('pointerdown', () => {
      bubble.classList.add('is-pressed');
    });

    link.addEventListener('pointerup', () => {
      bubble.classList.remove('is-pressed');
    });

    link.addEventListener('focus', () => {
      positionBubble(link, { animateSheen: true });
    });

    link.addEventListener('click', () => {
      links.forEach((l) => l.classList.toggle('is-active', l === link));
      positionBubble(link, { animateSheen: true });
    });
  });

  nav.addEventListener('pointerleave', () => {
    isHoveringNav = false;
    bubble.classList.remove('is-pressed');
    bubble.style.setProperty('--mag-x', '0px');
    bubble.style.setProperty('--mag-y', '0px');
    bubble.style.setProperty('--mx', '50%');
    bubble.style.setProperty('--my', '50%');
    syncNavBubbleToActive();
  });

  window.addEventListener('resize', () => positionBubble(currentTarget));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => syncNavBubbleToActive());
  }
  requestAnimationFrame(() => syncNavBubbleToActive());
}

function initMobileDockBubble() {
  const dock = document.getElementById('mobileDock');
  const bubble = document.getElementById('mobileDockBubble');
  if (!dock || !bubble) return;

  const links = Array.from(dock.querySelectorAll('.mobile-dock-link'));
  if (!links.length) return;

  let currentLink = links[0];

  const moveDockBubble = (target) => {
    if (!target || getComputedStyle(dock).display === 'none') return;
    if (target.offsetWidth === 0) return;

    bubble.style.setProperty('--mbx', `${target.offsetLeft.toFixed(1)}px`);
    bubble.style.width = `${target.offsetWidth.toFixed(1)}px`;
    bubble.classList.add('is-visible');
    currentLink = target;
    links.forEach((l) => l.classList.toggle('is-bubbled', l === target));
  };

  syncMobileDockToSection = (sectionId) => {
    const mapped = sectionId === 'journey' ? 'projects' : sectionId;
    const match = links.find((l) => l.dataset.section === mapped);
    if (match) {
      links.forEach((l) => l.classList.toggle('is-active', l === match));
      moveDockBubble(match);
    } else {
      const active = dock.querySelector('.mobile-dock-link.is-active') || links[0];
      moveDockBubble(active);
    }
  };

  links.forEach((link) => {
    link.addEventListener('pointerdown', () => {
      bubble.classList.add('is-pressed');
      moveDockBubble(link);
    });
    link.addEventListener('pointerup', () => bubble.classList.remove('is-pressed'));
    link.addEventListener('pointercancel', () => bubble.classList.remove('is-pressed'));
    link.addEventListener('click', () => {
      links.forEach((l) => l.classList.toggle('is-active', l === link));
      moveDockBubble(link);
    });
  });

  window.addEventListener('resize', () => moveDockBubble(currentLink));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveDockBubble(currentLink));
  }
  requestAnimationFrame(() => moveDockBubble(currentLink));
}

function initYear() {
  const el = document.getElementById('yearNow');
  if (el) el.textContent = new Date().getFullYear();
}

function initScrollProgressAndHeader() {
  const bar = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (bar) bar.style.width = `${pct}%`;
    if (header) header.classList.toggle('is-scrolled', scrollTop > 12);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mobileNav');
  if (!toggle || !nav) return;

  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.hidden = true;
  };

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.hidden = expanded;
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('[data-count]');

  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    counters.forEach((el) => renderFinalCount(el));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => counterObserver.observe(el));
}

function renderFinalCount(el) {
  const target = Number(el.dataset.count || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  el.textContent = `${prefix}${target}${suffix}`;
}

function animateCounter(el) {
  const target = Number(el.dataset.count || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const duration = 900;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);
    el.textContent = `${prefix}${current}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = `${prefix}${target}${suffix}`;
    }
  };

  requestAnimationFrame(step);
}

function initAchievementFilters() {
  const tabsWrap = document.getElementById('filterTabs');
  const bubble = document.getElementById('filterBubble');
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = document.querySelectorAll('#achievementsGrid .ach-card');
  if (!buttons.length || !cards.length) return;

  let isHoveringTabs = false;

  const moveFilterBubble = (target) => {
    if (!tabsWrap || !bubble || !target) return;
    if (target.offsetWidth === 0) return;

    const x = target.offsetLeft;
    const y = target.offsetTop;
    bubble.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    bubble.style.width = `${target.offsetWidth.toFixed(1)}px`;
    bubble.style.height = `${target.offsetHeight.toFixed(1)}px`;
    bubble.classList.add('is-visible');

    buttons.forEach((b) => b.classList.toggle('is-bubbled', b === target));
  };

  const syncFilterBubble = () => {
    const active = buttons.find((b) => b.classList.contains('is-active')) || buttons[0];
    moveFilterBubble(active);
  };

  buttons.forEach((btn) => {
    btn.addEventListener('pointerenter', () => {
      isHoveringTabs = true;
      moveFilterBubble(btn);
      if (window.innerWidth <= 640 && btn.scrollIntoView) {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    btn.addEventListener('pointermove', (e) => {
      if (!bubble) return;
      const rect = btn.getBoundingClientRect();
      bubble.style.setProperty('--mx', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
      bubble.style.setProperty('--my', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
    });

    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      moveFilterBubble(btn);
      if (window.innerWidth <= 640 && btn.scrollIntoView) {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }

      cards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  if (tabsWrap) {
    tabsWrap.addEventListener('pointerleave', () => {
      isHoveringTabs = false;
      if (bubble) {
        bubble.style.setProperty('--mx', '50%');
        bubble.style.setProperty('--my', '50%');
      }
      syncFilterBubble();
    });
  }

  window.addEventListener('resize', () => {
    if (!isHoveringTabs) syncFilterBubble();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncFilterBubble);
  }
  requestAnimationFrame(syncFilterBubble);
}

function initModal() {
  const modal = document.getElementById('detailModal');
  const closeBtn = document.getElementById('modalClose');
  const kicker = document.getElementById('modalKicker');
  const title = document.getElementById('modalTitle');
  const subtitle = document.getElementById('modalSubtitle');
  const desc = document.getElementById('modalDesc');
  const points = document.getElementById('modalPoints');
  const tags = document.getElementById('modalTags');
  const footer = document.getElementById('modalFooter');

  if (!modal) return;
  let lastTrigger = null;

  const openModal = (id, trigger) => {
    const data = MODAL_DATA[id];
    if (!data) return;

    lastTrigger = trigger;
    kicker.textContent = data.kicker;
    title.textContent = data.title;
    subtitle.textContent = data.subtitle;
    desc.textContent = data.desc;

    points.innerHTML = '';
    data.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      points.appendChild(li);
    });

    tags.innerHTML = '';
    data.tags.forEach((t) => {
      const span = document.createElement('span');
      span.textContent = t;
      tags.appendChild(span);
    });

    footer.innerHTML = '';
    if (data.link) {
      const a = document.createElement('a');
      a.href = data.link.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'btn btn-primary btn-sm';
      a.textContent = `${data.link.label} →`;
      footer.appendChild(a);
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll('[data-modal-id]').forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.modalId, card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.modalId, card);
      }
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  if (!btn || !toast) return;

  let timer;
  btn.addEventListener('click', async () => {
    const email = btn.dataset.email || 'renjeex@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = `Copied to clipboard: ${email}`;
    } catch {
      toast.textContent = `Email: ${email}`;
    }
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  });
}

function initCardTilt() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  if (prefersReduced || isTouch) return;

  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--px', `${px.toFixed(1)}%`);
      card.style.setProperty('--py', `${py.toFixed(1)}%`);
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

function initActiveNavTracking() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
          syncNavBubbleToActive();
          syncMobileDockToSection(id);
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}
