# ThreeJSASCIIMonsoonRice

**Live demo:** https://monsoonrice.three.sudarshantechlabs.com

![License: MIT](https://img.shields.io/badge/license-MIT-green) ![three.js r170](https://img.shields.io/badge/three.js-r170-black) ![WebGL](https://img.shields.io/badge/platform-WebGL-blue)

> A Thai rice paddy in monsoon rain, drawn in coloured ASCII letters and rendered live with three.js. Rain streaks across green terraces, ripples spread on the water, and lightning lights up the dark clouds.

ThreeJSASCIIMonsoonRice is a single-page WebGL piece. Dark clouds drift over hazy hills while rain falls on a stack of flooded rice terraces. A small sala hut glows on a bund and palms bend in the wind. Every pixel on screen is a letter from a 17-step ASCII ramp.

## Screenshots

![ThreeJSASCIIMonsoonRice screenshot 1](screenshots/screenshot-1.jpg)
![ThreeJSASCIIMonsoonRice screenshot 2](screenshots/screenshot-2.jpg)

## Overview

The sky, the hills, the terraces and the rain are drawn into a small off-screen image, and a full-screen shader then picks a letter for each character cell by its brightness and draws it in the cell's colour. The storm simulation is plain JavaScript, shared with the terminal twin, [PythonASCIIMonsoonRiceTerminal](https://github.com/SUDARSHANCHAUDHARI/PythonASCIIMonsoonRiceTerminal). There is no model, no texture file, no npm install and no build step.

## Features

- Six terraces with green bunds and seedlings, and water that reflects the stormy sky.
- Rain streaks slanted by the wind, with ripples where the drops land.
- Dark clouds that drift across the sky.
- Lightning bolts with a fork, a double flash and a bright sky.
- A sala hut with a flickering lamp and three palms swaying in the wind.
- Click anywhere to strike lightning at that spot.
- Keyboard shortcuts: `R` heavy or light rain, `L` lightning, `Space` pause, `S` screenshot. Shortcuts with Cmd, Ctrl or Alt are left to the browser.
- A plain message instead of a blank screen when WebGL 2 is not available or three.js cannot be loaded.

## Usage

Open the page through any static file server:

```sh
git clone https://github.com/SUDARSHANCHAUDHARI/ThreeJSASCIIMonsoonRice.git
cd ThreeJSASCIIMonsoonRice
python3 -m http.server -b 127.0.0.1 8080
# open http://127.0.0.1:8080
```

Add `?rain=light` to start with light rain, `?strike` to start with a lightning strike, or `?t=5` to start the storm 5 seconds in.

Requirements: a current browser with WebGL 2 and an internet connection. three.js and the fonts load from a CDN.

## Tech Stack

- [three.js](https://threejs.org/) r170, loaded as ES modules from jsDelivr through an import map
- WebGL 2 and GLSL
- HTML and CSS, no framework and no build step

## Deployment

Served by the shared **threejs-sites** Cloudflare Worker at
**https://monsoonrice.three.sudarshantechlabs.com**. A push to `main` does not deploy: after a change, redeploy from the `stl-edge` repo.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | (empty, there is no build) |
| Build output directory | `/` |

`_headers` adds the security headers. There is no `_redirects`: it is one page with no routes.

**Visit counter.** `functions/api/visits.js` is a Cloudflare Pages Function at `/api/visits` (GET reads, POST adds one). The page counts one visit per browser per day and shows the total in the top-left corner, the one corner the HUD leaves free. The count is stored in the shared D1 database `sudarshantechlabs-visits`, bound to the Pages project as `DB`, in the row `monsoonrice`; the table creates itself. Without the binding, or on a local server, the counter simply stays hidden.

## License

MIT © 2026 Sudarshan Kishor Chaudhari (SudarshanTechLabs) — see [LICENSE](LICENSE).

---

## About

I'm Sudarshan Kishor Chaudhari, a Senior Quality Engineer, Test Automation specialist, and AI systems builder based in Bangkok, Thailand.

I have 13+ years of experience in software quality engineering, working across SaaS, fintech, gaming, web, mobile, cloud, and digital signage platforms. My background combines hands-on test automation with QA leadership, test strategy, CI/CD, release quality, production investigation, and cross-platform validation.

Alongside my professional QA career, I run [SudarshanTechLabs](https://sudarshantechlabs.com/), my independent engineering and product lab where I design, build, test, and ship software across Android, web, AI, cybersecurity, developer tooling, and cross-platform applications.

### What I work on

- ⚙️ **Quality Engineering & Test Automation** — Playwright, Selenium, Cypress, Appium, API testing, automation frameworks, end-to-end testing, CI/CD, release gates, GitHub Actions, risk-based testing, and production validation
- 🤖 **AI Systems & Automation** — AI agents, multi-agent orchestration, MCP servers, AI-assisted QA, prompt tooling, developer workflows, automation systems, and Claude Code plugins
- 📱 **Mobile & Cross-Platform Applications** — Android applications built with Kotlin and Jetpack Compose, Google Play releases, automated build and publishing pipelines, and cross-platform development spanning iOS, web, Windows, and macOS
- 🌐 **Web Applications & Platforms** — Full-stack applications using Next.js, TypeScript, Firebase, Cloudflare, REST APIs, and modern web infrastructure
- 🛠️ **Developer Tooling & CLI Engineering** — Rust, Python, TypeScript, CLI utilities, multi-repository tooling, build automation, release tooling, and engineering productivity systems
- 🛡️ **Cybersecurity & Observability** — Threat detection, log analysis, security auditing, vulnerability assessment, monitoring, and security-focused developer tools
- 📺 **Digital Signage & Device Platforms** — Content validation, playback testing, device compatibility, production investigation, monitoring, and QA across diverse hardware and operating-system environments

My work sits at the intersection of quality engineering, automation, AI, and software development. I approach products with a QA mindset from the beginning: understanding failure modes, designing for testability, automating repetitive work, and building release confidence into the engineering process.

Through SudarshanTechLabs, I also build products and tools from idea to production, covering architecture, development, testing, CI/CD, release automation, monitoring, and ongoing maintenance.

🌐 [sudarshantechlabs.com](https://sudarshantechlabs.com/) · 💼 [LinkedIn](https://linkedin.com/in/sudarshan-chaudhari) · 🐙 [GitHub](https://github.com/SUDARSHANCHAUDHARI) · ✉️ [sunny.sudarshan@gmail.com](mailto:sunny.sudarshan@gmail.com)
