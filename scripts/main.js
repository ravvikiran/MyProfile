// ============================================
// Portfolio 2.0 - Ravikiran Vajjhala
// Modern Interactive JavaScript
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
      summary: 'GenAI-based translation pipeline on AWS serverless that turns a 2–3 week manual translation cycle into a run of under an hour.',
      context: 'Infor needed 3000+ process content entries translated into 7 languages. The manual process took 2–3 weeks per language and cost $5K+ per run.',
      actions: [
        'Proposed the AI-based approach to leadership and got sponsorship to build it',
        'Designed the serverless architecture (Lambda, S3, API Gateway, CloudFront)',
        'Compared monolithic, containerized, and serverless options; chose event-driven serverless because the workload is bursty and idle cost matters',
        'Used a self-invoking Lambda state machine so long jobs (150+ min) run past the 15-minute Lambda limit without extra infrastructure',
        'Built a 4-step retry and repair chain that recovers 80%+ of failed AI responses without manual work',
        'Applied prompt caching, which cut token costs by about 90%',
        'Built the review UI in Angular 19 on the company design system'
      ],
      impact: [
        'Translation turnaround went from 2–3 weeks to under 1 hour per language',
        'AI processing costs about $2–3 per run, compared with $5K+ for a manual run; overall localization cost is down about 60%',
        'Translated content is used by 50+ enterprise accounts across EMEA and APAC',
        'Routine batches run unattended, with low ongoing maintenance'
      ],
      tech: ['AWS Lambda', 'S3', 'API Gateway', 'CloudFront', 'Angular 19', 'Node.js', 'Claude AI', 'Serverless'],
      category: 'ai',
      categoryLabel: 'AI/ML',
      metrics: [
        { value: '~60%', label: 'Lower localization cost' },
        { value: '<1 hr', label: 'Down from 2–3 weeks' },
        { value: '7', label: 'Languages' }
      ]
    },
    {
      title: 'SmartHelp — Cross-Product Contextual Guidance System',
      date: 'Feb 2022 – Present',
      summary: 'In-app help that shows relevant documentation based on where the user is in the product. Tier-1 support tickets dropped about 30% after rollout.',
      context: 'Users of Infor\'s cloud ERP products often contacted support for routine product guidance, which drove up Tier-1 ticket volume.',
      actions: [
        'Proposed the idea and led the design of a help system that surfaces documentation inside product workflows',
        'Designed it to work across multiple CloudSuite applications rather than one product',
        'Matched content to the user\'s context: current screen, workflow, and product'
      ],
      impact: [
        'Tier-1 support tickets dropped about 30%',
        'Used by thousands of enterprise users across several Infor products'
      ],
      tech: ['Java', 'Angular', 'Spring Boot', 'REST APIs', 'Microservices'],
      category: 'platform',
      categoryLabel: 'Platform',
      metrics: [
        { value: '~30%', label: 'Fewer Tier-1 tickets' }
      ]
    },
    {
      title: 'What\'s New — Release Communication Platform',
      date: 'Feb 2022 – Present',
      summary: 'A single feed of release notes across the Infor cloud products a customer subscribes to.',
      context: 'Customers using several Infor cloud products had no single place to follow updates and releases.',
      actions: [
        'Designed a service that collects release information from each subscribed cloud product',
        'Filtered the feed by subscription so users only see updates that apply to them'
      ],
      impact: [
        'One place for release updates instead of checking each product separately',
        'Used by thousands of enterprise users'
      ],
      tech: ['Java', 'Angular', 'REST APIs', 'Microservices'],
      category: 'platform',
      categoryLabel: 'Platform',
      metrics: []
    },
    {
      title: 'Survey Platform — Product Feedback & Decision Intelligence',
      date: 'Jan 2020 – Apr 2022',
      summary: 'Survey tool for product owners. Its results fed into 3 feature prioritization decisions in FY22.',
      context: 'Product leadership wanted structured user feedback for roadmap decisions instead of relying on anecdotes.',
      actions: [
        'Designed a survey platform that product owners could use to collect structured feedback',
        'Built satisfaction trend charts for leadership dashboards',
        'Made survey results available to the teams doing feature prioritization'
      ],
      impact: [
        'Results were used in 3 feature prioritization decisions in FY22',
        'Gave product teams regular feedback data for roadmap planning'
      ],
      tech: ['Java', 'Angular', 'MongoDB', 'REST APIs'],
      category: 'analytics',
      categoryLabel: 'Analytics',
      metrics: [
        { value: '3', label: 'Roadmap decisions (FY22)' }
      ]
    },
    {
      title: 'Data Migration Factory — Workflow Orchestration',
      date: 'Jan 2019 – Mar 2021',
      summary: 'Workflow tool that replaced 4+ separate tools used to run customer migrations to Infor\'s cloud.',
      context: 'Moving customers from on-premise systems to Infor\'s cloud involved manual steps spread across several disconnected tools.',
      actions: [
        'Designed a single workflow covering request intake, execution, and monitoring',
        'Replaced 4+ separate tools with that workflow',
        'Gave the teams involved one shared view of each migration\'s status'
      ],
      impact: [
        'Migration teams worked from one tool instead of several',
        'Less manual coordination and a consistent process across customer migrations'
      ],
      tech: ['Java', 'Angular', 'Spring Boot', 'MongoDB', 'REST APIs'],
      category: 'platform',
      categoryLabel: 'Platform',
      metrics: [
        { value: '4+', label: 'Tools replaced' }
      ]
    },
    {
      title: 'Manufacturing & Supply Chain Analytics',
      date: 'Nov 2016 – Dec 2017',
      summary: 'Dashboards combining shop-floor and supply chain data into one set of KPIs for management.',
      context: 'Management needed KPI views that combined data from shop-floor manufacturing systems and supply chain systems.',
      actions: [
        'Designed an analytics layer that merged data from the two systems',
        'Built the management dashboards on top of it'
      ],
      impact: [
        'Management could review manufacturing and supply chain KPIs in one place'
      ],
      tech: ['Java', 'Angular', 'SQL', 'REST APIs'],
      category: 'analytics',
      categoryLabel: 'Analytics',
      metrics: []
    }
  ];

  const skills = [
    {
      category: 'Systems & Architecture',
      icon: '&#9670;',
      items: ['System Design', 'Event-Driven Architecture', 'Serverless Patterns', 'Scalability & Cost Optimization', 'State Machine Design', 'Microservices']
    },
    {
      category: 'AI & Intelligent Systems',
      icon: '&#9733;',
      items: ['LLM Integration (Claude, Amazon Bedrock)', 'Prompt Engineering', 'Prompt Caching', 'Output Validation & Retry', 'Batch Processing']
    },
    {
      category: 'Cloud Platforms (AWS)',
      icon: '&#9729;',
      items: ['Lambda', 'S3', 'API Gateway', 'CloudFront', 'Step Functions', 'DynamoDB', 'IAM & Security', 'Infrastructure as Code']
    },
    {
      category: 'Backend',
      icon: '&#9881;',
      items: ['Java', 'Spring Boot', 'Node.js', 'REST APIs', 'MongoDB', 'SQL', 'DynamoDB']
    },
    {
      category: 'Frontend',
      icon: '&#9638;',
      items: ['Angular 19', 'TypeScript', 'JavaScript', 'HTML5 / CSS3', 'Enterprise UI Systems']
    },
    {
      category: 'Leadership & Strategy',
      icon: '&#9812;',
      items: ['Technical Roadmaps', 'Cross-functional Collaboration', 'Stakeholder Management', 'Mentoring', 'Architecture Reviews', 'Agile / Scrum']
    },
    {
      category: 'Product & Business',
      icon: '&#9830;',
      items: ['Requirements Analysis', 'Product Feedback & Metrics', 'Cost-Benefit Analysis']
    }
  ];

  const processSteps = [
    { number: '01', title: 'Understand', desc: 'Find the real constraint: what is costing time, money, or effort today?' },
    { number: '02', title: 'Compare', desc: 'Sketch 2–3 approaches and weigh cost, complexity, and reliability' },
    { number: '03', title: 'Prototype', desc: 'Build a small proof of concept to check the idea before committing' },
    { number: '04', title: 'Deliver', desc: 'Take it through to production, including UI and monitoring' },
    { number: '05', title: 'Follow up', desc: 'Track adoption after launch and adjust based on what the data shows' }
  ];

  const timeline = [
    {
      company: 'Infor (India) Pvt Ltd',
      role: 'Principal Engineer, Systems & Strategy',
      period: 'Nov 2016 – Present',
      location: 'Hyderabad',
      context: 'Enterprise SaaS: ERP and supply chain software',
      points: [
        'Led design and delivery of six platforms, from manufacturing analytics to a GenAI localization pipeline',
        'Introduced serverless and AI-assisted approaches for multilingual content delivery',
        'Mentored 15+ engineers and worked with 20+ stakeholders across product and engineering teams'
      ]
    },
    {
      company: 'Genpact India Pvt Ltd',
      role: 'Consultant, Solutions Design',
      period: 'Dec 2012 – Oct 2016',
      location: 'Hyderabad',
      context: 'Global professional services firm (BPO and IT services)',
      points: [
        'Designed workflow automation solutions used by 10+ enterprise clients',
        'Coordinated architecture decisions between 2 engineering groups',
        'Built invoice processing and case management systems with multi-step approvals'
      ]
    },
    {
      company: 'LGS Global / Melstar Info Tech',
      role: 'Associate → Senior Associate',
      period: 'May 2010 – Nov 2012',
      location: 'Hyderabad',
      context: 'IT services: custom web applications for healthcare, research, and enterprise clients',
      points: [
        'Built web applications for medical research centres',
        'Worked with domain experts to turn their requirements into working software'
      ]
    }
  ];

  // Shared by the print resume and the plain-text fallback
  const RESUME_SUMMARY = 'Principal Engineer with 14+ years in enterprise SaaS (ERP, supply chain, process automation). ' +
    'Recent work includes a GenAI-based localization pipeline on AWS serverless and in-app help used across several Infor cloud products. ' +
    'Works across architecture, delivery, and mentoring.';

  const commandItems = [
    { label: 'About', action: '#about', icon: 'user', shortcut: '' },
    { label: 'Projects', action: '#projects', icon: 'folder', shortcut: '' },
    { label: 'Skills', action: '#skills', icon: 'code', shortcut: '' },
    { label: 'Experience', action: '#experience', icon: 'briefcase', shortcut: '' },
    { label: 'Contact', action: '#contact', icon: 'mail', shortcut: '' },
    { label: 'Toggle Dark Mode', action: 'theme', icon: 'moon', shortcut: '' },
    { label: 'Download Resume', action: 'resume', icon: 'download', shortcut: '' },
    { label: 'LinkedIn Profile', action: 'https://www.linkedin.com/in/ravi-kiran-vajjhala', icon: 'external', shortcut: '' },
    { label: 'Send Email', action: 'mailto:ravikiran.vajj@gmail.com', icon: 'mail', shortcut: '' }
  ];

  // -------------------------------------------
  // UTILITY FUNCTIONS
  // -------------------------------------------

  function throttle(fn, delay) {
    let lastCall = 0;
    return function (...args) {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        fn.apply(this, args);
      }
    };
  }

  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  var escapeHTMLMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, function (ch) { return escapeHTMLMap[ch]; });
  }

  // -------------------------------------------
  // PARTICLE SYSTEM
  // -------------------------------------------

  function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;
    let mouseX = 0;
    let mouseY = 0;

    function resize() {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    function createParticle() {
      return {
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
        hue: Math.random() * 40 + 190 // blue-purple range
      };
    }

    function initParticleArray() {
      const count = Math.min(Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 15000), 80);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(createParticle());
      }
    }

    function drawParticle(p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 80%, 65%, ${p.opacity})`;
      ctx.fill();
    }

    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      particles.forEach(p => {
        // Mouse influence
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          p.x -= dx * 0.005;
          p.y -= dy * 0.005;
        }

        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around
        if (p.x < 0) p.x = canvas.offsetWidth;
        if (p.x > canvas.offsetWidth) p.x = 0;
        if (p.y < 0) p.y = canvas.offsetHeight;
        if (p.y > canvas.offsetHeight) p.y = 0;

        drawParticle(p);
      });

      drawConnections();
      animId = requestAnimationFrame(animate);
    }

    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Track running state so we never stack multiple RAF loops
    var running = false;
    var heroVisible = true;

    function start() {
      if (running || document.hidden || !heroVisible) return;
      running = true;
      animId = requestAnimationFrame(animate);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(animId);
    }

    window.addEventListener('resize', debounce(() => {
      resize();
      initParticleArray();
    }, 250));

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });

    // Pause when the tab is hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });

    // Pause when the hero (the only place the canvas shows) is off-screen.
    // Saves CPU/battery while the visitor reads the rest of the page.
    if ('IntersectionObserver' in window) {
      var heroObserver = new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        if (heroVisible) {
          start();
        } else {
          stop();
        }
      }, { threshold: 0 });
      heroObserver.observe(canvas);
    }

    // Defer the first frame to idle time so it never competes with the
    // initial content paint. Falls back to a short timeout.
    function begin() {
      resize();
      initParticleArray();
      start();
    }
    if ('requestIdleCallback' in window) {
      requestIdleCallback(begin, { timeout: 500 });
    } else {
      setTimeout(begin, 200);
    }
  }

  // -------------------------------------------
  // READING PROGRESS BAR
  // -------------------------------------------

  function initReadingProgress() {
    const bar = document.getElementById('reading-progress');
    if (!bar) return;

    const updateProgress = throttle(() => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min((scrollTop / docHeight) * 100, 100);
      bar.style.width = progress + '%';
    }, 16);

    window.addEventListener('scroll', updateProgress, { passive: true });
  }

  // -------------------------------------------
  // COMMAND PALETTE
  // -------------------------------------------

  function initCommandPalette() {
    const palette = document.getElementById('command-palette');
    const input = document.getElementById('command-input');
    const results = document.getElementById('command-results');
    const cmdKBtn = document.getElementById('cmd-k-btn');
    if (!palette || !input || !results) return;

    let activeIndex = 0;

    function open() {
      palette.classList.add('open');
      palette.setAttribute('aria-hidden', 'false');
      input.value = '';
      input.focus();
      renderResults(commandItems);
      document.body.style.overflow = 'hidden';
    }

    function close() {
      palette.classList.remove('open');
      palette.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function executeCommand(item) {
      close();
      if (item.action === 'theme') {
        toggleTheme();
      } else if (item.action === 'resume') {
        generateResumePDF();
      } else if (item.action.startsWith('#')) {
        const el = document.querySelector(item.action);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (item.action.startsWith('http') || item.action.startsWith('mailto:')) {
        window.open(item.action, '_blank', 'noopener');
      }
    }

    function getIcon(name) {
      const icons = {
        user: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>',
        folder: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>',
        code: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>',
        briefcase: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
        book: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>',
        mail: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
        moon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>',
        download: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>',
        external: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>'
      };
      return icons[name] || icons.folder;
    }

    function renderResults(items) {
      activeIndex = 0;
      results.innerHTML = items.map((item, i) =>
        `<div class="command-result-item ${i === 0 ? 'active' : ''}" data-index="${i}" role="option">
          <span class="command-icon">${getIcon(item.icon)}</span>
          <span>${escapeHTML(item.label)}</span>
          ${item.shortcut ? `<span class="command-shortcut">${escapeHTML(item.shortcut)}</span>` : ''}
        </div>`
      ).join('');
    }

    function filterResults(query) {
      const filtered = commandItems.filter(item =>
        item.label.toLowerCase().includes(query.toLowerCase())
      );
      renderResults(filtered);
      return filtered;
    }

    let currentFiltered = commandItems;

    input.addEventListener('input', () => {
      currentFiltered = filterResults(input.value);
    });

    input.addEventListener('keydown', (e) => {
      const items = results.querySelectorAll('.command-result-item');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items[activeIndex]?.classList.remove('active');
        activeIndex = (activeIndex + 1) % items.length;
        items[activeIndex]?.classList.add('active');
        items[activeIndex]?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        items[activeIndex]?.classList.remove('active');
        activeIndex = (activeIndex - 1 + items.length) % items.length;
        items[activeIndex]?.classList.add('active');
        items[activeIndex]?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (currentFiltered[activeIndex]) {
          executeCommand(currentFiltered[activeIndex]);
        }
      }
    });

    results.addEventListener('click', (e) => {
      const item = e.target.closest('.command-result-item');
      if (item) {
        const idx = parseInt(item.dataset.index, 10);
        if (currentFiltered[idx]) {
          executeCommand(currentFiltered[idx]);
        }
      }
    });

    // Keyboard shortcut
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (palette.classList.contains('open')) {
          close();
        } else {
          open();
        }
      }
      if (e.key === 'Escape' && palette.classList.contains('open')) {
        close();
      }
    });

    // Backdrop click
    palette.querySelector('.command-palette-backdrop')?.addEventListener('click', close);

    // Button trigger
    if (cmdKBtn) cmdKBtn.addEventListener('click', open);
  }

  // -------------------------------------------
  // RENDER FUNCTIONS
  // -------------------------------------------

  // Honest fallback: if a data collection is empty (e.g. content not yet
  // added), show a subtle placeholder rather than a blank section.
  function renderFallbackIfEmpty(container, list, label) {
    if (list && list.length) return false;
    if (!container) return true;
    container.innerHTML =
      '<p class="data-fallback">' + escapeHTML(label) + ' will appear here soon.</p>';
    return true;
  }

  function renderProjects() {
    const container = document.getElementById('projects-list');
    if (!container) return;
    if (renderFallbackIfEmpty(container, projects, 'Projects')) return;
    container.innerHTML = projects.map(function (p, i) {
      return '<div class="glass-card rounded-2xl overflow-hidden card-hover reveal-up" data-category="' + escapeHTML(p.category) + '">' +
        '<div class="p-8 cursor-pointer project-header" role="button" tabindex="0" aria-expanded="false" data-index="' + i + '">' +
          '<div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-3">' +
            '<div>' +
              (p.categoryLabel ? '<span class="project-badge">' + escapeHTML(p.categoryLabel) + '</span>' : '') +
              '<h3 class="text-xl font-bold mt-2">' + escapeHTML(p.title) + '</h3>' +
            '</div>' +
            '<span class="text-sm text-slate-500 font-mono whitespace-nowrap">' + escapeHTML(p.date) + '</span>' +
          '</div>' +
          '<p class="text-slate-400 mb-5">' + escapeHTML(p.summary) + '</p>' +
          (p.metrics && p.metrics.length ?
            '<div class="project-metrics" aria-label="Key outcomes">' +
              p.metrics.map(function (m) {
                return '<div class="project-metric">' +
                  '<span class="project-metric-value">' + escapeHTML(m.value) + '</span>' +
                  '<span class="project-metric-label">' + escapeHTML(m.label) + '</span>' +
                '</div>';
              }).join('') +
            '</div>' : '') +
          '<div class="flex flex-wrap gap-2 mt-5">' +
            p.tech.map(function (t) {
              return '<span class="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10 font-medium">' + escapeHTML(t) + '</span>';
            }).join('') +
          '</div>' +
          '<div class="mt-4 flex items-center gap-2 text-accent-dark text-sm font-medium">' +
            '<span class="expand-text">Show details</span>' +
            '<svg class="w-4 h-4 expand-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>' +
          '</div>' +
        '</div>' +
        '<div class="project-detail px-8 pb-8" aria-hidden="true">' +
          '<div class="pt-4 border-t border-white/5 space-y-6">' +
            '<div>' +
              '<h4 class="text-sm font-semibold text-accent-dark uppercase tracking-wide mb-2 font-mono">Context</h4>' +
              '<p class="text-slate-400 text-sm leading-relaxed">' + escapeHTML(p.context) + '</p>' +
            '</div>' +
            '<div>' +
              '<h4 class="text-sm font-semibold text-accent-dark uppercase tracking-wide mb-2 font-mono">What I Did</h4>' +
              '<ul class="space-y-2">' +
                p.actions.map(function (a) {
                  return '<li class="text-slate-400 text-sm flex gap-2"><span class="text-accent-dark mt-0.5 flex-shrink-0">&#9656;</span><span>' + escapeHTML(a) + '</span></li>';
                }).join('') +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4 class="text-sm font-semibold text-green-400 uppercase tracking-wide mb-2 font-mono">Impact</h4>' +
              '<ul class="space-y-2">' +
                p.impact.map(function (im) {
                  return '<li class="text-slate-400 text-sm flex gap-2"><span class="text-green-400 mt-0.5 flex-shrink-0">&#10003;</span><span>' + escapeHTML(im) + '</span></li>';
                }).join('') +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function renderSkills() {
    const container = document.getElementById('skills-grid');
    if (!container) return;
    if (renderFallbackIfEmpty(container, skills, 'Skills')) return;
    container.innerHTML = skills.map(function (s) {
      return '<div class="reveal-up glass-card rounded-2xl p-6 card-hover">' +
        '<h3 class="text-lg font-semibold mb-4 flex items-center gap-2">' +
          '<span class="text-accent-dark">' + s.icon + '</span>' +
          '<span>' + escapeHTML(s.category) + '</span>' +
        '</h3>' +
        '<div class="flex flex-wrap gap-2">' +
          s.items.map(function (item) {
            return '<span class="skill-pill">' + escapeHTML(item) + '</span>';
          }).join('') +
        '</div>' +
      '</div>';
    }).join('');
  }

  function renderProcess() {
    const container = document.getElementById('process-steps');
    if (!container) return;
    container.innerHTML = processSteps.map(function (s, i) {
      return '<div class="reveal-up glass-card rounded-2xl p-6 text-center relative">' +
        '<div class="text-3xl font-black text-accent-dark/20 mb-2 font-display">' + escapeHTML(s.number) + '</div>' +
        '<h3 class="text-lg font-bold mb-2">' + escapeHTML(s.title) + '</h3>' +
        '<p class="text-slate-400 text-sm leading-relaxed">' + escapeHTML(s.desc) + '</p>' +
        (i < processSteps.length - 1 ? '<div class="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-accent-dark/30"></div>' : '') +
      '</div>';
    }).join('');
  }

  function renderTimeline() {
    const container = document.getElementById('timeline');
    if (!container) return;
    if (renderFallbackIfEmpty(container, timeline, 'Experience')) return;
    var timelineHTML = timeline.map(function (t) {
      return '<div class="relative pl-8 pb-12 reveal-up">' +
        '<div class="timeline-dot"></div>' +
        '<div class="glass-card rounded-2xl p-6">' +
          '<div class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">' +
            '<h3 class="text-lg font-bold">' + escapeHTML(t.company) + '</h3>' +
            '<span class="text-sm text-slate-500 font-mono">' + escapeHTML(t.period) + '</span>' +
          '</div>' +
          '<p class="text-accent-dark font-medium mb-1">' + escapeHTML(t.role) + '</p>' +
          '<p class="text-sm text-slate-500 mb-4">' + escapeHTML(t.location) + ' &middot; ' + escapeHTML(t.context) + '</p>' +
          '<ul class="space-y-2">' +
            t.points.map(function (p) {
              return '<li class="text-slate-400 text-sm flex gap-2"><span class="text-accent-dark flex-shrink-0">&#9656;</span><span>' + escapeHTML(p) + '</span></li>';
            }).join('') +
          '</ul>' +
        '</div>' +
      '</div>';
    }).join('');
    container.innerHTML = '<div class="timeline-line"></div>' + timelineHTML;
  }

  // -------------------------------------------
  // PROJECT FILTER
  // -------------------------------------------

  function initProjectFilter() {
    const tabs = document.querySelectorAll('.filter-tab');
    const projectCards = () => document.querySelectorAll('#projects-list > div');
    const countEl = document.getElementById('projects-count');
    const emptyEl = document.getElementById('projects-empty');
    const emptyReset = document.getElementById('projects-empty-reset');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function applyFilter(tab) {
      const filter = tab.dataset.filter;

      // Update active tab — synchronous, instant visual feedback
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Filter projects
      var shown = 0;
      projectCards().forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          shown++;
          card.style.display = '';
          if (reduceMotion) {
            card.style.opacity = '';
            card.style.transform = '';
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          }
        } else {
          card.style.display = 'none';
        }
      });

      // Toggle the guiding empty state
      if (emptyEl) {
        if (shown === 0) {
          emptyEl.hidden = false;
          emptyEl.classList.remove('hidden');
        } else {
          emptyEl.hidden = true;
          emptyEl.classList.add('hidden');
        }
      }

      // Announce the result to assistive tech
      if (countEl) {
        var label = tab.textContent.trim();
        countEl.textContent = shown === 0
          ? 'No projects found in ' + label
          : shown + (shown === 1 ? ' project' : ' projects') +
            ' shown' + (filter === 'all' ? '' : ' in ' + label);
      }
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', () => applyFilter(tab));
    });

    // Empty-state reset returns to "All"
    if (emptyReset) {
      emptyReset.addEventListener('click', () => {
        var allTab = document.querySelector('.filter-tab[data-filter="all"]');
        if (allTab) applyFilter(allTab);
      });
    }
  }

  // -------------------------------------------
  // INTERACTIONS
  // -------------------------------------------

  // Theme toggle
  function initTheme() {
    var html = document.documentElement;
    var saved = localStorage.getItem('theme');

    if (!saved) {
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      saved = prefersDark ? 'dark' : 'light';
    }

    if (saved === 'light') {
      html.classList.remove('dark');
      html.classList.add('light');
    } else {
      html.classList.remove('light');
      html.classList.add('dark');
    }

    updateThemeIcons();
  }

  function toggleTheme() {
    var html = document.documentElement;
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
  }

  function updateThemeIcons() {
    var html = document.documentElement;
    var isLight = html.classList.contains('light');
    var sunIcon = document.getElementById('sun-icon');
    var moonIcon = document.getElementById('moon-icon');
    if (isLight) {
      if (sunIcon) sunIcon.classList.remove('hidden');
      if (moonIcon) moonIcon.classList.add('hidden');
    } else {
      if (sunIcon) sunIcon.classList.add('hidden');
      if (moonIcon) moonIcon.classList.remove('hidden');
    }

    // Announce current state + what the control will do to assistive tech.
    var label = isLight ? 'Switch to dark mode' : 'Switch to light mode';
    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    }
  }

  // Navbar
  function initNavbar() {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;

    var handleScroll = throttle(function () {
      if (window.scrollY > 50) {
        navbar.classList.add('nav-solid');
      } else {
        navbar.classList.remove('nav-solid');
      }
    }, 16);

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Active section highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const highlightNav = throttle(() => {
      const scrollPos = window.scrollY + 200;
      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + id) {
              link.classList.add('active');
            }
          });
        }
      });
    }, 100);

    window.addEventListener('scroll', highlightNav, { passive: true });
  }

  // Scroll reveal animations
  function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal-up, .reveal-left, .reveal-scale').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-scale').forEach(function (el) {
      observer.observe(el);
    });
  }

  // Counter animation
  function initCounters() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.counter').forEach(function (el) {
        var target = parseInt(el.dataset.target, 10);
        var suffix = counterSuffix(el);
        el.textContent = formatCounterValue(target, suffix);
      });
      return;
    }

    var counters = document.querySelectorAll('.counter');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.dataset.target, 10);
          var suffix = counterSuffix(el);
          animateCounter(el, target, suffix);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (c) { observer.observe(c); });
  }

  // Default suffix is "+"; data-suffix="" explicitly means no suffix.
  function counterSuffix(el) {
    return el.dataset.suffix !== undefined ? el.dataset.suffix : '+';
  }

  function formatCounterValue(target, suffix) {
    return (target >= 1000 ? target.toLocaleString() : String(target)) + suffix;
  }

  function animateCounter(el, target, suffix) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = formatCounterValue(target, suffix);
      return;
    }

    var duration = 2000;
    var start = performance.now();

    function update(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(eased * target);

      el.textContent = formatCounterValue(current, suffix);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = formatCounterValue(target, suffix);
      }
    }

    requestAnimationFrame(update);
  }

  // Project expand/collapse
  function initProjectToggle() {
    function toggleProject(header) {
      var card = header.closest('.glass-card');
      if (!card) return;
      var detail = card.querySelector('.project-detail');
      var arrow = card.querySelector('.expand-arrow');
      var text = card.querySelector('.expand-text');

      if (detail.classList.contains('expanded')) {
        detail.classList.remove('expanded');
        detail.setAttribute('aria-hidden', 'true');
        header.setAttribute('aria-expanded', 'false');
        if (arrow) arrow.style.transform = 'rotate(0deg)';
        if (text) text.textContent = 'Show details';
      } else {
        detail.classList.add('expanded');
        detail.setAttribute('aria-hidden', 'false');
        header.setAttribute('aria-expanded', 'true');
        if (arrow) arrow.style.transform = 'rotate(180deg)';
        if (text) text.textContent = 'Hide details';
      }
    }

    document.addEventListener('click', function (e) {
      var header = e.target.closest('.project-header');
      if (header) toggleProject(header);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        var header = e.target.closest('.project-header');
        if (header) {
          e.preventDefault();
          toggleProject(header);
        }
      }
    });
  }

  // Contact form
  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var fields = [
      { id: 'contact-name', errorId: 'name-error', validate: function (v) { return v.trim().length >= 2 ? '' : 'Name must be at least 2 characters.'; } },
      { id: 'contact-email', errorId: 'email-error', validate: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'; } },
      { id: 'contact-message', errorId: 'message-error', validate: function (v) { return v.trim().length >= 10 ? '' : 'Message must be at least 10 characters.'; } }
    ];

    function showFieldError(field) {
      var input = document.getElementById(field.id);
      var error = document.getElementById(field.errorId);
      if (!input || !error) return true;
      var msg = field.validate(input.value);
      if (msg) {
        error.textContent = msg;
        error.classList.remove('hidden');
        input.classList.add('error');
        input.setAttribute('aria-invalid', 'true');
        return false;
      } else {
        error.textContent = '';
        error.classList.add('hidden');
        input.classList.remove('error');
        input.removeAttribute('aria-invalid');
        return true;
      }
    }

    fields.forEach(function (field) {
      var input = document.getElementById(field.id);
      if (input) {
        input.addEventListener('blur', function () { showFieldError(field); });
        input.addEventListener('input', function () {
          if (input.getAttribute('aria-invalid')) {
            showFieldError(field);
          }
        });
      }
    });

    function validateAll() {
      var allValid = true;
      fields.forEach(function (field) {
        if (!showFieldError(field)) allValid = false;
      });
      return allValid;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!validateAll()) {
        for (var i = 0; i < fields.length; i++) {
          var input = document.getElementById(fields[i].id);
          if (input && input.getAttribute('aria-invalid')) {
            input.focus();
            break;
          }
        }
        return;
      }

      var submitText = document.getElementById('submit-text');
      var submitSpinner = document.getElementById('submit-spinner');
      var submitBtn = form.querySelector('button[type="submit"]');

      // Loading state
      if (submitText) submitText.textContent = 'Sending...';
      if (submitSpinner) submitSpinner.classList.remove('hidden');
      if (submitBtn) submitBtn.disabled = true;

      if (form.action.includes('placeholder')) {
        setTimeout(() => {
          if (submitText) submitText.textContent = 'Send Message';
          if (submitSpinner) submitSpinner.classList.add('hidden');
          if (submitBtn) submitBtn.disabled = false;
          showFormMessage(form, 'Please configure the form endpoint. See README for instructions.', 'warning');
        }, 1000);
        return;
      }

      var formData = new FormData(form);

      fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      }).then(function (response) {
        if (response.ok) {
          form.reset();
          showFormMessage(form, 'Message sent successfully! I\'ll get back to you soon.', 'success');
        } else {
          showFormMessage(form, 'That didn\'t go through. Give it another try in a moment.', 'error');
        }
      }).catch(function () {
        showFormMessage(form, 'Looks like the connection dropped. Check your network and try again.', 'error');
      }).finally(function () {
        if (submitText) submitText.textContent = 'Send Message';
        if (submitSpinner) submitSpinner.classList.add('hidden');
        if (submitBtn) submitBtn.disabled = false;
      });
    });
  }

  function showFormMessage(form, message, type) {
    var existing = form.querySelector('.form-message');
    if (existing) existing.remove();

    var variant = type === 'success' ? 'success' : (type === 'error' ? 'error' : 'warning');
    var msgEl = document.createElement('div');
    msgEl.className = 'form-message form-message--' + variant;
    msgEl.setAttribute('role', 'alert');

    var textEl = document.createElement('span');
    textEl.textContent = message;
    msgEl.appendChild(textEl);

    // Errors stay recoverable: offer a direct email path that always works,
    // even if the form endpoint is down.
    if (variant === 'error') {
      var link = document.createElement('a');
      link.href = 'mailto:ravikiran.vajj@gmail.com';
      link.className = 'form-message-action';
      link.textContent = 'Email me directly instead';
      msgEl.appendChild(link);
    }

    form.querySelector('.space-y-5').appendChild(msgEl);

    // Only auto-dismiss the success message. Errors/warnings are actionable,
    // so they stay until the user does something.
    if (variant === 'success') {
      setTimeout(function () {
        if (msgEl.parentNode) {
          msgEl.style.opacity = '0';
          msgEl.style.transform = 'translateY(-4px)';
          msgEl.style.transition = 'opacity 0.3s, transform 0.3s';
          setTimeout(() => msgEl.remove(), 300);
        }
      }, 6000);
    }
  }

  // Back to top
  function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (btn) {
      btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // Copyright year
  function updateCopyrightYear() {
    var yearEl = document.getElementById('copyright-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // Resume — opens a print-ready, well-designed layout and invokes the
  // browser's native "Save as PDF". No third-party PDF dependency required.
  function generateResumePDF() {
    var win = window.open('', '_blank');
    if (!win) {
      // Popup blocked — fall back to a plain-text download so the action
      // still does something useful.
      downloadResumeText();
      return;
    }

    var accent = '#0284c7';
    var ink = '#0f172a';
    var muted = '#475569';

    var html =
'<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">' +
'<title>Ravikiran Vajjhala — Resume</title>' +
'<link rel="preconnect" href="https://fonts.googleapis.com">' +
'<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
'<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">' +
'<style>' +
'@page { size: A4; margin: 14mm 16mm; }' +
'* { box-sizing: border-box; margin: 0; padding: 0; }' +
'body { font-family: "Inter", system-ui, sans-serif; color: ' + ink + '; line-height: 1.5; font-size: 10.5px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }' +
'.wrap { max-width: 780px; margin: 0 auto; }' +
'header { border-bottom: 3px solid ' + accent + '; padding-bottom: 12px; margin-bottom: 16px; }' +
'h1 { font-size: 26px; font-weight: 900; letter-spacing: -0.02em; }' +
'.role { font-size: 13px; font-weight: 600; color: ' + accent + '; margin-top: 2px; }' +
'.contact { margin-top: 8px; font-size: 10px; color: ' + muted + '; display: flex; flex-wrap: wrap; gap: 4px 14px; font-family: "JetBrains Mono", monospace; }' +
'.contact a { color: ' + muted + '; text-decoration: none; }' +
'section { margin-bottom: 14px; }' +
'h2 { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: ' + accent + '; border-bottom: 1px solid #e2e8f0; padding-bottom: 3px; margin-bottom: 8px; }' +
'p.summary { font-size: 10.5px; color: #1e293b; }' +
'.job { margin-bottom: 10px; }' +
'.job-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }' +
'.job-title { font-weight: 700; font-size: 11.5px; }' +
'.job-meta { font-size: 9.5px; color: ' + muted + '; font-family: "JetBrains Mono", monospace; white-space: nowrap; }' +
'.job-sub { font-size: 10px; color: ' + accent + '; font-weight: 600; margin: 1px 0 3px; }' +
'.job-ctx { font-size: 9.5px; color: ' + muted + '; font-style: italic; margin-bottom: 4px; }' +
'ul { list-style: none; }' +
'li { position: relative; padding-left: 12px; margin-bottom: 2px; font-size: 10px; }' +
'li::before { content: "▸"; position: absolute; left: 0; color: ' + accent + '; }' +
'.skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 20px; }' +
'.skill-row { font-size: 10px; }' +
'.skill-cat { font-weight: 700; }' +
'.metrics { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }' +
'.metric { border: 1px solid #e2e8f0; border-radius: 6px; padding: 5px 10px; }' +
'.metric b { display: block; font-size: 14px; color: ' + accent + '; }' +
'.metric span { font-size: 8.5px; color: ' + muted + '; text-transform: uppercase; letter-spacing: 0.04em; }' +
'@media print { .noprint { display: none !important; } body { font-size: 10px; } }' +
'.noprint { position: fixed; top: 12px; right: 12px; display: flex; gap: 8px; }' +
'.noprint button { font-family: "Inter", sans-serif; font-weight: 600; font-size: 12px; padding: 8px 16px; border-radius: 8px; border: none; cursor: pointer; }' +
'.btn-print { background: ' + accent + '; color: #fff; }' +
'.btn-close { background: #e2e8f0; color: ' + ink + '; }' +
'</style></head><body><div class="wrap">' +

'<div class="noprint">' +
'<button class="btn-print" onclick="window.print()">Save as PDF</button>' +
'<button class="btn-close" onclick="window.close()">Close</button>' +
'</div>' +

'<header>' +
'<h1>Ravikiran Vajjhala</h1>' +
'<div class="role">Solutions Architect &amp; Engineering Leader</div>' +
'<div class="contact">' +
'<a href="mailto:ravikiran.vajj@gmail.com">ravikiran.vajj@gmail.com</a>' +
'<span>+91 9885544550</span>' +
'<a href="https://www.linkedin.com/in/ravi-kiran-vajjhala">linkedin.com/in/ravi-kiran-vajjhala</a>' +
'<span>Hyderabad, India</span>' +
'</div></header>' +

'<section><h2>Summary</h2><p class="summary">' + escapeHTML(RESUME_SUMMARY) + '</p>' +
'<div class="metrics">' +
'<div class="metric"><b>~60%</b><span>Lower localization cost</span></div>' +
'<div class="metric"><b>~30%</b><span>Fewer Tier-1 tickets</span></div>' +
'<div class="metric"><b>7</b><span>Languages localized</span></div>' +
'<div class="metric"><b>15+</b><span>Engineers mentored</span></div>' +
'</div></section>' +

'<section><h2>Experience</h2>' +
timeline.map(function (t) {
  return '<div class="job">' +
    '<div class="job-head"><span class="job-title">' + escapeHTML(t.company) + '</span>' +
    '<span class="job-meta">' + escapeHTML(t.period) + ' · ' + escapeHTML(t.location) + '</span></div>' +
    '<div class="job-sub">' + escapeHTML(t.role) + '</div>' +
    '<div class="job-ctx">' + escapeHTML(t.context) + '</div>' +
    '<ul>' + t.points.map(function (p) { return '<li>' + escapeHTML(p) + '</li>'; }).join('') + '</ul>' +
  '</div>';
}).join('') +
'</section>' +

'<section><h2>Selected Projects</h2>' +
projects.slice(0, 4).map(function (p) {
  return '<div class="job">' +
    '<div class="job-head"><span class="job-title">' + escapeHTML(p.title) + '</span>' +
    '<span class="job-meta">' + escapeHTML(p.date) + '</span></div>' +
    '<ul><li>' + escapeHTML(p.summary) + '</li></ul>' +
  '</div>';
}).join('') +
'</section>' +

'<section><h2>Technical Skills</h2><div class="skills-grid">' +
skills.map(function (s) {
  return '<div class="skill-row"><span class="skill-cat">' + escapeHTML(s.category) + ':</span> ' +
    escapeHTML(s.items.join(', ')) + '</div>';
}).join('') +
'</div></section>' +

'<section><h2>Education</h2>' +
'<div class="job"><div class="job-head"><span class="job-title">B.Tech, Information Technology</span>' +
'<span class="job-meta">2004 – 2008</span></div>' +
'<div class="job-sub">Tirumala Engineering College, JNTU — Hyderabad</div></div>' +
'</section>' +

'</div></body></html>';

    win.document.open();
    win.document.write(html);
    win.document.close();
  }

  // Plain-text fallback used only if the print window is blocked.
  function downloadResumeText() {
    var lines = [
      'RAVIKIRAN VAJJHALA',
      'Solutions Architect & Engineering Leader',
      '',
      'Email: ravikiran.vajj@gmail.com | Phone: +91 9885544550',
      'LinkedIn: linkedin.com/in/ravi-kiran-vajjhala',
      '',
      'SUMMARY',
      RESUME_SUMMARY,
      ''
    ];
    timeline.forEach(function (t) {
      lines.push(t.company + ' | ' + t.role);
      lines.push(t.period + ' | ' + t.location);
      t.points.forEach(function (p) { lines.push('- ' + p); });
      lines.push('');
    });
    var blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'Ravikiran_Vajjhala_Resume.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  function initResumeButton() {
    const btn = document.getElementById('download-resume-btn');
    if (btn) {
      btn.addEventListener('click', generateResumePDF);
    }
  }

  // -------------------------------------------
  // SMOOTH SCROLL for anchor links
  // -------------------------------------------
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // -------------------------------------------
  // SERVICE WORKER REGISTRATION
  // -------------------------------------------
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
          // SW registration failed silently - not critical
        });
      });
    }
  }

  // -------------------------------------------
  // PERFORMANCE: Lazy load images
  // -------------------------------------------
  function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) return; // Native support

    const images = document.querySelectorAll('img[loading="lazy"]');
    if (!images.length) return;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            observer.unobserve(img);
          }
        });
      });
      images.forEach(img => observer.observe(img));
    }
  }

  // -------------------------------------------
  // INIT
  // -------------------------------------------

  function init() {
    try {
      initTheme();
      renderProjects();
      renderSkills();
      renderProcess();
      renderTimeline();
      initNavbar();
      initProjectToggle();
      initProjectFilter();
      initContactForm();
      initBackToTop();
      initResumeButton();
      initSmoothScroll();
      initReadingProgress();
      initCommandPalette();
      initParticles();
      initLazyLoading();
      updateCopyrightYear();
      registerServiceWorker();

      // Delay scroll animations to allow render
      requestAnimationFrame(function () {
        initScrollAnimations();
        initCounters();
      });

      // Theme toggle button
      var toggle = document.getElementById('theme-toggle');
      if (toggle) toggle.addEventListener('click', toggleTheme);

    } catch (err) {
      // Graceful degradation
      document.querySelectorAll('.reveal-up, .reveal-left, .reveal-scale').forEach(function (el) {
        el.classList.add('visible');
      });
      if (typeof console !== 'undefined' && console.error) {
        console.error('Portfolio init error:', err);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
