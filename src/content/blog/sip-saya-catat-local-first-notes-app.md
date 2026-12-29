---
title: "Building & Testing a Local-First Notes App From Scratch (Sip Saya Catat)"
description: "How I designed, built, and tested a local-first Android notes app (Sip Saya Catat v0.1.0-mvp) using Spec-Driven Development, Kotlin, Jetpack Compose, Express API, React Web, and 85+ automated QA tests."
pubDate: 2026-12-24T16:30:00+07:00
updatedDate: 2026-12-29T10:36:00+07:00
category: "Project Journal"
tags: ["Android", "Kotlin", "Jetpack Compose", "Spec-Driven", "QA Engineering"]
heroImage: "/images/blog/sip-saya-catat/hero-placeholder.svg"
heroImageAlt: "Sip Saya Catat v0.1.0-mvp hero banner showing the React web app on a laptop and the Kotlin Jetpack Compose Android app on a smartphone alongside Kotlin, Compose, React, and Node.js icons"
draft: false
---

## Why I Built Sip Saya Catat

Most tutorial projects stop at a single-screen CRUD app with a handful of happy-path tests. With **Sip Saya Catat (`v0.1.0-mvp`)**, I wanted to experience what it actually takes to design, build, sync, and verify a local-first mobile product end-to-end — working alongside **Antigravity** as my AI engineering partner.

<div class="prose-cards-wrap">
  <div class="prose-cards-hint" aria-hidden="true">Swipe to explore →</div>
  <div class="prose-cards">
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>
        </span>
        <span class="prose-card-tag">Triad + Docs</span>
      </div>
      <div class="prose-card-stat">4 Repos</div>
      <h4>Spec-Driven Architecture</h4>
      <p>Separate Android, Express API, React Web, and Docs repositories aligned by one shared contract.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
        </span>
        <span class="prose-card-tag">CI Green</span>
      </div>
      <div class="prose-card-stat">85+</div>
      <h4>Automated Tests</h4>
      <p>Unit, Compose UI, Supertest API, Vitest, and Playwright E2E checks running on every pull request.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon prose-card-icon--sky" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>
        </span>
        <span class="prose-card-tag">Hardware QA</span>
      </div>
      <div class="prose-card-stat">5 Bugs</div>
      <h4>Caught on Real Devices</h4>
      <p>Every defect surfaced during physical-device testing was documented and locked with a regression test.</p>
    </div>
  </div>
</div>

---

## 02 · Spec-Driven First, Code Second

Before opening Android Studio, I built a **Single Source of Truth** inside a dedicated Docs repository and tracked every slice strictly **1-issue-per-PR** on GitHub Projects.

<div class="prose-cards-wrap">
  <div class="prose-cards-hint" aria-hidden="true">Swipe to explore →</div>
  <div class="prose-cards">
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
        </span>
        <span class="prose-card-tag">Scope</span>
      </div>
      <h4>requirements.md</h4>
      <p>User stories, MoSCoW prioritization, and WCAG 2.1 AA accessibility rules locked before writing code.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
        </span>
        <span class="prose-card-tag">Blueprint</span>
      </div>
      <h4>designs.md</h4>
      <p>Clean Architecture boundaries, Room DAO schema, state flows, and CI merge gates across repos.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon prose-card-icon--sky" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        </span>
        <span class="prose-card-tag">OpenAPI 3.0.3</span>
      </div>
      <h4>api-contract.yaml</h4>
      <p>Strict request/response contract for Auth, Notes CRUD, and Last-Write-Wins (LWW) delta sync.</p>
    </div>
  </div>
</div>

### What Spec-Driven Development Taught Me

Practicing **Spec-Driven Development (SDD)** completely changed how I approach building multi-platform apps. Instead of jumping straight into UI screens and discovering mismatched JSON fields halfway through a sprint, writing the spec first forced me to resolve edge cases—like guest-to-signed-in migration, offline conflict handling, and empty states—while changes were still cheap text edits.

It also dramatically improved how I collaborated with an AI engineering partner. When you hand an AI vague prompts, you get inconsistent code; when every pull request references an explicit `requirements.md` story and `api-contract.yaml` schema, both human and AI stay aligned on the exact same architecture, naming, and acceptance criteria.

### The Three-Platform Stack

<div class="prose-cards-wrap">
  <div class="prose-cards-hint" aria-hidden="true">Swipe to explore →</div>
  <div class="prose-cards">
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
        </span>
        <span class="prose-card-tag">Primary</span>
      </div>
      <h4>Android App</h4>
      <p>Kotlin, Jetpack Compose, Material 3, Room SQLite, Retrofit, Moshi, and DataStore.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon prose-card-icon--sky" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>
        </span>
        <span class="prose-card-tag">REST &amp; Sync</span>
      </div>
      <h4>Backend API</h4>
      <p>Node.js (ESM), Express 5, Prisma ORM, SQLite, Zod v4 validation, bcrypt, and JWT auth.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon prose-card-icon--sky" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
        </span>
        <span class="prose-card-tag">Companion</span>
      </div>
      <h4>Web Dashboard</h4>
      <p>React 19, Vite 6, and Tailwind CSS v4 supporting responsive desktop and mobile layouts.</p>
    </div>
  </div>
</div>

![System architecture diagram showing the Kotlin Android App with Room and Compose UI and the React Web App syncing with the Node.js Express Prisma API via Last-Write-Wins REST JSON](/images/blog/sip-saya-catat/02-architecture-placeholder.svg)

### One Shared Data Contract Across All Platforms

To keep rich text formatting 100% lossless between Android and Web without ever storing raw HTML, all three layers share one validated **Structured JSON Block** contract:

```json
{
  "id": "block-01",
  "type": "bullet_list",
  "spans": [
    { "text": "Beras 10kg", "styles": ["bold"] }
  ]
}
```

---

## 03 · Small UX Details That Actually Matter

A notes app should feel calm and trustworthy — not force a login wall before your first thought or punish a single accidental tap.

<div class="prose-cards-wrap">
  <div class="prose-cards-hint" aria-hidden="true">Swipe to explore →</div>
  <div class="prose-cards">
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/></svg>
        </span>
        <span class="prose-card-tag">Local-First</span>
      </div>
      <h4>Offline-First Guest Mode</h4>
      <p>Start writing immediately with zero login wall. Local Room DB stays the source of truth and auto-syncs once you sign in.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94"/><path d="M9.69 8h11.48"/><path d="m7.38 12 5.74-9.94"/><path d="M9.69 16 3.95 6.06"/><path d="M14.31 16H2.83"/><path d="m16.62 12-5.74 9.94"/></svg>
        </span>
        <span class="prose-card-tag">WCAG 2.1 AA</span>
      </div>
      <h4>Calm &amp; Accessible</h4>
      <p>Soft Green Light &amp; Dark themes, 48dp / 44px touch targets, and natural bilingual EN / ID copy without stiff jargon.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon prose-card-icon--sky" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
        </span>
        <span class="prose-card-tag">From BUG-005</span>
      </div>
      <h4>2-Second Delete Guard</h4>
      <p>Locks Delete for 2s with a smooth left-to-right red fill across Compose Animatable and CSS clip-path, while Cancel/Esc stay instant.</p>
    </div>
  </div>
</div>

![Animated demonstration of the 2-second Delete Guard in Sip Saya Catat: clicking the trash icon on the left opens the confirmation modal, smoothly fills the Delete button in red from left to right over 2 seconds, and then unlocks the button](/images/blog/sip-saya-catat/03-delete-guard-demo.gif)

---

## 04 · Two Sneaky Bugs Real-Device Testing Caught

Unit tests looked green, yet plugging in a real Android phone surfaced cross-runtime edge cases that no tutorial warns you about.

<div class="prose-cards-wrap">
  <div class="prose-cards-hint" aria-hidden="true">Swipe to explore →</div>
  <div class="prose-cards prose-cards--2col">
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
        </span>
        <span class="prose-card-tag">BUG-001 · Critical</span>
      </div>
      <h4>Missing nulls on the wire</h4>
      <p>Moshi omits <code>null</code> fields by default, so Express Zod rejected first-login sync with <code>400 VALIDATION_ERROR</code>. Fixed by enabling explicit null serialization and locking it with a wire-JSON test.</p>
      <div class="prose-card-meta">Fix: .withNullSerialization()</div>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon prose-card-icon--sky" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </span>
        <span class="prose-card-tag">BUG-002 · Critical</span>
      </div>
      <h4>Microseconds vs. Milliseconds drift</h4>
      <p>Android's <code>Instant.now()</code> emitted 6 decimal digits while Node.js returned 3 — making synced notes look "newer" locally and linger after sign-out. Fixed via millisecond truncation and clearing synced cache on sign-out.</p>
      <div class="prose-card-meta">Fix: ChronoUnit.MILLIS + Sign-out cleanup</div>
    </div>
  </div>
</div>

```kotlin
// BUG-001 fix: Preserve explicit nulls on the wire for strict OpenAPI/Zod contracts
val adapter = moshi.adapter(SyncRequestDto::class.java).serializeNulls()
```

<!-- Image 4 temporarily hidden
![Real-device debugging notes comparing Moshi null serialization and timestamp precision between Android and Node.js](/images/blog/sip-saya-catat/04-debugging-placeholder.svg)
-->

> Every bug caught during manual real-device testing was documented and locked down with an automated regression test.

---

## 05 · Testing Isn't Just "Clicking Around"

After shipping the MVP, I practiced structured QA engineering first — turning real product risks into traceable documentation before writing a single line of E2E automation.

<div class="prose-cards-wrap">
  <div class="prose-cards-hint" aria-hidden="true">Swipe to explore →</div>
  <div class="prose-cards">
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>
        </span>
        <span class="prose-card-tag">qa/test-plan.md</span>
      </div>
      <h4>QA Test Plan</h4>
      <p>Defined scope, Test Pyramid layers, high-risk areas (IME typing, sync drift, destructive flows), and strict CI entry/exit gates.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5"/><path d="m9 11 3 3L22 4"/></svg>
        </span>
        <span class="prose-card-tag">TC-001 → TC-018</span>
      </div>
      <h4>18 Traceable Test Cases</h4>
      <p>Mapped every check across Positive, Negative, Boundary (7 vs 8 chars · 2s lock), Security (IDOR), and Regression techniques.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon prose-card-icon--sky" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M12 18v-4"/><path d="M12 10h.01"/></svg>
        </span>
        <span class="prose-card-tag">BUG-001 → BUG-005</span>
      </div>
      <h4>5 Real Bug Reports</h4>
      <p>Logged real Sprint 1–2 defects with Severity vs. Priority triage, step-by-step repro, root cause, and linked regression tests.</p>
    </div>
  </div>
</div>

### What QA Engineering Taught Me

Before this project, my instinct as a developer was to verify my own happy path and move on. Putting on a **QA Engineer** hat flipped that habit completely. I learned to think deliberately about *how real users and runtimes break assumptions* — testing exact boundary edges (like a 7-character vs. 8-character password or clicking Delete at 1.5s vs. 2.1s), verifying that User A can never access User B's notes (**IDOR security isolation**), and separating **Severity** (how badly something breaks) from **Priority** (how urgently it blocks a release).

Most importantly, writing structured test cases *before* automating made Playwright E2E dramatically faster — there was zero guesswork about what to assert, and every real-device bug became a permanent guardrail in CI.

---

## 06 · 85+ Automated Tests Running on Every PR

A balanced **Test Pyramid** keeps PR feedback fast while still catching real browser and cross-platform layout regressions:

| Layer | Count | What It Verifies |
| :--- | :--- | :--- |
| **Playwright E2E** (Desktop + Mobile `390×844`) | **8** | Page Object Model, bounding-box paste checks (`BUG-004`), 2s delete guard, and uploaded CI HTML reports |
| **API Integration & Contract Tests** | **17** | Vitest + Supertest on isolated SQLite — Auth, Notes CRUD, IDOR isolation, and atomic LWW sync |
| **Unit & Component Tests** (`58 Android + 28 Web`) | **86** | Pure-Kotlin rich-text engine, ViewModels, Compose UI tests, Moshi wire tests, and Web block helpers |

### GitHub Actions CI / CD

<div class="prose-cards-wrap">
  <div class="prose-cards-hint" aria-hidden="true">Swipe to explore →</div>
  <div class="prose-cards prose-cards--2col">
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </span>
        <span class="prose-card-tag">Android CI</span>
      </div>
      <h4>ktlint + Lint + Automated Release</h4>
      <p>Runs formatting checks, Android Lint, 58 unit &amp; Compose UI tests, and builds the signed <code>v0.1.0-mvp</code> APK automatically.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon prose-card-icon--sky" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>
        </span>
        <span class="prose-card-tag">API &amp; Web CI</span>
      </div>
      <h4>ESLint + Supertest + Playwright E2E</h4>
      <p>Verifies isolated SQLite contract tests, 28 web unit tests, and desktop/mobile Playwright flows with uploaded HTML reports.</p>
    </div>
  </div>
</div>

---

## 07 · What Stuck With Me Most

Touching backend, web, and QA gave me a much clearer picture of how Android apps actually fit into a full engineering team — from strict OpenAPI contracts to why backward compatibility and idempotency matter on mobile.

Right now, I'm slowing down and going deeper on core Android craft & testing — one focused piece at a time. If you're a mobile developer, do you write your own E2E and QA documentation, or leave it to a dedicated QA team? I'd love to hear how your team handles quality — reach out anytime on [LinkedIn](https://www.linkedin.com/in/akmalrafi) or through the [contact form](/#contact).

### Explore the Project

<div class="prose-cards-wrap">
  <div class="prose-cards-hint" aria-hidden="true">Swipe to explore →</div>
  <div class="prose-cards prose-cards--2col">
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>
        </span>
        <span class="prose-card-tag">Docs &amp; QA</span>
      </div>
      <h4>Specs, Architecture &amp; QA Artifacts</h4>
      <p>Read the full requirements, OpenAPI contract, test plan, and bug reports on <a href="https://github.com/akmalrafinursyabani/sip-saya-catat-docs" target="_blank" rel="noopener noreferrer">sip-saya-catat-docs ↗</a>.</p>
    </div>
    <div class="prose-card">
      <div class="prose-card-top">
        <span class="prose-card-icon prose-card-icon--sky" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
        </span>
        <span class="prose-card-tag">Repositories</span>
      </div>
      <h4>All 4 Project Repositories</h4>
      <p>Browse the Android, Express API, React Web, and release builds on <a href="https://github.com/akmalrafinursyabani" target="_blank" rel="noopener noreferrer">github.com/akmalrafinursyabani ↗</a>.</p>
    </div>
  </div>
</div>
