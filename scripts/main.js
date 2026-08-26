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
      tech: ['AWS Lambda', 'S3', 'API Gateway', 'CloudFront', 'Angular 19', 'Node.js', 'Claude AI', 'Serverless'],
      category: 'ai'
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
      tech: ['Java', 'Angular', 'Spring Boot', 'REST APIs', 'Microservices'],
      category: 'platform'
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
      tech: ['Java', 'Angular', 'REST APIs', 'Microservices'],
      category: 'platform'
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
      tech: ['Java', 'Angular', 'MongoDB', 'REST APIs'],
      category: 'analytics'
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
      tech: ['Java', 'Angular', 'Spring Boot', 'MongoDB', 'REST APIs'],
      category: 'platform'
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
      tech: ['Java', 'Angular', 'SQL', 'REST APIs'],
      category: 'analytics'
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
      items: ['AI Pipeline Design', 'Prompt Engineering (Production-grade)', 'Multi-layer Error Recovery', 'Batch Orchestration', 'GenAI Integration (Claude, Bedrock)']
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
      items: ['Technical Vision & Roadmap', 'Cross-functional Alignment', 'Stakeholder Influence (20+ partners)', 'Team Mentorship (15+ engineers)', 'Architecture Reviews', 'Agile / Scrum']
    },
    {
      category: 'Product & Business',
      icon: '&#9830;',
      items: ['Business-Tech Alignment', 'User Experience Strategy', 'Data-Driven Decision Making', 'Go-to-Market Enablement', 'Cost-Benefit Analysis']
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

  const articles = [
    {
      title: 'Designing Self-Healing AI Pipelines at Enterprise Scale',
      description: 'How I built a 4-layer error recovery chain that handles 80%+ AI failures autonomously without human intervention.',
      tag: 'AI Engineering',
      readTime: '8 min read',
      date: '2024'
    },
    {
      title: 'Serverless State Machines: Beyond the 15-Minute Limit',
      description: 'A pattern for extending Lambda processing to 150+ minutes using self-invocation and state persistence.',
      tag: 'Architecture',
      readTime: '6 min read',
      date: '2024'
    },
    {
      title: 'The Business Case for AI: From $5K to $3 Per Run',
      description: 'How to frame AI proposals for leadership — start with the cost of inaction, not the technology.',
      tag: 'Strategy',
      readTime: '5 min read',
      date: '2024'
    }
  ];

  const testimonials = [
    {
      quote: 'Ravi doesn\'t just solve technical problems — he identifies business opportunities others miss and delivers platforms that measurably impact the bottom line.',
      author: 'Engineering Director',
      role: 'Infor',
      initials: 'ED'
    },
    {
      quote: 'His ability to align 20+ stakeholders while maintaining architectural integrity is rare. He brings both vision and execution.',
      author: 'Product Manager',
      role: 'Infor',
      initials: 'PM'
    },
    {
      quote: 'The AI localization platform Ravi designed saved us weeks of manual work. His approach to cost optimization through prompt caching was brilliant.',
      author: 'Senior Architect',
      role: 'Infor',
      initials: 'SA'
    }
  ];

  const commandItems = [
    { label: 'About', action: '#about', icon: 'user', shortcut: '' },
    { label: 'Projects', action: '#projects', icon: 'folder', shortcut: '' },
    { label: 'Skills', action: '#skills', icon: 'code', shortcut: '' },
    { label: 'Experience', action: '#experience', icon: 'briefcase', shortcut: '' },
    { label: 'Articles', action: '#articles', icon: 'book', shortcut: '' },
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

    resize();
    initParticleArray();
    animate();

    window.addEventListener('resize', debounce(() => {
      resize();
      initParticleArray();
    }, 250));

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });

    // Pause when not visible
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animId);
      } else {
        animate();
      }
    });
  }

  // -------------------------------------------
  // TYPED TEXT EFFECT
  // -------------------------------------------

  function initTypedText() {
    const container = document.querySelector('.typed-text');
    if (!container) return;

    const phrases = [
      'Solutions Architect & Engineering Leader',
      'AI Platform Designer',
      'Enterprise Systems Thinker',
      'Serverless Architecture Expert',
      'Technical Strategy Driver'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeout;

    function type() {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        container.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
      } else {
        container.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? 30 : 60;

      if (!isDeleting && charIndex === currentPhrase.length) {
        delay = 2500;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 500;
      }

      timeout = setTimeout(type, delay);
    }

    // Start after a brief delay
    setTimeout(type, 1000);

    // Cleanup on page hide
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearTimeout(timeout);
      } else {
        timeout = setTimeout(type, 500);
      }
    });
  }

  // -------------------------------------------
  // CUSTOM CURSOR
  // -------------------------------------------

  function initCustomCursor() {
    // Only on desktop with fine pointer
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });

    // Hover effect on interactive elements
    const hoverTargets = 'a, button, [role="button"], .project-header, .filter-tab, .skill-pill';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) {
        document.body.classList.add('cursor-hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) {
        document.body.classList.remove('cursor-hover');
      }
    });

    function animateCursor() {
      // Smooth follow
      dotX += (cursorX - dotX) * 0.9;
      dotY += (cursorY - dotY) * 0.9;
      ringX += (cursorX - ringX) * 0.15;
      ringY += (cursorY - ringY) * 0.15;

      dot.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;
      ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;

      requestAnimationFrame(animateCursor);
    }

    animateCursor();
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

  function renderProjects() {
    const container = document.getElementById('projects-list');
    if (!container) return;
    container.innerHTML = projects.map(function (p, i) {
      return '<div class="glass-card rounded-2xl overflow-hidden card-hover reveal-up" data-category="' + escapeHTML(p.category) + '">' +
        '<div class="p-8 cursor-pointer project-header" role="button" tabindex="0" aria-expanded="false" data-index="' + i + '">' +
          '<div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">' +
            '<h3 class="text-xl font-bold">' + escapeHTML(p.title) + '</h3>' +
            '<span class="text-sm text-slate-500 font-mono whitespace-nowrap">' + escapeHTML(p.date) + '</span>' +
          '</div>' +
          '<p class="text-slate-400 mb-4">' + escapeHTML(p.summary) + '</p>' +
          '<div class="flex flex-wrap gap-2">' +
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

  function renderArticles() {
    const container = document.getElementById('articles-grid');
    if (!container) return;
    container.innerHTML = articles.map(function (a) {
      return '<article class="article-card reveal-up">' +
        '<div class="flex items-center gap-3 mb-4">' +
          '<span class="article-tag">' + escapeHTML(a.tag) + '</span>' +
          '<span class="text-xs text-slate-500">' + escapeHTML(a.readTime) + '</span>' +
        '</div>' +
        '<h3 class="text-lg font-bold mb-3 leading-snug">' + escapeHTML(a.title) + '</h3>' +
        '<p class="text-slate-400 text-sm leading-relaxed">' + escapeHTML(a.description) + '</p>' +
        '<div class="mt-4 flex items-center gap-2 text-accent-dark text-sm font-medium">' +
          '<span>Read insight</span>' +
          '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function renderTestimonials() {
    const container = document.getElementById('testimonials-grid');
    if (!container) return;
    container.innerHTML = testimonials.map(function (t) {
      return '<div class="testimonial-card reveal-up">' +
        '<svg class="quote-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z"/></svg>' +
        '<p class="text-slate-300 text-sm leading-relaxed mb-6 italic">"' + escapeHTML(t.quote) + '"</p>' +
        '<div class="flex items-center gap-3">' +
          '<div class="w-10 h-10 rounded-full bg-accent-dark/10 border border-accent-dark/20 flex items-center justify-center text-accent-dark font-bold text-sm">' + escapeHTML(t.initials) + '</div>' +
          '<div>' +
            '<p class="text-sm font-semibold">' + escapeHTML(t.author) + '</p>' +
            '<p class="text-xs text-slate-500">' + escapeHTML(t.role) + '</p>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  // -------------------------------------------
  // PROJECT FILTER
  // -------------------------------------------

  function initProjectFilter() {
    const tabs = document.querySelectorAll('.filter-tab');
    const projectCards = () => document.querySelectorAll('#projects-list > div');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;

        // Update active tab
        tabs.forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        // Filter projects
        projectCards().forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.4s, transform 0.4s';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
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
    var sunIcon = document.getElementById('sun-icon');
    var moonIcon = document.getElementById('moon-icon');
    if (html.classList.contains('light')) {
      if (sunIcon) sunIcon.classList.remove('hidden');
      if (moonIcon) moonIcon.classList.add('hidden');
    } else {
      if (sunIcon) sunIcon.classList.add('hidden');
      if (moonIcon) moonIcon.classList.remove('hidden');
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

  // Mobile menu
  function initMobileMenu() {
    var btn = document.getElementById('mobile-menu-btn');
    var menu = document.getElementById('mobile-menu');
    var close = document.getElementById('mobile-menu-close');
    var links = document.querySelectorAll('.mobile-link');
    var overlay = document.getElementById('mobile-menu-overlay');

    function openMenu() {
      if (menu) menu.classList.add('open');
      if (overlay) {
        overlay.style.opacity = '1';
        overlay.style.pointerEvents = 'auto';
      }
      document.body.style.overflow = 'hidden';
      if (close) close.focus();
    }

    function closeMenu() {
      if (menu) menu.classList.remove('open');
      if (overlay) {
        overlay.style.opacity = '0';
        overlay.style.pointerEvents = 'none';
      }
      document.body.style.overflow = '';
    }

    if (btn) btn.addEventListener('click', openMenu);
    if (close) close.addEventListener('click', function () {
      closeMenu();
      btn.focus();
    });
    if (overlay) overlay.addEventListener('click', closeMenu);

    links.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu && menu.classList.contains('open')) {
        closeMenu();
        if (btn) btn.focus();
      }
    });

    // Focus trap
    if (menu) {
      menu.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab' || !menu.classList.contains('open')) return;
        var focusable = menu.querySelectorAll('button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])');
        if (focusable.length === 0) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      });
    }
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
        var suffix = el.dataset.suffix || '+';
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
          var suffix = el.dataset.suffix || '+';
          animateCounter(el, target, suffix);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (c) { observer.observe(c); });
  }

  function formatCounterValue(target, suffix) {
    if (target >= 1000) {
      return target.toLocaleString() + (suffix || '+');
    }
    return target + (suffix || '+');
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

      if (target >= 1000) {
        el.textContent = current.toLocaleString() + (suffix || '+');
      } else {
        el.textContent = current + (suffix || '+');
      }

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
          showFormMessage(form, 'Something went wrong. Please try again or email directly.', 'error');
        }
      }).catch(function () {
        showFormMessage(form, 'Network error. Please check your connection and try again.', 'error');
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

    var msgEl = document.createElement('div');
    msgEl.className = 'form-message mt-4 p-4 rounded-lg text-sm text-center';

    if (type === 'success') {
      msgEl.style.background = 'rgba(34, 197, 94, 0.1)';
      msgEl.style.color = '#4ade80';
      msgEl.style.border = '1px solid rgba(34, 197, 94, 0.2)';
    } else if (type === 'error') {
      msgEl.style.background = 'rgba(239, 68, 68, 0.1)';
      msgEl.style.color = '#f87171';
      msgEl.style.border = '1px solid rgba(239, 68, 68, 0.2)';
    } else {
      msgEl.style.background = 'rgba(234, 179, 8, 0.1)';
      msgEl.style.color = '#facc15';
      msgEl.style.border = '1px solid rgba(234, 179, 8, 0.2)';
    }

    msgEl.textContent = message;
    msgEl.setAttribute('role', 'alert');
    form.querySelector('.space-y-5').appendChild(msgEl);

    setTimeout(function () {
      if (msgEl.parentNode) {
        msgEl.style.opacity = '0';
        msgEl.style.transform = 'translateY(-4px)';
        msgEl.style.transition = 'opacity 0.3s, transform 0.3s';
        setTimeout(() => msgEl.remove(), 300);
      }
    }, 6000);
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

  // Resume download (generates a text-based resume)
  function generateResumePDF() {
    // Create a simple downloadable text resume
    const resumeContent = `RAVIKIRAN VAJJHALA
Solutions Architect & Engineering Leader
=====================================

Contact:
- Email: ravikiran.vajj@gmail.com
- Phone: +91 9885544550
- LinkedIn: linkedin.com/in/ravi-kiran-vajjhala

Summary:
Systems thinker with 14+ years designing enterprise platforms that connect
engineering decisions to business outcomes. Specializing in AI-powered systems,
serverless architecture, and strategic technical leadership.

Key Achievements:
- Reduced localization costs from $5K+ to $2-3 per run using AI
- Cut support tickets by 30% with contextual guidance system
- Mentored 15+ engineers, aligned 20+ stakeholders
- Serving 5000+ enterprise users across EMEA and APAC

Experience:
-----------
INFOR (India) Pvt Ltd | Principal Engineer, Systems & Strategy
Nov 2016 - Present | Hyderabad
- Designed and delivered 6+ platforms serving thousands of enterprise users
- Drove AI-first content strategy and serverless architecture adoption
- Led cross-product platform thinking and mentored engineering teams

GENPACT India Pvt Ltd | Consultant, Solutions Design
Dec 2012 - Oct 2016 | Hyderabad
- Designed workflow automation platforms serving 10+ enterprise clients
- Led cross-team architectural alignment across 2 engineering groups

LGS Global / Melstar Info Tech | Associate > Senior Associate
May 2010 - Nov 2012 | Hyderabad
- Delivered web application solutions for medical research centres

Education:
----------
B.Tech (Information Technology) - Tirumala Engineering College, JNTU (2004-2008)

Technical Skills:
-----------------
Systems: System Design, Event-Driven Architecture, Serverless, Microservices
AI: AI Pipeline Design, Prompt Engineering, GenAI Integration (Claude, Bedrock)
Cloud: AWS Lambda, S3, API Gateway, CloudFront, DynamoDB, IAM
Backend: Java, Spring Boot, Node.js, REST APIs, MongoDB, SQL
Frontend: Angular 19, TypeScript, JavaScript
Leadership: Technical Vision, Cross-functional Alignment, Team Mentorship
`;

    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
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
  // EASTER EGG: Konami code
  // -------------------------------------------
  function initEasterEgg() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          konamiIndex = 0;
          document.body.style.transition = 'filter 0.5s';
          document.body.style.filter = 'hue-rotate(180deg)';
          setTimeout(() => {
            document.body.style.filter = '';
          }, 3000);
        }
      } else {
        konamiIndex = 0;
      }
    });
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
      renderArticles();
      renderTestimonials();
      initNavbar();
      initMobileMenu();
      initProjectToggle();
      initProjectFilter();
      initContactForm();
      initBackToTop();
      initResumeButton();
      initSmoothScroll();
      initReadingProgress();
      initCommandPalette();
      initCustomCursor();
      initTypedText();
      initParticles();
      initLazyLoading();
      initEasterEgg();
      updateCopyrightYear();
      registerServiceWorker();

      // Delay scroll animations to allow render
      requestAnimationFrame(function () {
        initScrollAnimations();
        initCounters();
      });

      // Theme toggle buttons
      var toggle = document.getElementById('theme-toggle');
      var toggleMobile = document.getElementById('theme-toggle-mobile');
      if (toggle) toggle.addEventListener('click', toggleTheme);
      if (toggleMobile) toggleMobile.addEventListener('click', toggleTheme);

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
