# Product Requirements Document
## Privacy-Verified Compliance (PVC)
### Anonymous Financial Accountability Tool for Midnight Hackathon

**Project Name:** Privacy-Verified Compliance (PVC)  
**Timeline:** 48-hour hackathon (July 17-19, 2026) + 1 day prep (July 16)  
**Platform:** Midnight Network (Compact language)  
**Target User Personas:** 
  1. **Fintech Compliance Officer** (Proves financial metrics without data leakage)
  2. **Regulator / Auditor** (Audits and verifies cryptographic compliance proofs in a dedicated portal)  
**Website:** Full 6-page professional web application with Dual-Portal Authentication & Role-Based UX  
**Goal:** Win Midnight Hackathon by building a working, fully-authenticated demo that showcases Midnight's privacy-first capabilities for both proof creators and verifiers.

---

## 1. Introduction / Overview

**The Problem:**
Fintech platforms and regulated entities need to prove compliance to regulators (e.g., "our average transaction size is under $10K", "our revenue is between $5M-$50M", "our cash reserves exceed X"). Today, this requires sharing raw financial data, exposing competitive secrets, transaction history, and customer information. Furthermore, regulators lack a streamlined portal to review incoming anonymous filings and cryptographically inspect claims in real time.

**The Solution:**
Privacy-Verified Compliance (PVC) uses zero-knowledge proofs on Midnight to prove financial compliance **without revealing any underlying data**. It features a **Dual-Portal UX Architecture with Secure Authentication**:
- **Fintech Compliance Officers** log into their private platform dashboard to upload CSVs, run Midnight circuits, and submit cryptographic proof tokens.
- **Regulators & Auditors** log into an Audit Portal to review incoming compliance filings, run independent ZK verifications, inspect transaction metadata on Midnight, and generate verifiable audit reports.

**Why Midnight:**
Midnight's Compact language makes this possible—it compiles privacy-first logic into ZK circuits automatically. No raw Circom coding. This is the ideal platform for privacy + compliance.

**Hackathon Angle:**
This is a real product that solves a real problem for two distinct stakeholders. Judges can log in as either persona to experience the full end-to-end compliance workflow from both the enterprise perspective and the regulatory perspective.

---

## 2. Goals

1. **Build a working demo** that generates three types of financial compliance proofs on live Midnight network
2. **Implement Secure Role-Based Authentication** with seamless login and one-click role switching between Fintech Officer and Regulator presets
3. **Create a professional, dynamic web application** with dedicated portals for Fintech Officers and Regulators
4. **Showcase Midnight's privacy model** by proving data is never exposed during verification
5. **Win the hackathon** by being the clearest, most impressive demo with strongest pitch and complete dual-stakeholder UX
6. **Create deployable product** that works end-to-end: Role Login → CSV upload → Midnight proof generation → Regulator filing inbox & verification display
7. **Educate judges** on why Midnight matters for real-world compliance use cases

---

## 3. User Stories

### Story 1: Fintech Compliance Officer (Primary Enterprise User)
> "As a compliance officer at a regulated fintech platform, I want to log into my private portal to upload financial data and submit zero-knowledge compliance claims to regulators without revealing raw customer records."

**Acceptance Criteria:**
- Secure login as "Fintech Officer (PayCorp Inc.)"
- Upload financial CSVs and view local data previews
- Trigger Midnight Compact circuits to generate spending ratio, revenue, and reserve proofs
- Dispatch proof filings directly to the Regulator Audit Portal with customized notes
- View past proof generation history and status tracking

### Story 2: Regulator / Auditor (Primary Regulatory User)
> "As a financial regulator/auditor, I want to log into my dedicated audit portal to view incoming compliance filings from registered fintechs, cryptographically verify their claims on Midnight, and download compliance audit certificates."

**Acceptance Criteria:**
- Secure login as "Regulator / Auditor (FinCEN Compliance Bureau)"
- View incoming Filing Inbox showing submitted compliance claims from fintechs
- Run one-click cryptographic validation against the Midnight network
- View detailed proof verification metadata (timestamp, contract address, Midnight block hash)
- Paste external proof JSON artifacts manually if auditing out-of-band submissions

### Story 3: Hackathon Judge (Demo User)
> "As a judge, I want to toggle effortlessly between the Fintech Officer view and the Regulator view using an intuitive Quick Switcher, so I can test the full dual-portal experience in under 2 minutes."

**Acceptance Criteria:**
- Clear "Login / Switch Role" dropdown visible in navigation header
- Instant persona switching without resetting state
- Clear visual theme distinction or badges indicating active logged-in persona
- Guided demo mode with pre-filled sample data and pre-generated regulatory filings

---

## 4. Functional Requirements

### 4.1 Smart Contract (Compact Language)
**Req 1.1:** Deploy a Compact contract with three circuits: `proveSpendingRatio`, `proveRevenueRange`, `proveReserves`

**Req 1.2:** `proveSpendingRatio` circuit must:
- Accept private inputs: transaction amounts (array), categorized as "compliance" vs "total"
- Compute: `sum(compliance) / sum(total)`
- Verify: ratio > threshold (default: 0.75 = 75%)
- Return: publicly verified result (ratio percentage, boolean pass/fail)
- Store on-chain: verified spending ratio + timestamp

**Req 1.3:** `proveRevenueRange` circuit must:
- Accept private inputs: monthly/annual revenue figure
- Verify: revenue is within specified range (default: $5M-$50M)
- Return: publicly verified result (boolean pass/fail + range)
- Store on-chain: verified revenue range claim + timestamp

**Req 1.4:** `proveReserves` circuit must:
- Accept private inputs: cash reserves amount
- Verify: reserves exceed threshold (default: $1M)
- Return: publicly verified result (boolean pass/fail, threshold met/not met)
- Store on-chain: verified reserves claim + timestamp

**Req 1.5:** All circuits must be deployed to live Midnight network (preprod/mainnet per Midnight docs)

---

## 4.2 Backend / Proof Generation & Filing Service
**Req 2.1:** Node.js/TypeScript service that:
- Accepts CSV upload (format: "amount,category" or "amount,type")
- Parses CSV and validates data
- Calls Midnight contract circuits with private data
- Returns proof artifacts (JSON with proof + verifiable claim)
- Persists mock filing records in an in-memory/session database for the Regulator Audit Inbox

**Req 2.2:** Proof artifact & Filing record must include:
- Proof data (cryptographic proof parameters)
- Claim statement (human-readable: "Spending ratio verified at 82%")
- Submitting Organization metadata (e.g. PayCorp Inc.)
- Timestamp & Submission ID
- Contract address + transaction hash (on Midnight)

**Req 2.3:** Error handling:
- Invalid CSV format → user-friendly error message
- Missing data fields → request clarification
- Network timeout → fallback gracefully (show message, don't crash)

---

## 4.3 Authentication & Dynamic Role System
**Req 3.1:** Authentication provider supporting:
- Session context (stored in client state/cookies)
- Roles: `fintech_officer` | `regulator_auditor` | `guest`
- Quick-login modal with preset buttons:
  - 🏢 "Login as Fintech Officer (PayCorp)"
  - 🏛️ "Login as Regulator (FinCEN Compliance)"
- Custom credential login form (Email + Password)

**Req 3.2:** Role-based navigation guard:
- Fintech Officers access `/dashboard` (CSV Upload & Circuit Execution)
- Regulators access `/verify` (Filing Inbox, Verification Engine & Audit Trail)
- Unauthenticated guests prompted with a login modal or redirected to Landing/Demo walkthrough.

---

## 4.4 Frontend / Website Architecture

**6-Page Professional Website with Role-Aware Layouts**

#### **Page 1: Landing / Home (`/`)**
- Hero section highlighting Dual-Stakeholder Privacy Architecture
- Dynamic persona CTA buttons: "Fintech Officer Portal" | "Regulator Audit Portal"
- Visual breakdown of privacy guarantees for both platforms and regulators
- Three visual value pillars:
  - 🔒 **Zero Data Exposure** — Raw transactions stay on fintech premises
  - 🏛️ **Auditor Verification** — Instant cryptographic audit without raw data requests
  - 🚀 **Midnight Powered** — Compact language zero-knowledge technology

#### **Page 2: How It Works (`/how-it-works`)**
- Interactive dual-perspective workflow diagram:
  - Left panel: Fintech Officer flow (Data → Circuit → Proof)
  - Right panel: Regulator flow (Filing Inbox → Verification → Certificate)
- Comparison table: Traditional Audit vs Midnight PVC Audit
- Explanation of all 3 Compact circuits

#### **Page 3: Fintech Compliance Portal / Dashboard (`/dashboard`)**
*Accessible when logged in as Fintech Officer*
- **Header Badge:** 🏢 Logged in as: *PayCorp Compliance Dept*
- **Step 1: Data Ingestion:** CSV dropzone, sample data loader, preview table
- **Step 2: Circuit Execution:** Real-time Midnight proof generation visualizer
- **Step 3: Proof Output & Dispatch:**
  - View proof artifacts (JSON viewer)
  - "Dispatch Filing to Regulator Portal" button (pushes directly into regulator inbox)
  - Copy/download proof tokens
- **Step 4: Submission History Table:** Log of past dispatches with timestamps and filing statuses

#### **Page 4: Regulator Audit & Verification Portal (`/verify`)**
*Accessible when logged in as Regulator / Auditor*
- **Header Badge:** 🏛️ Logged in as: *Regulatory Audit Division (FinCEN)*
- **Tab 1: Incoming Filing Inbox:**
  - Table of submitted filings from registered fintechs (e.g. PayCorp Inc., Apex Trading)
  - Status indicators (Pending Verification, Verified ✅, Fraud Risk ❌)
  - One-click "Audit & Verify on Midnight" button
- **Tab 2: Manual Proof Inspector:**
  - Raw JSON proof paste box for verifying off-chain/external proofs
  - Live Midnight indexer verification call
- **Tab 3: Compliance Certificate Generator:**
  - Download official PDF/Markdown audit certificate upon successful verification

#### **Page 5: Learn More / FAQ (`/learn-more`)**
- Collapsible Q&A catering to both regulatory officers and software engineers
- FAQ on trust model, Midnight network architecture, and ZK verification speed
- Technical deep dive into Compact circuits and disclosure mechanics

#### **Page 6: About & Project Metadata (`/about`)**
- Hackathon story, team details, architecture diagram
- Live Midnight network node links, source code links, disclaimer

---

## 4.5 Global Navigation & Role Header

- **Sticky Header:**
  - Logo + "Privacy-Verified Compliance"
  - Dynamic Nav items based on active role
  - **Persona Quick Switcher Badge**: 
    - Toggle button showing current role (`[🏢 Fintech Mode | Switch to 🏛️ Regulator]`)
    - "Logout / Login" button
- **Footer:**
  - Links, social icons, role status indicator, and hackathon legal disclaimer.
al: Twitter, GitHub, Discord links
    - Legal: Copyright + Hackathon disclaimer
  - Mobile: Single column, stacked

---

### 4.5 Visual Design System

**Color Palette:**
```
Primary:   #1e3a8a (Deep Blue)      — Trust, compliance, authority
Accent:    #10b981 (Emerald Green)  — Success, verified, action
Gray-50:   #f9fafb                   — Page backgrounds
Gray-100:  #f3f4f6                   — Card backgrounds, dividers
Gray-700:  #374151                   — Body text
Gray-900:  #111827                   — Headlines
Success:   #22c55e (Bright Green)   — Checkmarks, positive states
Error:     #ef4444 (Red)            — Warnings, errors
```

**Typography:**
- **Font Stack:** "Inter", "Geist", "-apple-system", system fonts (modern, clean)
- **Hero H1:** 3xl-4xl, bold, blue (#1e3a8a), 1.2 line-height
- **Section H2:** 2xl, bold, dark gray (#111827)
- **Section H3:** xl, semi-bold, dark gray
- **Body:** 16px base, line-height 1.6, gray-700
- **Labels/Small:** 14px, gray-600
- **Code/Proofs:** Monospace (SF Mono, Fira Code), small size, light background

**Component Library:**
- Buttons (Primary, Secondary, Tertiary) with hover/active/disabled states
- Card components (with shadow, border options)
- File upload dropzone (drag-drop enabled, visual feedback)
- Progress bar (animated, with percentage label)
- Status badge (✅ Verified, ⏳ Generating, ❌ Failed, ⚠️ Error)
- Alert box (info, success, warning, error styles)
- Modal/Dialog (for showing full proof JSON)
- Navbar (sticky, responsive with mobile menu)
- Footer (multi-column, responsive)
- Tabs/Toggles (for switching between views if needed)
- Breadcrumbs (if multi-step forms needed)

**Spacing & Layout:**
- Max content width: 1200px (containers centered)
- Section vertical padding: 60-80px
- Horizontal padding: 20px (mobile), 40px (tablet), 60px (desktop)
- Card gap: 20-24px
- Margin between sections: 80px-120px
- Generous whitespace (not cramped, builds trust)
- Component padding: 16px (small), 24px (medium), 32px (large)

**Responsive Design (Mobile-First):**
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- Touch-friendly buttons (min 48px height, 12px padding)
- Stack layout on mobile, grid on desktop (2-3 columns)
- Typography scales up on larger screens
- All pages work perfectly on phone, tablet, desktop

**Visual Clarity — No Crypto Jargon on Main Flow:**
- Never say "zero-knowledge proof" on Dashboard
- Use: "Verified", "Proven", "Cryptographically Confirmed"
- Technical terms hidden in FAQ/Learn More sections (with explanations)
- Tooltips for unfamiliar concepts (optional, hover-based)
- Visual progress indicators instead of status text

---

## 5. Non-Goals (Out of Scope)

- ❌ Building a production-ready compliance tool (this is a hackathon POC)
- ❌ External enterprise SSO integrations (SAML 2.0 / OAuth2 / Okta / WebAuthn hardware tokens) — session auth with preset demo accounts is used instead
- ❌ Persistent multi-tenant database infrastructure — local/session mock storage for regulator inbox dispatches is used for demo speed
- ❌ Regulatory approval or actual government regulator agency integrations
- ❌ Multiple data formats beyond CSV (JSON, Excel, etc.) — CSV only
- ❌ Mobile native app (web-only, responsive web design)
- ❌ Advanced circuit optimizations (correctness over gas efficiency)
- ❌ Production-ready documentation or enterprise SDKs
- ❌ Real sensitive financial data integration (sample synthetic financial data only)

---

## 6. Design Considerations

### Website Architecture
- **Framework:** Next.js 14+ (best for fast, professional sites)
- **Styling:** Tailwind CSS (rapid development, consistent design)
- **Routing:** File-based routing (pages directory)
- **Deployment:** Vercel (free tier, instant deploy, built for Next.js)
- **Performance:** Lighthouse score 85+ on mobile
- **Analytics:** Optional page tracking

### UI/UX Principles
- **Education First:** Landing and "How It Works" pages teach before demo
- **Trust Through Clarity:** Blue/green colors, clear status indicators, transparent process
- **Progressive Disclosure:** Home → Learn → Try Demo → Deep dive (FAQ)
- **One Clear Path to Demo:** But multiple educational paths available
- **Visual Feedback:** Progress bars, status badges, animations
- **Zero Jargon on Core Path:** Crypto terms only in FAQ/"Learn More"

### Wireframe Descriptions

**Landing Page Layout:**
```
┌─────────────────────────────────────┐
│ Navbar (sticky)                     │
├─────────────────────────────────────┤
│ Hero Section                        │
│ "Privacy-Verified Compliance"       │
│ Problem → Solution                  │
│ [Start Proving Button]              │
├─────────────────────────────────────┤
│ Three Value Pillars                 │
│ 🔒 Private | ✅ Verified | 🚀 Real │
├─────────────────────────────────────┤
│ Footer                              │
└─────────────────────────────────────┘
```

**Dashboard Layout:**
```
┌─────────────────────────────────────┐
│ Navbar                              │
├─────────────────────────────────────┤
│ Step 1: Upload Data                 │
│ ┌───────────────────────────────┐   │
│ │ Drag CSV or [Select File]     │   │
│ └───────────────────────────────┘   │
│ [Load Sample Data]                  │
├─────────────────────────────────────┤
│ Step 2: Progress (if generating)    │
│ [████░░░░] Spending Ratio           │
│ [░░░░░░░░░] Revenue Range           │
│ [░░░░░░░░░] Reserves                │
├─────────────────────────────────────┤
│ Step 3: Results                     │
│ ┌─────┐ ┌─────┐ ┌─────┐            │
│ │ ✅  │ │ ✅  │ │ ✅  │            │
│ │Spend│ │Revn.│ │Resv.│            │
│ └─────┘ └─────┘ └─────┘            │
├─────────────────────────────────────┤
│ Step 4: Next Steps                  │
│ [Share] [Verify] [Try Again]        │
├─────────────────────────────────────┤
│ Footer                              │
└─────────────────────────────────────┘
```

---

## 7. Technical Considerations

### Tech Stack
- **Smart Contracts:** Compact (Midnight's DSL)
- **Backend:** Node.js v22+ with TypeScript
- **Backend Framework:** Express.js or Next.js API routes
- **Frontend Framework:** Next.js 14+ with React
- **Styling:** Tailwind CSS + custom components
- **Deployment:** Vercel (frontend + backend)
- **Blockchain:** Midnight Network (preprod/mainnet)
- **Package Manager:** npm or yarn

### Compact Contract Structure
```compact
pragma language_version 0.23;

// Ledger (public on-chain state)
export ledger lastSpendingRatio: Opaque<"number">;
export ledger lastRevenueRange: Opaque<"string">;
export ledger lastReserveStatus: Opaque<"boolean">;

// Circuits (private computation → public verification)
export circuit proveSpendingRatio(...): [...] { ... }
export circuit proveRevenueRange(...): [...] { ... }
export circuit proveReserves(...): [...] { ... }
```

### Key Technical Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| Midnight network slow/down | Build video backup demo on July 16 |
| CSV parsing bugs | Strict validation + sample data + tests |
| Proof generation slow (>30sec) | Profile locally July 16, optimize early |
| Deployment fails mid-hackathon | Have local devnet fallback demo ready |
| Website crashes during demo | Test all pages thoroughly, Lighthouse check |
| Design looks amateur | Use Tailwind + design system for polish |
| UI complexity confuses judges | Keep Dashboard flow simple, test with friend |

### Dependencies
- Midnight SDK (comes with toolchain)
- Node.js v22+
- Docker (for local devnet)
- TypeScript 5+
- React 18+
- Next.js 14+
- Tailwind CSS 3+

---

## 8. Success Metrics

### Technical Success
- ✅ Smart contract compiles and deploys to Midnight network
- ✅ All three proof circuits work correctly
- ✅ Proof generation completes in <30 seconds per proof
- ✅ Backend API returns valid proofs
- ✅ CSV parsing handles valid and invalid data gracefully

### Website Quality
- ✅ All 6 pages render correctly
- ✅ Navigation works between all pages
- ✅ Mobile responsive (tested on actual phone)
- ✅ Lighthouse score 85+ (performance, accessibility, SEO)
- ✅ Fast load time (<3 seconds)
- ✅ Zero runtime crashes

### Demo Success
- ✅ Sample data demo works in <90 seconds
- ✅ Dashboard is polished and impressive
- ✅ Judges understand value without crypto jargon
- ✅ Website looks professional (not templated, not DIY)
- ✅ Backup video ready (just in case)

### Winning Factors
- ✅ **Wow Factor:** Professional website + working demo
- ✅ **Uniqueness:** Only team combining fintech + Midnight
- ✅ **Execution:** Code quality + design polish + stability
- ✅ **Relevance:** Solves real compliance problem
- ✅ **Platform Mastery:** Shows deep Midnight understanding

---

## 9. Open Questions

1. **Midnight mainnet availability:** Will Midnight mainnet be stable July 17-19? (Check Discord/docs)
2. **Proof generation latency:** How long do proofs typically take on Midnight? (Profile early)
3. **Best hosting for Midnight apps:** Is Vercel + Node backend optimal? (Research alternatives if needed)
4. **CSV size limits:** Should we cap CSV file size? (For demo: reasonable cap is fine)
5. **Proof verification:** Should regulators verify proofs independently, or single-direction sufficient?
6. **Gas/performance:** Are there circuit optimization considerations? (For hackathon: correctness > efficiency)

---

## 10. Implementation Roadmap (Time-Boxed)

**Key Principle:** Use AI agent (Claude) to generate 70% of boilerplate (components, pages, styling). You focus on 30% (logic, integration, testing).

### July 16 (Prep Day) — 8 Hours
**Goal:** Contract working + Design system ready + Component scaffold

- **Hours 0-1:** Midnight hello-world verification ✅ (already done)

- **Hours 1-3:** Compact contract (all three circuits)
  - Write `contracts/financial-proof.compact`
  - Compile locally
  - Quick test with TypeScript

- **Hours 3-4:** Backend scaffolding (ask Claude to generate)
  - Node.js + Express or Next.js API routes
  - POST /api/prove endpoint structure
  - CSV parser utility
  - Error handling

- **Hours 4-5:** Frontend project setup
  - Next.js create-next-app or React vite
  - Tailwind CSS configured
  - Directory structure set up
  - Design tokens/colors defined

- **Hours 5-6:** Component library scaffold (ask Claude)
  - Reusable Button, Card, Badge, ProgressBar components
  - Navbar, Footer components
  - Upload dropzone component
  - Layout wrapper components

- **Hours 6-7:** Page structure (ask Claude to generate)
  - Layout for all 6 pages (structure only, minimal content)
  - Navigation wiring (links between pages work)
  - Sample fintech data CSV prepared

- **Hours 7-8:** Record video backup demo
  - Simple screen recording showing manual proof flow
  - For safety (in case live deployment fails)

**Deliverable:** 
- ✅ Compiled Compact contract
- ✅ Backend API structure ready
- ✅ Frontend with component library + page routing
- ✅ Backup video ready

---

### July 17 (Hackathon Day 1) — 14 Hours
**Goal:** Dashboard functional + contract deployed to Midnight + Landing page done

- **Hours 8-10:** Finish backend integration
  - Wire up POST /api/prove to call Midnight contract
  - CSV parsing logic working
  - Error handling for bad CSVs
  - Test locally: CSV → proof generation → JSON response

- **Hours 10-12:** Deploy contract to Midnight preprod/mainnet
  - Deploy contract
  - Update API to use contract address
  - Test end-to-end (2-3 times locally)

- **Hours 12-14:** Dashboard page content
  - Upload step (drag-drop, file preview, sample data button)
  - Proof generation step (progress indicators)
  - Results step (three proof cards with details)
  - Next steps section

- **Hours 14-18:** Wire Dashboard to backend
  - Upload → POST /api/prove integration
  - Progress bar updates during generation
  - Results display proof data
  - Copy/Share buttons work
  - Sample data button pre-fills CSV
  - Test 5-10 times

- **Hours 18-22:** Landing page + navigation
  - Hero section (ask Claude for design)
  - Problem/solution sections
  - Three value pillars with icons
  - CTA buttons → dashboard
  - Navbar + footer with full nav
  - Style consistently

**Deliverable:** 
- ✅ Contract deployed to Midnight
- ✅ Dashboard fully working
- ✅ Landing page complete
- ✅ Navigation working between pages

---

### July 18 (Hackathon Day 2) — 14 Hours
**Goal:** Website complete + live on Vercel + pitch ready

- **Hours 22-24:** "How It Works" page
  - Problem explanation
  - Traditional approach (visual)
  - Midnight solution (animated flow)
  - Three proof types explained
  - Why it matters

- **Hours 24-26:** "Verify" page
  - Proof artifact paste box
  - Verify button logic
  - Results display (valid/invalid + claim)
  - Educational text

- **Hours 26-28:** "Learn More" + "About" pages
  - FAQ section (ask Claude to generate content)
  - Technical explainer
  - About page (hackathon context, team, links)

- **Hours 28-30:** Polish & styling
  - Colors, spacing, typography finalized
  - Mobile responsiveness tested
  - Hover states, animations, transitions
  - Error states styled
  - Lighthouse score check (aim 85+)

- **Hours 30-32:** Testing
  - Stress test dashboard (multiple uploads)
  - Test all page navigation
  - Mobile device testing
  - Fix broken links, styling issues
  - Performance check

- **Hours 32-34:** Deploy to Vercel
  - Set up Vercel project
  - Connect GitHub
  - Deploy live
  - Test live site from different networks
  - Record polished backup video

- **Hours 34-36:** Pitch materials
  - 1-page project summary
  - 5-10 slide deck (optional)
  - Practice 3-minute pitch
  - Prepare for judge questions

**Deliverable:** 
- ✅ Full website live on Vercel
- ✅ All 6 pages working perfectly
- ✅ Dashboard polished and fast
- ✅ Mobile responsive
- ✅ Pitch ready

---

### July 19 (Final Day) — 8 Hours
**Goal:** Demo + Win

- **Hours 36-38:** Final polish
  - Bug fixes (if any overnight issues)
  - Confirm live site working
  - Check proof generation speed

- **Hours 38-42:** Practice
  - Full pitch run-through (2-3 times)
  - Demo walkthrough practiced
  - Answer judge Q&A

- **Hours 42-48:** Hackathon
  - Demo presentation
  - Q&A with judges
  - Celebrate! 🎉

**Deliverable:** 
- ✅ Winning demo + website

---

## 11. Key Assumptions

1. **Midnight network stable** during hackathon (preprod/mainnet available)
2. **Compact compiler works** as documented (no major bugs)
3. **CSV parsing** in JavaScript is straightforward (it is)
4. **Proofs complete <30 seconds** per proof (verify this on July 16)
5. **Judges value polish + substance** (not just idea, but execution)
6. **Claude can generate 70% of website** (React components, pages, content, styling)
7. **Next.js + Tailwind + Vercel** can deploy professional site in 36 hours (proven by hackathons)
8. **You can balance polish with functionality** (Dashboard > Landing page priority)
9. **Design system + reusable components** keep dev efficient

---

## 12. Success Criteria Checklist

### Technical
- ✅ Smart contract compiles and deploys to Midnight
- ✅ All three proof circuits work correctly
- ✅ Backend API generates proofs end-to-end
- ✅ Proof generation <30 seconds per proof
- ✅ CSV parsing handles valid + invalid data
- ✅ Code pushed to GitHub with README

### Website & Design
- ✅ All 6 pages render correctly
- ✅ Navigation works between all pages
- ✅ Mobile responsive (tested on phone)
- ✅ Lighthouse 85+ score
- ✅ Live URL works on Vercel
- ✅ Professional design (not templated)

### Demo
- ✅ Sample data demo <90 seconds
- ✅ Dashboard polished + fast
- ✅ Zero crashes during demo
- ✅ Judges understand without jargon
- ✅ Backup video ready

### Pitch
- ✅ 3-min pitch: Problem → Solution → Why Midnight
- ✅ Smooth demo walkthrough
- ✅ Confident Q&A with judges
- ✅ Code repo well-organized

### Winning Factors
- ✅ Professional first impression
- ✅ Unique idea (fintech + Midnight only)
- ✅ Strong execution (code + design + demo)
- ✅ Real problem solved (not theoretical)
- ✅ Platform mastery demonstrated

---

## 13. Notes for AI Agent (Vibe Coding Strategy)

This PRD is designed for rapid website development with Claude/AI:

### Claude Should Generate (70% of Work)
1. **React components** — All UI (Button, Card, Badge, Upload, Navbar, Footer, etc.)
2. **Page templates** — Structure for all 6 pages
3. **Tailwind styling** — Design tokens, utility classes, responsive breakpoints
4. **Content** — FAQ answers, educational copy, button labels
5. **Utilities** — CSV parser, API handlers, TypeScript types
6. **Sample data** — Realistic fintech CSV

### You Should Do (30% of Work)
1. **Compact contract** — Write circuits (this is the novel part)
2. **Backend integration** — Proof generation API (Midnight SDK)
3. **Testing** — End-to-end, edge cases, performance
4. **Deployment** — Get live on Vercel, troubleshoot issues
5. **Polish decisions** — Colors, spacing, UX tweaks
6. **Demo & pitch** — Practice delivery, judge Q&A

### Collaboration Examples

**Ask Claude for pages:**
> "Generate all 6 pages for a Next.js app: Landing, HowItWorks, Dashboard, Verify, LearnMore, About. Use Tailwind CSS with this palette: primary=#1e3a8a, accent=#10b981. Include responsive Navbar and Footer on each page. Make it mobile-first."

**Ask Claude for components:**
> "Build a CSV upload dropzone component that shows file preview in a table, has 'Load Sample Data' button, includes error handling for bad CSVs. Export as React component."

**Ask Claude for content:**
> "Write 6 FAQ answers about zero-knowledge proofs, fintech compliance, and Midnight. Keep it non-technical but informative (200 words each). Format as Q&A pairs."

**Ask Claude for styling:**
> "Create Tailwind CSS design system with colors (primary, accent, gray scale), typography (headings, body, code), spacing scale, and button variants. Export as config or utility classes."

### Development Workflow
1. **Request** — Describe what you need
2. **Claude generates** — Complete code + styling
3. **You review** — Check it works
4. **Iterate** — Give feedback, Claude refines
5. **Deploy** — Test live, push to production

### Speed Tips
- Be specific ("Dashboard page" not "a page")
- Provide design once (colors, fonts), Claude keeps consistent
- Ask for multiple components at once
- Have Claude generate 80%, you customize 20%

---

## 14. Site Map (Quick Reference)

```
Privacy-Verified Compliance Website
│
├── / (Landing / Home)
│   ├── Hero + Problem/Solution
│   ├── Three Value Pillars
│   └── CTA: "Start Proving"
│
├── /how-it-works
│   ├── Problem Explanation
│   ├── Traditional Approach (why it fails)
│   ├── Midnight Solution (animated)
│   ├── Three Proof Types Explained
│   └── CTA: "Try the Demo"
│
├── /dashboard (CORE DEMO)
│   ├── Step 1: Upload CSV
│   ├── Step 2: Generate Proofs (progress)
│   ├── Step 3: Results (3 proof cards)
│   └── Step 4: Next Steps
│
├── /verify
│   ├── Paste proof artifact
│   └── Display verification results
│
├── /learn-more
│   ├── FAQ Section
│   └── Technical Deep Dive
│
└── /about
    ├── Hackathon Context
    ├── Team Info
    └── Links (GitHub, Midnight, Discord)

(Global: Sticky Navbar + Footer on all pages)
```

---

## End of Document

**Document Version:** 2.0 (Fully Updated - Multi-Page Website)  
**Last Updated:** July 15, 2026  
**Status:** Ready for Implementation  

**Confidence Level:** HIGH  
✅ Scoped for 48-hour execution  
✅ Three proofs + six pages included  
✅ Live Midnight deployment planned  
✅ Fintech compliance angle clear  
✅ Professional website design  
✅ AI-friendly (70% Claude-generated)  
✅ Success criteria measurable  

**Ready to build!** 🚀