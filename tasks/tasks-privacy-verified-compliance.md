# Task List: Privacy-Verified Compliance (PVC)

## Relevant Files

- `contracts/financial-proof.compact` - Midnight Compact smart contract containing `proveSpendingRatio`, `proveRevenueRange`, `proveReserves` circuits and public ledger state.
- `contracts/index.ts` - TypeScript binding exposing `CompiledFinancialProofContract` and ZK compiled assets.
- `src/types/auth.ts` - Type definitions for user roles (`fintech_officer`, `regulator_auditor`), auth sessions, and filings.
- `src/context/AuthContext.tsx` - Auth context provider with persona switcher context and preset account logins.
- `src/services/csvParser.ts` - CSV parsing and validation utility for financial transaction data.
- `src/services/proofService.ts` - Bridge to Midnight SDK for invoking Compact circuits and generating cryptographic proof artifacts.
- `src/services/filingStore.ts` - Shared filing registry service tracking dispatches sent from Fintech Officers to the Regulator Audit Inbox.
- `src/components/layout/Navbar.tsx` - Sticky navigation header featuring active role badge and Quick Switcher dropdown.
- `src/components/layout/Footer.tsx` - Responsive footer with project links, role status, and hackathon disclaimer.
- `src/components/auth/LoginModal.tsx` - Role selection & credential login modal with 1-click preset account switchers.
- `src/components/dashboard/CsvDropzone.tsx` - Drag-and-drop CSV file uploader and pre-loaded sample dataset button.
- `src/components/dashboard/ProofProgress.tsx` - Animated proof generation progress indicators.
- `src/components/dashboard/ProofResultCard.tsx` - Proof result card with claim statement, Midnight block hash, and JSON viewer.
- `src/components/regulator/FilingInbox.tsx` - Regulatory inbox table displaying incoming compliance dispatches from fintech platforms.
- `src/components/regulator/ProofInspector.tsx` - Off-chain proof inspector and live Midnight indexer verification interface.
- `src/app/page.tsx` - Landing Page (`/`) introducing dual-stakeholder privacy model.
- `src/app/how-it-works/page.tsx` - Interactive educational breakdown (`/how-it-works`) comparing traditional audit vs Midnight PVC.
- `src/app/dashboard/page.tsx` - Fintech Compliance Officer Portal (`/dashboard`).
- `src/app/verify/page.tsx` - Regulator Verification & Audit Portal (`/verify`).
- `src/app/learn-more/page.tsx` - FAQ & Technical Deep Dive page (`/learn-more`).
- `src/app/about/page.tsx` - Hackathon project details, team info, and Midnight node links (`/about`).
- `src/app/login/page.tsx` - Dedicated Auth & Persona Selection Page (`/login`).
- `src/test/contract.test.ts` - Unit & integration tests for Compact circuits and contract interaction.

### Notes

- Smart contract compilation relies on `compact compile contracts/financial-proof.compact contracts/managed/financial-proof`.
- Midnight SDK configuration and provider initialization use patterns verified in `example-hello-world`.
- Always update tasks in this file by changing `- [ ]` to `- [x]` as sub-tasks are completed.

## Instructions for Completing Tasks

**IMPORTANT:** As you complete each task, you must check it off in this markdown file by changing `- [ ]` to `- [x]`. This helps track progress and ensures you don't skip any steps.

Example:
- `- [ ] 1.1 Read file` → `- [x] 1.1 Read file` (after completing)

Update the file after completing each sub-task, not just after completing an entire parent task.

## Tasks

- [x] 0.0 Create feature branch
  - [x] 0.1 Create and checkout a new branch for this feature (`git checkout -b feature/privacy-verified-compliance`)

- [x] 1.0 Build & Compile Compact Privacy Contract (`financial-proof.compact`)
  - [x] 1.1 Write `contracts/financial-proof.compact` with circuits `proveSpendingRatio`, `proveRevenueRange`, `proveReserves`
  - [x] 1.2 Compile Compact contract ZK assets (`compact compile`) to `contracts/managed/financial-proof`
  - [x] 1.3 Create `contracts/index.ts` to export `CompiledFinancialProofContract` and ledger types
  - [x] 1.4 Write unit tests in `src/test/contract.test.ts` to verify circuit execution logic

- [x] 2.0 Setup Backend Proof Generation & Regulator Filing Dispatch Service
  - [x] 2.1 Write `src/services/csvParser.ts` for financial CSV parsing, row validation, and category totals calculation
  - [x] 2.2 Write `src/services/proofService.ts` to connect to Midnight SDK providers and execute ZK circuits
  - [x] 2.3 Write `src/services/filingStore.ts` to manage in-memory/session dispatches sent to the Regulator Audit Inbox
  - [x] 2.4 Create API route handlers (`/api/prove`, `/api/filings`) for frontend interaction

- [x] 3.0 Implement Dynamic Role-Based Authentication & Session Provider
  - [x] 3.1 Create `src/types/auth.ts` defining user roles (`fintech_officer`, `regulator_auditor`), session models, and filing types
  - [x] 3.2 Implement `src/context/AuthContext.tsx` for managing current user state, preset single-click role switching, and logout
  - [x] 3.3 Build `src/components/auth/LoginModal.tsx` supporting preset accounts (PayCorp Officer & FinCEN Regulator)

- [x] 4.0 Build Frontend Design System, Global Navigation & Page Structure
  - [x] 4.1 Define global CSS styling tokens (Primary `#1e3a8a`, Accent `#10b981`, Gray scale) and typography
  - [x] 4.2 Build sticky `Navbar` component with active role badge and persona Quick Switcher
  - [x] 4.3 Build responsive `Footer` component with status indicator and Midnight links
  - [x] 4.4 Build reusable UI component library (Buttons, Cards, Badges, Modals, ProgressBars, JSON syntax highlighter)

- [x] 5.0 Implement Fintech Compliance Officer Dashboard & Regulator Audit Portal
  - [x] 5.1 Implement Fintech Officer Dashboard (`/dashboard`) with CSV Upload dropzone, sample data button, live circuit progress, and Filing Dispatch action
  - [x] 5.2 Implement Regulator Audit Portal (`/verify`) with Filing Inbox, live Midnight indexer proof validator, manual JSON inspector, and certificate export
  - [x] 5.3 Implement Landing Page (`/`), How It Works (`/how-it-works`), Learn More FAQ (`/learn-more`), and About (`/about`) pages

- [x] 6.0 End-to-End Integration, Midnight Network Testing & Deployment Polish
  - [x] 6.1 Test end-to-end workflow (Login as Fintech Officer → Upload CSV → Generate Proofs → Dispatch → Switch to Regulator → Audit & Verify)
  - [x] 6.2 Run verification tests against Midnight test environment / Vitest unit test suite
  - [x] 6.3 Perform accessibility, mobile responsiveness, and build validation polish checks
