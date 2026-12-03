---
title: "Structuring On-Device OCR and TensorFlow Lite in BiteGuard AI"
description: "Lessons learned from separating camera capture, local allergen profiles, and on-device inference inside a maintainable Kotlin Android codebase."
pubDate: 2026-11-24T14:15:00+07:00
category: "Android Architecture"
tags: ["Kotlin", "TensorFlow Lite", "MVVM", "Clean Architecture"]
heroImage: "/images/blog/biteguard-arch.svg"
heroImageAlt: "Architecture flow diagram showing CameraX OCR, TensorFlow Lite inference, and Compose UI"
draft: false
---

Building an AI-powered mobile feature is exciting, yet the biggest risk in real-world Android projects is letting camera callbacks, ML inference code, and UI state tangle into one giant `Activity` or `ViewModel`.

While developing **BiteGuard AI** — an Android allergen scanner that reads product ingredient labels via OCR and detects hidden or scientific-name allergens — keeping clear architectural boundaries made every iteration dramatically faster.

## Separating the Three Core Concerns

To keep the app testable and adaptable, I split the pipeline into three independent layers:

1. **Capture Layer (CameraX + OCR):** Responsible strictly for framing labels and returning raw recognized text.
2. **Domain & Inference Layer (TensorFlow Lite):** Normalizes ingredient strings, maps scientific aliases, and compares findings against the user's allergen profile on-device.
3. **Presentation Layer (Jetpack Compose + MVVM):** Renders clean safety states (`Safe`, `Caution`, `Allergen Detected`) without knowing how the ML model runs underneath.

```kotlin
sealed interface ScanUiState {
    data object Idle : ScanUiState
    data object Analyzing : ScanUiState
    data class Result(
        val matchedAllergens: List<String>,
        val scannedIngredients: List<String>,
    ) : ScanUiState
    data class Error(val message: String) : ScanUiState
}
```

## Why On-Device Inference Matters for Users

When someone is standing in a grocery aisle checking a snack label, waiting on a flaky cellular connection creates friction. Running inference locally on the device delivers instant feedback and keeps personal health profiles private.

Clean separation also meant I could swap model versions or refine the Compose alert cards independently without breaking the camera workflow.
