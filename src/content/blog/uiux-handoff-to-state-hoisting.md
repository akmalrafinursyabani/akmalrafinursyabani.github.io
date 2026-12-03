---
title: "From UI/UX Handoff to Predictable State Hoisting in Compose"
description: "How experience on the UI/UX design side helps write cleaner stateless Composables and smoother designer-to-developer collaboration."
pubDate: 2026-11-12T19:00:00+07:00
category: "Jetpack Compose"
tags: ["Jetpack Compose", "UI/UX", "MVVM", "State Hoisting"]
heroImage: "/images/blog/state-hoisting.svg"
heroImageAlt: "Unidirectional data flow diagram illustrating UiState flowing down and events bubbling up"
draft: false
---

Working as a UI/UX Designer before and alongside Android development changed how I read Figma files. Designers think in **component states** — default, loading, empty, error, selected — and Jetpack Compose's unidirectional data flow maps to those states almost one-to-one.

## Treat Every Screen State as an Explicit Contract

When design documentation clearly defines empty and error states up front, developers do not have to guess during implementation. In Compose, state hoisting keeps each component reusable and easy to preview:

```kotlin
@Composable
fun CategoryFilterRow(
    categories: List<String>,
    selectedCategory: String,
    onSelectCategory: (String) -> Unit,
    modifier: Modifier = Modifier,
) {
    LazyRow(
        modifier = modifier,
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        items(categories) { category ->
            FilterChip(
                selected = category == selectedCategory,
                onClick = { onSelectCategory(category) },
                label = { Text(category) },
            )
        }
    }
}
```

## Three Habits That Speed Up Handoff

- **Name tokens consistently:** Align Figma spacing and color names with your Compose `MaterialTheme` tokens.
- **Document edge cases early:** Long names, slow networks, and small screens should be solved in the spec before coding begins.
- **Keep previews realistic:** Use `@Preview` with multiple states (light, dark, large font) so design reviews happen fast.

That blend of product empathy and clean engineering is what helps teams ship mobile features that genuinely answer customer needs.
