# Interview Preparation Guide — Ravikiran Vajjhala

> A companion to the portfolio site. For every project, skill, and experience,
> this doc gives you **what to say in an interview**: the situation, what you
> actually did, the decisions/tradeoffs, and the measurable impact. Use the
> STAR shape (Situation, Task, Action, Result) — the headings below map to it.

---

## Table of Contents

1. [Positioning — your 30-second pitch](#positioning)
2. [Projects — deep dives](#projects)
3. [Technical Skills — why & where](#skills)
4. [Experience — narrative per role](#experience)
5. [Cross-cutting stories & likely questions](#cross-cutting)

---

<a name="positioning"></a>
## 1. Positioning — your 30-second pitch

> "I'm a Principal Engineer at Infor with 14+ years in enterprise SaaS. I tend to
> start from the business problem, what's costing time or money, and then look
> for the simplest design that will hold up. Most recently I built a GenAI-based
> localization pipeline on AWS serverless. It took translation turnaround from
> 2–3 weeks to under an hour and brought overall localization cost down by about 60%."

**Three themes to keep returning to:**
- **Start from the problem** — tie design choices to cost, time, and reliability.
- **AI that holds up in production** — validation, retries, and cost control around the model.
- **Working through people** — proposing ideas, getting sponsorship, aligning teams, mentoring.

> Keep this consistent with the website. The site now uses plainer wording; if an
> interviewer has read it, matching their language helps.

---

<a name="projects"></a>
## 2. Projects — deep dives

### 2.1 AI-Powered Content Localization Platform  *(Dec 2023 – Present)*

**Situation / Context**
Infor needed 3000+ process-content entries
translated into 7 languages. The manual path took 2–3 weeks per language and cost
$5K+ per run. That's slow, expensive, and doesn't scale as content grows.

**What I did (Actions & decisions)**
- **Spotted the gap myself** and pitched an AI-powered solution to leadership,
  securing sponsorship — this is a "you saw an opportunity before being asked" story.
- Designed an **end-to-end serverless architecture**: Lambda + S3 + API Gateway + CloudFront.
- **Evaluated three options** — monolithic, containerized, and event-driven serverless —
  and chose serverless specifically for **zero idle cost** (the workload is bursty).
- Designed a **self-invocation state machine** that extends Lambda processing from the
  hard 15-minute limit to 150+ minutes *without* adding infrastructure.
- Built a **4-layer error-recovery chain** that handles 80%+ of AI failures
  autonomously, at no extra cost.
- Engineered a **prompt-caching strategy** that achieved ~90% token-cost reduction.
- Delivered the stakeholder-facing UI in Angular 19 on the enterprise design system.

**Result / Impact**
- Localization time: **2–3 weeks → under 1 hour** per language.
- Cost: AI processing is **~$2–3 per run** vs **$5K+** for a manual run; overall
  localization cost down **~60%**. Be ready to explain the gap between the two numbers
  (what's in the 60%: review, engineering time, infrastructure, etc.).
- Translated content used by **50+ enterprise accounts** across EMEA and APAC.
- Routine batches run **unattended** with low ongoing maintenance.

**Likely follow-ups & how to answer**
- *"How does the self-invocation pattern work?"* → A Lambda persists its progress to
  S3/state, then re-invokes itself with a continuation token before the 15-min timeout,
  so a long job becomes a chain of short ones. No Step Functions cost, no containers.
- *"What were the 4 recovery layers?"* → Frame as escalating: (1) inline retry with
  backoff, (2) reformat/repair the model output, (3) fall back to an alternate
  prompt/model path, (4) quarantine + flag for human review. The point: most failures
  self-heal so humans only see the genuinely hard cases.
- *"Why not managed translation (e.g. AWS Translate)?"* → Domain/process content needs
  context and terminology control; a prompt-engineered LLM path with caching gave better
  quality *and* lower cost at this volume.

---

### 2.2 SmartHelp — Cross-Product Contextual Guidance System  *(Feb 2022 – Present)*

**Situation / Context**
60,000+ customers on Infor's cloud ERP leaned heavily on support for product guidance,
driving high Tier-1 ticket volume.

**What I did**
- **Conceived the idea** and led end-to-end design: a contextual help system that
  surfaces the right documentation *inside* the product workflow.
- Designed a **cross-product architecture** serving multiple CloudSuite applications.
- Built context-awareness: content adapts to *which screen, which workflow, which product*
  the user is in.

**Result / Impact**
- **30% reduction** in Tier-1 support tickets.
- Serving thousands of enterprise users across multiple products.
- Measurably improved self-service.

**Likely follow-ups**
- *"How did you measure the 30%?"* → Compare ticket categories before/after rollout for
  the guided workflows; attribute the deflection to sessions where help was surfaced.
- *"How is 'context' determined?"* → Route + workflow state + product identity form a
  key that maps to a content set; fallbacks to broader help when no exact match.

---

### 2.3 What's New — Release Communication Platform  *(Feb 2022 – Present)*

**Situation / Context**
Enterprise users subscribed to multiple Infor cloud products had no unified way to track
updates and releases.

**What I did**
- Designed an **aggregation platform** consolidating release info across all subscribed services.
- Built **personalized delivery** — users see only updates relevant to their subscriptions.

**Result / Impact**
- Unified release communication across the whole cloud ecosystem.
- Reduced user confusion during updates; serving thousands of users.

**Likely follow-ups**
- *"How do you scope 'relevant'?"* → Subscription/entitlement data filters the feed per tenant/user.
- *"Push or pull?"* → Aggregated feed with personalized filtering; talk about how you avoided noise.

---

### 2.4 Survey Platform — Product Feedback & Decision Intelligence  *(Jan 2020 – Apr 2022)*

**Situation / Context**
Product leadership needed structured feedback to make roadmap decisions instead of
relying on anecdote.

**What I did**
- Designed a survey platform for product owners to collect structured feedback.
- Built **satisfaction-trend visualization** for leadership dashboards.
- Connected sentiment directly into prioritization workflows.

**Result / Impact**
- **Directly informed 3 major feature-prioritization decisions in FY22.**
- Enabled data-driven roadmap planning across teams.

**Likely follow-ups**
- *"Give an example of a decision it changed."* → Have one concrete example ready
  (a feature that was reprioritized because the data contradicted the assumption).

---

### 2.5 Data Migration Factory — Workflow Orchestration  *(Jan 2019 – Mar 2021)*

**Situation / Context**
Migrating enterprise customers from legacy on-prem to Infor cloud was fragmented across
4+ disconnected tools and manual steps.

**What I did**
- Designed a **unified orchestration framework** replacing 4+ tools.
- Built **end-to-end visibility** from request intake through execution and monitoring.

**Result / Impact**
- Consolidated fragmented tooling into a single platform.
- Improved migration visibility; reduced manual coordination; standardized the process.

**Likely follow-ups**
- *"What was the hardest part of consolidating tools?"* → Reconciling different data
  models/states into one workflow; talk about the intake→execute→monitor state model.

---

### 2.6 Manufacturing & Supply Chain Analytics  *(Nov 2016 – Dec 2017)*

**Situation / Context**
Management needed consolidated KPI views merging shop-floor manufacturing data with
supply-chain data.

**What I did**
- Designed a consolidated analytics platform merging two enterprise systems.
- Built **unified executive dashboards** for decision-making.

**Result / Impact**
- Enabled data-driven supply-chain decisions via unified KPIs.
- Reduced time-to-insight for operations.

**Likely follow-ups**
- *"How did you merge two different systems' data?"* → ETL/normalization into a common
  KPI schema; talk about reconciling definitions across systems.

---

<a name="skills"></a>
## 3. Technical Skills — why & where

For each skill, know **where you used it** and **why it mattered**. Interviewers probe
depth, so anchor every skill to a project.

### Systems & Architecture
- **System Design** — the backbone of every project; e.g. the localization platform's
  end-to-end serverless design.
- **Event-Driven Architecture** — chosen for the localization platform because the
  workload is bursty and event triggers keep idle cost at zero.
- **Serverless Patterns** — Lambda/S3/API Gateway/CloudFront; picked over containers to
  avoid paying for idle capacity.
- **Scalability & Cost Optimization** — the recurring theme: prompt caching (~90% token
  savings), zero-idle serverless, burst handling.
- **State Machine Design** — the self-invocation pattern that beat the Lambda 15-min limit.
- **Microservices** — the Java/Spring platforms (SmartHelp, What's New, Migration Factory).

### AI & Intelligent Systems
- **AI Pipeline Design** — the localization platform end-to-end.
- **Prompt Engineering (production-grade)** — structured, reliable output at scale, plus
  caching for cost. Emphasize *reliability*, not just "calling an API."
- **Multi-layer Error Recovery** — the 4-layer chain handling 80%+ of failures.
- **Batch Orchestration** — processing 3000+ entries × 7 languages cost-efficiently.
- **GenAI Integration (Claude, Bedrock)** — the model layer of the localization system.

### Cloud Platforms (AWS)
- **Lambda, S3, API Gateway, CloudFront** — the serverless core of the localization platform.
- **Step Functions / DynamoDB / IAM & Security / IaC** — supporting orchestration, state,
  access control, and repeatable deployments. Be ready to say which you used deeply vs.
  familiar with (Lambda/S3/API GW/CloudFront = deep).

### Backend
- **Java, Spring Boot** — the enterprise platforms at Infor (SmartHelp, What's New, Migration Factory).
- **Node.js** — the serverless localization backend.
- **REST APIs, MongoDB, SQL, DynamoDB** — data/API layers across projects.

### Frontend
- **Angular 19, TypeScript** — the localization platform's stakeholder UI (latest Angular).
- **JavaScript, HTML5/CSS3, Enterprise UI Systems** — delivering on the enterprise design system.

### Leadership & Strategy
- **Technical Vision & Roadmap** — drove AI-first content strategy and serverless adoption.
- **Cross-functional Alignment / Stakeholder Influence (20+ partners)** — securing sponsorship
  for the localization platform is the flagship example.
- **Team Mentorship (15+ engineers)** — mentoring on design thinking and architecture.
- **Architecture Reviews, Agile/Scrum** — day-to-day delivery discipline.

### Product & Business
- **Business-Tech Alignment** — start with the constraint, not the tech.
- **UX Strategy** — SmartHelp's in-context guidance.
- **Data-Driven Decision Making** — the Survey platform informing 3 roadmap decisions.
- **Go-to-Market Enablement / Cost-Benefit Analysis** — framing AI proposals by cost of inaction.

---

<a name="experience"></a>
## 4. Experience — narrative per role

### Infor (India) Pvt Ltd — Principal Engineer, Systems & Strategy  *(Nov 2016 – Present)*
*Enterprise SaaS: ERP and supply chain software.*
- Designed and delivered **6+ platforms** serving thousands of enterprise users.
- Drove **AI-first content strategy**, serverless adoption, and cross-product platform thinking.
- Mentored **15+ engineers**, aligned **20+ stakeholders**.
- **Narrative:** This is where you grew from delivery into strategy — you now propose
  initiatives, win sponsorship, and own outcomes, not just build to spec.

### Genpact India Pvt Ltd — Consultant, Solutions Design  *(Dec 2012 – Oct 2016)*
*Global professional services; BPO & IT for Fortune 500.*
- Designed workflow-automation platforms for **10+ enterprise clients**.
- Led cross-team architectural alignment across 2 engineering groups.
- Built invoice-processing and case-management systems with multi-step approval chains.
- **Narrative:** Breadth across many clients sharpened your ability to generalize patterns
  (approval workflows, orchestration) that you later reused at Infor.

### LGS Global / Melstar Info Tech — Associate → Senior Associate  *(May 2010 – Nov 2012)*
*IT services; custom web solutions for healthcare, research, enterprise.*
- Delivered web applications for medical research centres.
- Translated domain requirements into technical implementations.
- **Narrative:** The foundation — learning to turn messy domain requirements into working software.

---

<a name="cross-cutting"></a>
## 5. Cross-cutting stories & likely questions

**"Tell me about a time you saw an opportunity others missed."**
→ The localization platform: nobody asked for it; you identified the cost/time gap, built
the case around cost of inaction, and secured sponsorship.

**"Tell me about a hard technical tradeoff."**
→ Monolithic vs. containerized vs. serverless for localization. You chose serverless for
zero idle cost, accepting the 15-min limit — then engineered around it with self-invocation.

**"How do you make AI reliable in production?"**
→ The 4-layer recovery chain + structured prompt engineering + caching. Emphasize: the
value isn't the API call, it's the system that validates, recovers, and controls cost.

**"How do you influence without authority?"**
→ 20+ stakeholders aligned; you lead with the business constraint and a working
proof-of-concept that de-risks the decision for sponsors.

**"How do you mentor?"**
→ 15+ engineers on design thinking and architecture — teach them to start from the
business constraint and evaluate 2–3 options on cost/complexity/reliability.

**Your decision framework (say this verbatim if asked how you approach problems):**
1. **Identify** the business constraint — what's costing time, money, opportunity?
2. **Evaluate** 2–3 architectural options, scored on cost, complexity, reliability.
3. **Prove** it with a proof-of-concept to win buy-in.
4. **Deliver** end-to-end — architecture through production, including UI and monitoring.
5. **Own** the outcome — monitor adoption, iterate on data, report impact.

---

*Everything here is sourced from your portfolio content. Keep one concrete number and one
concrete example ready for each project — specifics are what make these stories land.*
