# Nexus-AI — Bilingual Automation SaaS Concept

An Arabic-first, bilingual frontend concept for an AI-enabled automation product, including transparent product positioning, an accessible sample dashboard, and a browser-only scope planner.

## Overview

Nexus-AI demonstrates a complete marketing-to-product narrative while clearly separating functional frontend interactions from future backend capabilities. Demo metrics and activities are labeled as sample data.

## Tech Stack

- React 18 and JavaScript
- Vite 8
- Tailwind CSS 3
- ESLint 10

## Key Features

- Synchronized Arabic/English content with RTL/LTR switching
- Responsive marketing interface and sample dashboard
- Keyboard-accessible navigation, dialog, FAQ, and focus states
- Browser-only automation scope summary
- Persisted language preference in local browser storage
- Reduced-motion support and semantic page structure
- No authentication, payments, database, or personal-data submission

## Project Structure

- `src/App.jsx` assembles the landing page and controls language preference.
- `src/translations.js` contains the Arabic and English interface copy.
- `src/components/Dashboard.jsx` presents sample activity and metrics.
- `src/components/Contact.jsx` builds a local planning summary; nothing is submitted.

## Setup

```bash
git clone https://github.com/azizkza99/nexus-ai-template.git
cd nexus-ai-template
npm ci
npm run dev
```

## Quality Checks

```bash
npm run check
npm audit
```

## Product Boundary

This is a frontend portfolio concept. A production release would require authentication, data and permission models, backend automation services, real integrations, observability, legal terms, and security testing.

## License

[MIT](./LICENSE)
