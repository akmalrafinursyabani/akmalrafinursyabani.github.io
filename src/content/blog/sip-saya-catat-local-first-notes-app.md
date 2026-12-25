---
title: "Building & Testing a Local-First Notes App From Scratch (Sip Saya Catat)"
description: "What I built across Kotlin, Jetpack Compose, Express API, React Web, and QA Automation — working alongside Antigravity as my AI engineering partner."
pubDate: 2026-12-24T16:30:00+07:00
category: "Project Journal"
tags: ["Android", "Kotlin", "Jetpack Compose", "QA Automation", "Spec-Driven"]
heroImage: "/images/blog/sip-saya-catat/hero-placeholder.svg"
heroImageAlt: "[Image 1] Sip Saya Catat v0.1.0-mvp — Local-first Android notes app mockup showing Notes list and rich-text editor"
draft: false
---

> **Draft note for rewriting:** Every section below mirrors your 7-slide **Sip Saya Catat (`v0.1.0-mvp`)** journal. Feel free to rewrite any paragraph in your own voice, and replace the placeholder SVGs in `public/images/blog/sip-saya-catat/` with your real app screenshots or mockups.

## Why I Built Sip Saya Catat

Most tutorial projects stop at a single-screen CRUD app with happy-path unit tests. With **Sip Saya Catat (`v0.1.0-mvp`)**, I wanted to experience what it actually takes to design, build, sync, and test a real local-first mobile product end-to-end — working alongside **Antigravity** as my AI engineering partner.

At a glance, the project spans:
- **4 Repositories (Spec-Driven Triad):** Android App, Backend API, Web Dashboard, and a dedicated Docs repository.
- **111 Automated Tests:** Running on every PR across JUnit, Compose UI, Supertest, Vitest, and Playwright E2E.
- **5 Real-Device Bugs Caught:** Every defect discovered on physical hardware was documented and locked down with an automated regression test.

---

## 02 · Spec-Driven First, Code Second

Before opening Android Studio, I wrote a clear **Single Source of Truth** in the Docs repo and tracked every feature strictly **1-issue-per-PR** on GitHub Projects:

- `requirements.md` — User stories, MoSCoW scope prioritization, and WCAG AA UX rules.
- `designs.md` — Clean Architecture layers, Room DAO design, and CI quality gates.
- `api-contract.yaml` — OpenAPI 3.0.3 schema covering Auth, Notes CRUD, and Last-Write-Wins (LWW) Delta Sync.

### The Three-Platform Stack
1. **Android App (Primary Showcase):** Kotlin, Jetpack Compose, Material 3, Room SQLite, Retrofit, Moshi, and DataStore.
2. **Backend API (REST & Sync):** Node.js (ESM), Express 5, Prisma ORM, SQLite, Zod v4, bcrypt, and JWT.
3. **Web Dashboard (Companion Client):** React 19, Vite 6, and Tailwind CSS v4 with responsive Desktop + Mobile layouts.

![[Image 2] Spec-Driven Architecture showing Android App, Backend API, and Web Dashboard syncing via a shared Structured JSON Block contract](/images/blog/sip-saya-catat/02-architecture-placeholder.svg)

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

- **Offline-First Guest Mode:** Users can start writing immediately with zero login barrier. Local **Room DB** is always the Single Source of Truth; signing in later automatically uploads and syncs existing notes.
- **Calm & Accessible Design:** Soft Green WCAG 2.1 AA palette (Light & Dark modes), `48dp` / `44px` minimum touch targets, and natural bilingual **EN / ID** copy free of stiff tech jargon.
- **2-Second Animated Delete Guard *(born from `BUG-005`)*:** Both Android (Compose `Animatable`) and Web (CSS `clip-path`) lock the Delete confirmation button for 2 seconds with a smooth left-to-right fill. One accidental tap never wipes a note, while **Cancel / Esc / Back** stay immediately responsive.

![2-second animated Delete Guard demo — clicking the left trash icon opens the modal and smoothly fills the Delete button left-to-right in red over 2 seconds before enabling confirmation](/images/blog/sip-saya-catat/03-delete-guard-demo.gif)

---

## 04 · Two Sneaky Bugs Real-Device Testing Caught

Unit tests looked green, yet plugging in a real Android phone surfaced cross-runtime edge cases that no tutorial warns you about.

### `BUG-001` (Critical / P0) — Missing `null` Fields on the Wire
- **What broke:** Moshi omits `null` fields during JSON serialization by default, so the Express Zod schema rejected the very first login sync payload with `400 VALIDATION_ERROR`.
- **The fix:** Enabled `.withNullSerialization()` so `"lastSyncedAt": null` is serialized explicitly on first sync, and locked it down with a dedicated **Wire-JSON regression test**.

```kotlin
// Before: Moshi dropped lastSyncedAt when null → 400 VALIDATION_ERROR
// After: Preserve explicit nulls on the wire for strict OpenAPI/Zod contracts
val adapter = moshi.adapter(SyncRequestDto::class.java).serializeNulls()
```

### `BUG-002` (Critical / P0) — Microseconds vs. Milliseconds Drift
- **What broke:** Android's `Instant.now()` emitted 6-digit fractional seconds (`...123456Z`) while Node.js returned 3 digits (`...123Z`). That tiny precision mismatch made already-synced notes appear "newer" locally and linger after sign-out.
- **The fix:** Normalized timestamps to `ChronoUnit.MILLIS` on Android, cleared cached `SYNCED` notes on sign-out, and added a **Sync Repository regression test**.

![[Image 4] Real-device debugging notes comparing Moshi null serialization and timestamp precision between Android and Node.js](/images/blog/sip-saya-catat/04-debugging-placeholder.svg)

> Every bug caught during manual real-device testing was documented and locked down with an automated regression test.

---

## 05 · Testing Isn't Just "Clicking Around"

After shipping the MVP, I practiced structured QA engineering first — turning product risks into traceable documentation before writing E2E automation:

1. **QA Test Plan (`qa/test-plan.md`):** Defined test scope, Test Pyramid layers, high-risk regression areas (IME typing, sync timestamp drift, destructive flows), and strict CI entry/exit gates.
2. **18 Traceable Test Cases (`TC-001 → TC-018`):** Every automated check maps back to a documented scenario covering 5 core QA techniques: **Positive**, **Negative**, **Boundary** (`7 vs 8 chars`, `2s` delete guard), **Security (IDOR)**, and **Regression**.
3. **5 Real Bug Reports (`BUG-001 → BUG-005`):** Documented real Sprint 1–2 defects with Severity vs. Priority, reproducible steps, root cause analysis, and linked regression tests.

Writing clear test cases first made Playwright E2E automation dramatically faster — zero guesswork on what to assert.

---

## 06 · 111 Automated Tests Running on Every PR

A balanced **Test Pyramid** keeps PR feedback fast while still catching real browser and cross-platform layout regressions:

| Layer | Count | What It Verifies |
| :--- | :--- | :--- |
| **Playwright E2E** (Desktop + Mobile `390×844`) | **8** | Page Object Model, bounding-box paste checks (`BUG-004`), 2s delete guard, and uploaded CI HTML reports |
| **API Integration & Contract Tests** | **17** | Vitest + Supertest on isolated SQLite — Auth, Notes CRUD, IDOR isolation, and atomic LWW sync |
| **Unit & Component Tests** (`58 Android + 28 Web`) | **86** | Pure-Kotlin rich-text engine, ViewModels, Compose UI tests, Moshi wire tests, and Web block helpers |

### GitHub Actions CI / CD (All Checks Green on Merge)
- Android `ktlint` + Lint + Unit/UI Tests
- API ESLint + Supertest Suite
- Web Unit Tests + Playwright E2E
- Automated Android APK Release (`v0.1.0-mvp`)

---

## 07 · What Stuck With Me Most

Touching backend, web, and QA gave me a much clearer picture of how Android apps actually fit into a full engineering team — from strict OpenAPI contracts to why backward compatibility and idempotency matter on mobile.

- **What's next for me:** Slowing down and going deeper on core Android craft & testing — one focused piece at a time.
- **Question for fellow mobile devs:** Do you write your own E2E & QA docs, or leave it to a QA team? I'm always curious how other teams handle quality & testing — feel free to reach out on [LinkedIn](https://www.linkedin.com/in/akmalrafi) or via the [contact form](/#contact)!

### Explore the Project
- **Docs, Architecture & QA Artifacts:** [github.com/akmalrafinursyabani/sip-saya-catat-docs ↗](https://github.com/akmalrafinursyabani/sip-saya-catat-docs)
- **GitHub Profile & Repositories:** [github.com/akmalrafinursyabani ↗](https://github.com/akmalrafinursyabani)
