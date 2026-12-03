---
title: "Designing Accessible Material 3 Themes in Jetpack Compose"
description: "How tonal surface roles, soft green color tokens, and WCAG-first contrast make Android apps calmer to read and easier to scale."
pubDate: 2026-12-03T09:30:00+07:00
category: "Jetpack Compose"
tags: ["Material 3", "Accessibility", "Kotlin", "Jetpack Compose"]
heroImage: "/images/blog/compose-m3.svg"
heroImageAlt: "Material 3 soft green tonal surface palette and mobile UI layout preview"
draft: false
---

When building Android apps with Jetpack Compose, it is tempting to hardcode hex colors directly inside composables. Early on, that feels fast — until dark mode, accessibility audits, or a brand refresh arrives.

Material 3 solves this by shifting our thinking from **fixed colors** to **semantic tonal roles**.

## Start with Semantic Roles, Not Raw Colors

Instead of thinking "light gray background" or "dark green button", Material 3 pairs every surface with a guaranteed high-contrast foreground token:

- `primary` paired with `onPrimary` for primary actions and key calls to action.
- `primaryContainer` paired with `onPrimaryContainer` for tonal buttons, status pills, and selected chips.
- `surface` and `surfaceContainerLow` paired with `onSurface` and `onSurfaceVariant` for readable content hierarchy.

```kotlin
private val SoftGreenLightScheme = lightColorScheme(
    primary = Color(0xFF1F4E35),
    onPrimary = Color(0xFFFFFFFF),
    primaryContainer = Color(0xFFCEEBD6),
    onPrimaryContainer = Color(0xFF0B2E1B),
    surface = Color(0xFFF6F9F6),
    onSurface = Color(0xFF141C16),
    onSurfaceVariant = Color(0xFF3E4C42),
)
```

## Why Soft Green Works So Well for Daily Tools

A muted, soft-green palette creates a calm visual canvas without sacrificing legibility. By keeping the primary accent deep enough for **WCAG AAA contrast** in light mode and shifting to a gentle mint (`#9BD6B0`) in dark mode, users can read comfortably across bright outdoor screens and low-light environments.

> Accessibility is not an extra layer at the end of a sprint — it is the baseline that makes interfaces clearer for everyone.

## Practical Checklist Before Shipping

1. Verify every text-on-surface pair reaches at least **4.5:1** contrast (7:1 for long-form reading).
2. Keep interactive targets at least **48dp** on Android (and **44px** on mobile web).
3. Test your layouts at larger system font scales so headings wrap gracefully instead of clipping.
