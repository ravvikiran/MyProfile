// ============================================
// Portfolio - Ravikiran Vajjhala
// Main JavaScript
// ============================================

(function () {
  'use strict';

  // -------------------------------------------
  // DATA
  // -------------------------------------------

  const projects = [
    {
      title: 'AI-Powered Content Localization Platform',
      date: 'Dec 2023 – Present',
      summary: 'Replaced $5K+ manual translation runs with an AI system that delivers results in under 1 hour at $2-3 per run.',
      context: 'Infor (a $3B+ enterprise SaaS company) needed to translate 3000+ process content entries into 7 languages. Manual translation took 2-3 weeks per language at $5K+ per run.',
      actions: [
        'Identified the gap in multilingual content delivery; proposed AI-powered solution to leadership and secured sponsorship',
        'Designed end-to-end serverless architecture (Lambda + S3 + API Gateway + CloudFront)',
        'Evaluated 3 architecture options (monolithic, containerized, serverless) — chose event-driven serverless for zero idle cost',
        'Designed self-invocation state machine pattern extending processing from 15 min to 150+ min without infrastructure changes',
        'Built 4-layer error recovery chain that handles 80%+ AI failures autonomously at zero extra cost',
        'Engineered prompt caching strategy achieving 90% token cost reduction',
        'Delivered stakeholder-facing UI with Angular 19 and enterprise design system'
      ],
      impact: [
        'Reduced localization time from 2-3 weeks to under 1 hour per language',
        'Cut costs from $5K+ (human translators) to $2-3 per run',
        'Serving 50+ enterprise accounts across EMEA and APAC',
        'Zero operational overhead — fully autonomous processing'
      ],
      tech: ['AWS Lambda', 'S3', 'API Gateway', 'CloudFront', 'Angular 19', 'Node.js', 'Claude AI', 'Serverless']
    },
    {
      title: 'SmartHelp — Cross-Product Contextual Guidance System',
      date: 'Feb 2022 – Present',
      summary: 'Contextual help system that reduced Tier-1 support tickets by 30% across 60,000+ enterprise customers.',
      context: 'Users of Infor\'s cloud ERP platform (60,000+ customers) relied heavily on support teams for product guidance, creating Tier-1 ticket volume.',
      actions: [
        'Conceived the idea and led end-to-end design — contextual help system that surfaces relevant documentation inside product workflows',
        'Designed cross-product architecture serving multiple CloudSuite applications',
        'Built platform that adapts content based on user context (which screen, which workflow, which product)'
      ],
      impact: [
        'Reduced Tier-1 support ticket volume by 30%',
        'Serving thousands of enterprise users across multiple Infor products',
        'Measurably improved user self-service capability'
      ],
      tech: ['Java', 'Angular', 'Spring Boot', 'REST APIs', 'Microservices']
    },
    {
      title: 'What\'s New — Release Communication Platform',
      date: 'Feb 2022 – Present',
      summary: 'Unified release communication across an entire enterprise SaaS ecosystem for thousands of users.',
      context: 'Enterprise users subscribed to multiple Infor cloud products had no unified way to track product updates and releases.',
      actions: [
        'Designed aggregation platform that consolidates release information across all subscribed cloud services',
        'Built personalized delivery — users see only updates relevant to their subscriptions',
        'Kept enterprise users informed and aligned on product evolution'
      ],
      impact: [
        'Unified release communication across entire cloud ecosystem',
        'Reduced user confusion during product updates',
        'Serving thousands of enterprise users'
      ],
      tech: ['Java', 'Angular', 'REST APIs', 'Microservices']
    },
    {
      title: 'Survey Platform — Product Feedback & Decision Intelligence',
      date: 'Jan 2020 – Apr 2022',
      summary: 'Feedback platform that directly informed 3 major feature prioritization decisions in FY22.',
      context: 'Product leadership needed structured user feedback to make data-driven roadmap decisions instead of relying on anecdotal input.',
      actions: [
        'Designed survey platform enabling product owners to collect structured feedback',
        'Built satisfaction trend visualization for leadership dashboards',
        'Connected user sentiment directly to product prioritization workflows'
      ],
      impact: [
        'Directly informed 3 major feature prioritization decisions in FY22',
        'Enabled data-driven roadmap planning across product teams'
      ],
      tech: ['Java', 'Angular', 'MongoDB', 'REST APIs']
    },
    {
      title: 'Data Migration Factory — Workflow Orchestration',
      date: 'Jan 2019 – Mar 2021',
      summary: 'Consolidated 4+ disconnected tools into a single orchestration platform for enterprise cloud migrations.',
      context: 'Migrating enterprise customers from legacy on-premise systems to Infor\'s cloud platform involved fragmented manual processes across multiple disconnected tools.',
      actions: [
        'Designed unified orchestration framework replacing 4+ disconnected tools',
        'Built end-to-end visibility from request intake through execution and monitoring',
        'Reduced coordination overhead across multiple teams'
      ],
      impact: [
        'Consolidated fragmented tooling into single platform',
        'Improved migration visibility and reduced manual coordination',
        'Standardized process for all customer migrations'
      ],
      tech: ['Java', 'Angular', 'Spring Boot', 'MongoDB', 'REST APIs']
    },
    {
      title: 'Manufacturing & Supply Chain Analytics',
      date: 'Nov 2016 – Dec 2017',
      summary: 'Unified analytics platform merging shop-floor and supply chain data for executive decision-making.',
      context: 'Management needed consolidated KPI views combining data from shop-floor manufacturing systems and supply chain platforms.',
      actions: [
        'Designed consolidated analytics platform merging data from two enterprise systems',
        'Built unified executive dashboards for management decision-making'
      ],
      impact: [
        'Enabled data-driven supply chain decisions through unified KPIs',
        'Reduced time to insight for manufacturing operations'
      ],
      tech: ['Java', 'Angular', 'SQL', 'REST APIs']
    }
  ];

  const skills = [
    {
      category: 'Systems & Architecture',
      items: ['System Design', 'Event-Driven Architecture', 'Serverless Patterns', 'Scalability & Cost Optimization', 'State Machine Design', 'Microservices']
    },
    {
      category: 'AI & Intelligent Systems',
      items: ['AI Pipeline Design', 'Prompt Engineering (Production-grade)', 'Multi-layer Error Recovery', 'Batch Orchestration', 'GenAI Integration (Claude, Bedrock)']
    },
    {
      category: 'Cloud Platforms (AWS)',
      items: ['Lambda', 'S3', 'API Gateway', 'CloudFront', 'Step Functions', 'DynamoDB', 'IAM & Security', 'Infrastructure as Code']
    },
    {
      category: 'Backend',
      items: ['Java', 'Spring Boot', 'Node.js', 'REST APIs', 'MongoDB', 'SQL', 'DynamoDB']
    },
    {
      category: 'Frontend',
      items: ['Angular 19', 'TypeScript', 'JavaScript', 'HTML5 / CSS3', 'Enterprise UI Systems']
    },
    {
      category: 'Leadership & Strategy',
      items: ['Technical Vision & Roadmap', 'Cross-functional Alignment', 'Stakeholder Influence (20+ partners)', 'Team Mentorship (15+ engineers)', 'Architecture Reviews', 'Agile / Scrum']
    }
  ];

  const processSteps = [
    { number: '01', title: 'Identify', desc: 'The business constraint — what\'s costing time, money, or opportunity?' },
    { number: '02', title: 'Evaluate', desc: 'Architectural options — at least 2-3 approaches, scored on cost, complexity, reliability' },
    { number: '03', title: 'Prove', desc: 'Build a proof-of-concept — demonstrate feasibility and win stakeholder buy-in' },
    { number: '04', title: 'Deliver', desc: 'End-to-end — architecture through production, including UI and monitoring' },
    { number: '05', title: 'Own', desc: 'The outcome — monitor adoption, iterate based on data, report impact' }
  ];

  const timeline = [
    {
      company: 'Infor (India) Pvt Ltd',
      role: 'Principal Engineer, Systems & Strategy',
      period: 'Nov 2016 – Present',
      location: 'Hyderabad',
      context: '$3B+ enterprise SaaS company, ERP & supply chain software, 60,000+ customers globally',
      points: [
        'Designed and delivered 6+ platforms serving thousands of enterprise users',
        'Drove AI-first content strategy, serverless architecture adoption, cross-product platform thinking',
        'Mentored 15+ engineers, aligned 20+ stakeholders'
      ]
    },
    {
      company: 'Genpact India Pvt Ltd',
      role: 'Consultant, Solutions Design',
      period: 'Dec 2012 – Oct 2016',
      location: 'Hyderabad',
      context: 'Global professional services firm providing BPO and IT services to Fortune 500 clients',
      points: [
        'Designed workflow automation platforms serving 10+ enterprise clients',
        'Led cross-team architectural alignment across 2 engineering groups',
        'Built invoice processing and case management systems with multi-step approval chains'
      ]
    },
    {
      company: 'LGS Global / Melstar Info Tech',
      role: 'Associate → Senior Associate',
      period: 'May 2010 – Nov 2012',
      location: 'Hyderabad',
      context: 'IT services delivering custom web solutions for healthcare, research, and enterprise clients',
      points: [
        'Delivered web application solutions for medical research centres',
        'Translated domain requirements into technical implementations'
      ]
    }
  ];

  // -------------------------------------------
  // RENDER FUNCTIONS
  // -------------------------------------------

  function renderProjects() {
    const container = document.getElementById('projects-list');
    if (!container) return;
    container.innerHTML = projects.map((p, i) => `
      <div class="glass-card rounded-xl overflow-hidden card-hover fade-in-up">
        <div class="p-8 cursor-pointer project-header" data-index="${i}">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
            <h3 class="text-xl font-bold">${p.title}</h3>
            <span class="text-sm text-slate-500 font-mono whitespace-nowrap">${p.date}</span>
          </div>
          <p class="text-slate-400 mb-4">${p.summary}</p>
          <div class="flex flex-wrap gap-2">
            ${p.tech.map(t => `<span class="text-xs px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">${t}</span>`).join('')}
          </div>
          <div class="mt-4 flex items-center gap-2 text-accent-dark text-sm font-medium">
            <span class="expand-text">Show details</span>
            <svg class="w-4 h-4 expand-arrow transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
          </div>
        </div>
        <div class="project-detail px-8 pb-8">
          <div class="pt-4 border-t border-slate-700 space-y-6">
            <div>
              <h4 class="text-sm font-semibold text-accent-dark uppercase tracking-wide mb-2">Context</h4>
              <p class="text-slate-400 text-sm">${p.context}</p>
            </div>
            <div>
              <h4 class="text-sm font-semibold text-accent-dark uppercase tracking-wide mb-2">What I Did</h4>
              <ul class="space-y-2">
                ${p.actions.map(a => `<li class="text-slate-400 text-sm flex gap-2"><span class="text-accent-dark mt-1">›</span><span>${a}</span></li>`).join('')}
              </ul>
            </div>
            <div>
              <h4 class="text-sm font-semibold text-accent-dark uppercase tracking-wide mb-2">Impact</h4>
              <ul class="space-y-2">
                ${p.impact.map(im => `<li class="text-slate-400 text-sm flex gap-2"><span class="text-green-400 mt-1">✓</span><span>${im}</span></li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderSkills() {
    const container = document.getElementById('skills-grid');
    if (!container) return;
    container.innerHTML = skills.map(s => `
      <div class="fade-in-up">
        <h3 class="text-lg font-semibold mb-4 text-accent-dark">${s.category}</h3>
        <div class="flex flex-wrap gap-2">
          ${s.items.map(item => `<span class="skill-pill">${item}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  function renderProcess() {
    const container = document.getElementById('process-steps');
    if (!container) return;
    container.innerHTML = processSteps.map((s, i) => `
      <div class="fade-in-up glass-card rounded-xl p-6 text-center relative">
        <div class="text-3xl font-bold text-accent-dark/30 mb-2">${s.number}</div>
        <h3 class="text-lg font-bold mb-2">${s.title}</h3>
        <p class="text-slate-400 text-sm">${s.desc}</p>
        ${i < processSteps.length - 1 ? '<div class="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-accent-dark/30"></div>' : ''}
      </div>
    `).join('');
  }

  function renderTimeline() {
    const container = document.getElementById('timeline');
    if (!container) return;
    const timelineHTML = timeline.map(t => `
      <div class="relative pl-8 pb-12 fade-in-up">
        <div class="timeline-dot"></div>
        <div class="glass-card rounded-xl p-6">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
            <h3 class="text-lg font-bold">${t.company}</h3>
            <span class="text-sm text-slate-500 font-mono">${t.period}</span>
          </div>
          <p class="text-accent-dark font-medium mb-1">${t.role}</p>
          <p class="text-sm text-slate-500 mb-3">${t.location} · ${t.context}</p>
          <ul class="space-y-2">
            ${t.points.map(p => `<li class="text-slate-400 text-sm flex gap-2"><span class="text-accent-dark">›</span><span>${p}</span></li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
    container.innerHTML = `<div class="timeline-line"></div>${timelineHTML}`;
  }

  // -------------------------------------------
  // INTERACTIONS
  // -------------------------------------------

  // Theme toggle
  function initTheme() {
    const html = document.documentElement;
    const saved = localStorage.getItem('theme');
    if (saved === 'light') {
      html.classList.remove('dark');
      html.classList.add('light');
    }
    updateThemeIcons();
  }

  function toggleTheme() {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      html.classList.add('light');
      localStorage.setItem('theme', 'light');
    } else {
      html.classList.remove('light');
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
    updateThemeIcons();
    updateBodyClasses();
  }

  function updateThemeIcons() {
    const html = document.documentElement;
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    if (html.classList.contains('light')) {
      sunIcon && sunIcon.classList.remove('hidden');
      moonIcon && moonIcon.classList.add('hidden');
    } else {
      sunIcon && sunIcon.classList.add('hidden');
      moonIcon && moonIcon.classList.remove('hidden');
    }
  }

  function updateBodyClasses() {
    const html = document.documentElement;
    const body = document.body;
    if (html.classList.contains('light')) {
      body.style.backgroundColor = '#ffffff';
      body.style.color = '#1e293b';
    } else {
      body.style.backgroundColor = '#0f172a';
      body.style.color = '#e2e8f0';
    }
  }

  // Navbar solid on scroll
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('nav-solid');
      } else {
        navbar.classList.remove('nav-solid');
      }
    });
  }

  // Mobile menu
  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const close = document.getElementById('mobile-menu-close');
    const links = document.querySelectorAll('.mobile-link');

    btn && btn.addEventListener('click', () => menu.classList.add('open'));
    close && close.addEventListener('click', () => menu.classList.remove('open'));
    links.forEach(link => {
      link.addEventListener('click', () => menu.classList.remove('open'));
    });
  }

  // Scroll animations
  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
  }

  // Counter animation
  function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          animateCounter(el, target);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  function animateCounter(el, target) {
    const duration = 2000;
    const start = performance.now();
    const suffix = target >= 1000 ? '+' : '+';

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
      const current = Math.floor(eased * target);

      if (target >= 1000) {
        el.textContent = current.toLocaleString() + '+';
      } else {
        el.textContent = current + (target === 90 ? '%' : '+');
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // Project expand/collapse
  function initProjectToggle() {
    document.addEventListener('click', (e) => {
      const header = e.target.closest('.project-header');
      if (!header) return;
      const card = header.closest('.glass-card');
      const detail = card.querySelector('.project-detail');
      const arrow = card.querySelector('.expand-arrow');
      const text = card.querySelector('.expand-text');

      if (detail.classList.contains('expanded')) {
        detail.classList.remove('expanded');
        arrow.style.transform = 'rotate(0deg)';
        text.textContent = 'Show details';
      } else {
        detail.classList.add('expanded');
        arrow.style.transform = 'rotate(180deg)';
        text.textContent = 'Hide details';
      }
    });
  }

  // -------------------------------------------
  // LIGHT MODE STYLES
  // -------------------------------------------
  function applyLightModeStyles() {
    const style = document.createElement('style');
    style.id = 'light-mode-overrides';
    style.textContent = `
      .light body, html.light body {
        background-color: #ffffff !important;
        color: #1e293b !important;
      }
      .light .text-slate-200, .light .dark\\:text-slate-200 { color: #1e293b !important; }
      .light .text-slate-300, .light .dark\\:text-slate-300 { color: #374151 !important; }
      .light .text-slate-400 { color: #6b7280 !important; }
      .light .text-slate-500 { color: #9ca3af !important; }
      .light .text-accent-dark, .light .dark\\:text-accent-dark { color: #0284c7 !important; }
      .light .bg-navy, .light .dark\\:bg-navy { background-color: #ffffff !important; }
      .light .bg-slate-900\\/50, .light .dark\\:bg-slate-900\\/50 { background-color: #f8fafc !important; }
      .light .bg-slate-800 { background-color: #f1f5f9 !important; }
      .light .border-slate-800, .light .dark\\:border-slate-800 { border-color: #e2e8f0 !important; }
      .light .border-slate-700 { border-color: #e2e8f0 !important; }
      .light .bg-accent-dark { background-color: #0284c7 !important; }
      .light .hover\\:bg-slate-800:hover, .light .dark\\:hover\\:bg-slate-800:hover { background-color: #f1f5f9 !important; }
      .light .bg-slate-900, .light .dark\\:bg-slate-900 { background-color: #ffffff !important; }
      .light #navbar.nav-solid { background: rgba(255,255,255,0.95) !important; }
      .light .text-accent-dark\\/30 { color: rgba(2, 132, 199, 0.3) !important; }
      .light .bg-accent-dark\\/10 { background-color: rgba(2, 132, 199, 0.1) !important; }
    `;
    document.head.appendChild(style);
  }

  // -------------------------------------------
  // INIT
  // -------------------------------------------

  function init() {
    initTheme();
    applyLightModeStyles();
    renderProjects();
    renderSkills();
    renderProcess();
    renderTimeline();
    initNavbar();
    initMobileMenu();
    initProjectToggle();

    // Delay scroll animations to allow render
    requestAnimationFrame(() => {
      initScrollAnimations();
      initCounters();
    });

    // Theme toggle buttons
    const toggle = document.getElementById('theme-toggle');
    const toggleMobile = document.getElementById('theme-toggle-mobile');
    toggle && toggle.addEventListener('click', toggleTheme);
    toggleMobile && toggleMobile.addEventListener('click', toggleTheme);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
