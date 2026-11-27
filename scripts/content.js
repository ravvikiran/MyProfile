// ============================================
// Site content. Edit text here; no other file needs to change.
// Loaded before main.js, which renders it.
// ============================================

window.SITE_CONTENT = (function () {
  'use strict';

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

  return { projects, skills, processSteps, timeline, RESUME_SUMMARY };
})();
