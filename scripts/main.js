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
    },
    {
      category: 'Product & Business',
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

  // -------------------------------------------
  // UTILITY FUNCTIONS
  // -------------------------------------------

  /**
   * Throttle function to limit execution rate of expensive handlers
   */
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

  /**
   * Sanitize text to prevent XSS when inserting into innerHTML.
   * Data here is static/developer-controlled, but this protects
   * against accidental injection if data sources change later.
   */
  var escapeHTMLMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, function (ch) { return escapeHTMLMap[ch]; });
  }

  // -------------------------------------------
  // RENDER FUNCTIONS
  // -------------------------------------------

  function renderProjects() {
    const container = document.getElementById('projects-list');
    if (!container) return;
    container.innerHTML = projects.map(function (p, i) {
      return '<div class="glass-card rounded-xl overflow-hidden card-hover fade-in-up">' +
        '<div class="p-8 cursor-pointer project-header" role="button" tabindex="0" aria-expanded="false" data-index="' + i + '">' +
          '<div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">' +
            '<h3 class="text-xl font-bold">' + escapeHTML(p.title) + '</h3>' +
            '<span class="text-sm text-slate-500 font-mono whitespace-nowrap">' + escapeHTML(p.date) + '</span>' +
          '</div>' +
          '<p class="text-slate-400 mb-4">' + escapeHTML(p.summary) + '</p>' +
          '<div class="flex flex-wrap gap-2">' +
            p.tech.map(function (t) {
              return '<span class="text-xs px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">' + escapeHTML(t) + '</span>';
            }).join('') +
          '</div>' +
          '<div class="mt-4 flex items-center gap-2 text-accent-dark text-sm font-medium">' +
            '<span class="expand-text">Show details</span>' +
            '<svg class="w-4 h-4 expand-arrow transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>' +
          '</div>' +
        '</div>' +
        '<div class="project-detail px-8 pb-8" aria-hidden="true">' +
          '<div class="pt-4 border-t border-slate-700 space-y-6">' +
            '<div>' +
              '<h4 class="text-sm font-semibold text-accent-dark uppercase tracking-wide mb-2">Context</h4>' +
              '<p class="text-slate-400 text-sm">' + escapeHTML(p.context) + '</p>' +
            '</div>' +
            '<div>' +
              '<h4 class="text-sm font-semibold text-accent-dark uppercase tracking-wide mb-2">What I Did</h4>' +
              '<ul class="space-y-2">' +
                p.actions.map(function (a) {
                  return '<li class="text-slate-400 text-sm flex gap-2"><span class="text-accent-dark mt-1" aria-hidden="true">›</span><span>' + escapeHTML(a) + '</span></li>';
                }).join('') +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4 class="text-sm font-semibold text-accent-dark uppercase tracking-wide mb-2">Impact</h4>' +
              '<ul class="space-y-2">' +
                p.impact.map(function (im) {
                  return '<li class="text-slate-400 text-sm flex gap-2"><span class="text-green-400 mt-1" aria-hidden="true">✓</span><span>' + escapeHTML(im) + '</span></li>';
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
      return '<div class="fade-in-up">' +
        '<h3 class="text-lg font-semibold mb-4 text-accent-dark">' + escapeHTML(s.category) + '</h3>' +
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
      return '<div class="fade-in-up glass-card rounded-xl p-6 text-center relative">' +
        '<div class="text-3xl font-bold text-accent-dark/30 mb-2">' + escapeHTML(s.number) + '</div>' +
        '<h3 class="text-lg font-bold mb-2">' + escapeHTML(s.title) + '</h3>' +
        '<p class="text-slate-400 text-sm">' + escapeHTML(s.desc) + '</p>' +
        (i < processSteps.length - 1 ? '<div class="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-accent-dark/30"></div>' : '') +
      '</div>';
    }).join('');
  }

  function renderTimeline() {
    const container = document.getElementById('timeline');
    if (!container) return;
    var timelineHTML = timeline.map(function (t) {
      return '<div class="relative pl-8 pb-12 fade-in-up">' +
        '<div class="timeline-dot"></div>' +
        '<div class="glass-card rounded-xl p-6">' +
          '<div class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">' +
            '<h3 class="text-lg font-bold">' + escapeHTML(t.company) + '</h3>' +
            '<span class="text-sm text-slate-500 font-mono">' + escapeHTML(t.period) + '</span>' +
          '</div>' +
          '<p class="text-accent-dark font-medium mb-1">' + escapeHTML(t.role) + '</p>' +
          '<p class="text-sm text-slate-500 mb-3">' + escapeHTML(t.location) + ' · ' + escapeHTML(t.context) + '</p>' +
          '<ul class="space-y-2">' +
            t.points.map(function (p) {
              return '<li class="text-slate-400 text-sm flex gap-2"><span class="text-accent-dark" aria-hidden="true">›</span><span>' + escapeHTML(p) + '</span></li>';
            }).join('') +
          '</ul>' +
        '</div>' +
      '</div>';
    }).join('');
    container.innerHTML = '<div class="timeline-line"></div>' + timelineHTML;
  }

  // -------------------------------------------
  // INTERACTIONS
  // -------------------------------------------

  // Theme toggle
  function initTheme() {
    var html = document.documentElement;
    var saved = localStorage.getItem('theme');

    // Respect system preference if no saved preference
    if (!saved) {
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (!prefersDark) {
        saved = 'light';
      } else {
        saved = 'dark';
      }
    }

    if (saved === 'light') {
      html.classList.remove('dark');
      html.classList.add('light');
    } else {
      html.classList.remove('light');
      html.classList.add('dark');
    }

    updateThemeIcons();
    updateBodyClasses();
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
    updateBodyClasses();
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

  function updateBodyClasses() {
    var html = document.documentElement;
    var body = document.body;
    if (html.classList.contains('light')) {
      body.style.backgroundColor = '#ffffff';
      body.style.color = '#1e293b';
    } else {
      body.style.backgroundColor = '#0f172a';
      body.style.color = '#e2e8f0';
    }
  }

  // Navbar solid on scroll (throttled for performance)
  function initNavbar() {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;

    var handleScroll = throttle(function () {
      if (window.scrollY > 50) {
        navbar.classList.add('nav-solid');
      } else {
        navbar.classList.remove('nav-solid');
      }
    }, 16); // ~60fps

    window.addEventListener('scroll', handleScroll, { passive: true });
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
      if (overlay) overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      // Focus first focusable element in menu
      if (close) close.focus();
    }

    function closeMenu() {
      if (menu) menu.classList.remove('open');
      if (overlay) overlay.classList.remove('active');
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

    // Close menu on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu && menu.classList.contains('open')) {
        closeMenu();
        if (btn) btn.focus();
      }
    });

    // Trap focus within mobile menu when open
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

  // Scroll animations
  function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: show everything immediately for older browsers
      document.querySelectorAll('.fade-in-up').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.fade-in-up').forEach(function (el) {
      observer.observe(el);
    });
  }

  // Counter animation
  function initCounters() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: show final values immediately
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
    // Respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = formatCounterValue(target, suffix);
      return;
    }

    var duration = 2000;
    var start = performance.now();

    function update(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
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
        // Ensure final value is exact
        el.textContent = formatCounterValue(target, suffix);
      }
    }

    requestAnimationFrame(update);
  }

  // Project expand/collapse with keyboard support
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

    // Keyboard support: Enter and Space to toggle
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

  // Contact form enhancement
  function initContactForm() {
    var form = document.querySelector('form[action*="formspree"]');
    if (!form) return;

    // Per-field validation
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
        input.classList.add('border-red-400');
        input.setAttribute('aria-invalid', 'true');
        return false;
      } else {
        error.textContent = '';
        error.classList.add('hidden');
        input.classList.remove('border-red-400');
        input.removeAttribute('aria-invalid');
        return true;
      }
    }

    // Validate on blur for immediate feedback
    fields.forEach(function (field) {
      var input = document.getElementById(field.id);
      if (input) {
        input.addEventListener('blur', function () { showFieldError(field); });
        input.addEventListener('input', function () {
          // Clear error on input if previously invalid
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
        // Focus first invalid field
        for (var i = 0; i < fields.length; i++) {
          var input = document.getElementById(fields[i].id);
          if (input && input.getAttribute('aria-invalid')) {
            input.focus();
            break;
          }
        }
        return;
      }

      var submitBtn = form.querySelector('button[type="submit"]');
      if (!submitBtn) return;

      // Show loading state
      var originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      // If using placeholder URL, prevent submission and show warning
      if (form.action.includes('placeholder')) {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        showFormMessage(form, 'Please configure the form endpoint. See README for instructions.', 'warning');
        return;
      }

      // For real submissions, handle response via fetch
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
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      });
    });
  }

  function showFormMessage(form, message, type) {
    // Remove existing message
    var existing = form.querySelector('.form-message');
    if (existing) existing.remove();

    var msgEl = document.createElement('div');
    msgEl.className = 'form-message mt-4 p-3 rounded-lg text-sm text-center';

    if (type === 'success') {
      msgEl.classList.add('bg-green-500/10', 'text-green-400', 'border', 'border-green-500/20');
    } else if (type === 'error') {
      msgEl.classList.add('bg-red-500/10', 'text-red-400', 'border', 'border-red-500/20');
    } else {
      msgEl.classList.add('bg-yellow-500/10', 'text-yellow-400', 'border', 'border-yellow-500/20');
    }

    msgEl.textContent = message;
    msgEl.setAttribute('role', 'alert');
    form.querySelector('.space-y-4').appendChild(msgEl);

    // Auto-remove after 6 seconds
    setTimeout(function () {
      if (msgEl.parentNode) msgEl.remove();
    }, 6000);
  }

  // Dynamic copyright year
  function updateCopyrightYear() {
    var yearEl = document.getElementById('copyright-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  // -------------------------------------------
  // LIGHT MODE STYLES
  // -------------------------------------------
  function applyLightModeStyles() {
    // Prevent duplicate injection
    if (document.getElementById('light-mode-overrides')) return;

    var style = document.createElement('style');
    style.id = 'light-mode-overrides';
    style.textContent = [
      'html.light, html.light body {',
      '  background-color: #ffffff !important;',
      '  color: #1e293b !important;',
      '}',
      '.light .text-slate-200 { color: #1e293b !important; }',
      '.light .text-slate-300 { color: #374151 !important; }',
      '.light .text-slate-400 { color: #6b7280 !important; }',
      '.light .text-slate-500 { color: #9ca3af !important; }',
      '.light .text-accent-dark { color: #0284c7 !important; }',
      '.light .bg-navy { background-color: #ffffff !important; }',
      '.light .bg-slate-900\\/50 { background-color: #f8fafc !important; }',
      '.light .bg-slate-800 { background-color: #f1f5f9 !important; }',
      '.light .border-slate-800 { border-color: #e2e8f0 !important; }',
      '.light .border-slate-700 { border-color: #e2e8f0 !important; }',
      '.light .border-slate-600 { border-color: #d1d5db !important; }',
      '.light .bg-accent-dark { background-color: #0284c7 !important; }',
      '.light .hover\\:bg-slate-800:hover { background-color: #f1f5f9 !important; }',
      '.light .bg-slate-900 { background-color: #ffffff !important; }',
      '.light #navbar.nav-solid { background: rgba(255,255,255,0.95) !important; backdrop-filter: blur(12px); }',
      '.light .text-accent-dark\\/30 { color: rgba(2, 132, 199, 0.3) !important; }',
      '.light .bg-accent-dark\\/10 { background-color: rgba(2, 132, 199, 0.1) !important; }',
      '.light .hover\\:text-accent-dark:hover { color: #0284c7 !important; }',
      '.light .hover\\:border-accent-dark:hover { border-color: #0284c7 !important; }',
      '.light .focus\\:border-accent-dark:focus { border-color: #0284c7 !important; }',
      '.light .border-y { border-color: #e2e8f0 !important; }',
      '.light .border-t { border-color: #e2e8f0 !important; }',
      '.light footer { border-color: #e2e8f0 !important; }'
    ].join('\n');
    document.head.appendChild(style);
  }

  // -------------------------------------------
  // INIT
  // -------------------------------------------

  function init() {
    try {
      applyLightModeStyles();
      initTheme();
      renderProjects();
      renderSkills();
      renderProcess();
      renderTimeline();
      initNavbar();
      initMobileMenu();
      initProjectToggle();
      initContactForm();
      updateCopyrightYear();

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
      // Ensure page is still usable if JS enhancement fails
      document.querySelectorAll('.fade-in-up').forEach(function (el) {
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
