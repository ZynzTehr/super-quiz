# Super Quiz

> An interactive, responsive single-page quiz application covering Coding and six math subjects. Built with semantic HTML `<template>` views, CSS3, idiomatic jQuery, Bootstrap 5, and Anime.js v4.

## Overview
Super Quiz is a client-side jQuery SPA that dynamically mounts and unmounts views into a single `#app` container while tracking per-user, per-subject score history in `localStorage` and session identity in `sessionStorage`. Players can test themselves across 7 subjects (573 built-in questions) under an adaptive countdown timer, add their own custom questions, and track performance trends in an interactive progress chart.

## Features
- **jQuery SPA Architecture:** Single `#app` mount point hydrated from semantic `<template>` views (`intro`, `home`, `add-question`, `quiz`) with centralized view lifecycle teardown and namespaced event delegation.
- **7 Subjects & 573 Questions:** Coding, Math, Trigonometry, Algebra, Algebra 2, PreCalculus, and Calculus via a centralized `SuperQuizData` registry.
- **Adaptive Countdown Timer:** Per-question difficulty curve (`20s` → `15s` → `10s`) with visual urgency indicators and clean interval teardown.
- **Progress Tracking & Chart Modal:** Per-user, per-subject score history stored in `localStorage`, complete with an 80% goal line, trend indicator, comparison alerts, and Lifetime vs. Last 7 Days filtering.
- **Custom Question Builder:** Add custom multiple-choice questions to any subject with live answer-preview selection, validation, and persistent storage.
- **Dynamic Intro Animations:** Anime.js v4 title text splitting and dynamically generated 4×11 grid animations that pause and clean up on view change.
- **Responsive Design:** Fluid typography (`clamp()`), sticky footer layout, and mobile breakpoints powered by Bootstrap 5 and custom CSS variables.

## Tech Stack
- **Core:** HTML5 (`<template>` SPA views), CSS3 (custom properties, fluid typography), JavaScript (ES6+)
- **Libraries:** jQuery 3.7.1, Bootstrap 5.2.3, Anime.js 4.5.0
- **Icons:** Font Awesome 7.0.1
- **Architecture:** Modular jQuery IIFE (`Utils`, `Storage`, `QuizEngine`, `Timer`, `IntroController`, `App`) with delegated events and XSS-safe `.text()` DOM rendering.

## Getting Started

### Prerequisites
- A modern web browser.

### Installation & Execution
1. Clone the repository:
   ```bash
   git clone https://github.com/ZynzTehr/super-quiz.git
   ```
2. Navigate to the project directory:
   ```bash
   cd super-quiz
   ```
3. Open `index.html` in your preferred web browser (or serve locally with `python3 -m http.server`) to run the application.

## Design Protocol
Super Quiz uses a dark high-contrast palette centralized in CSS `:root` variables:
- **Green (#008000):** Correct feedback and forward progress.
- **Red (#FF0000):** Incorrect feedback and urgency warnings.
- Typography pairs `Georgia` oblique small-caps body styling with `Fantasy` display headings.

---
*Designed and Developed by **Jorge Bucio**.*
