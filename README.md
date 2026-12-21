<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->
[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#description">Description</a></li>
        <li><a href="#planned-features">Planned Features</a></li>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
        <li><a href="#configuration">Configuration</a></li>
        <li><a href="#usage">Usage</a></li>
        <li><a href="#shared-packages">Shared Packages &amp; Presets</a></li>
        <li><a href="#governance-templates">Governance Templates</a></li>
        <li><a href="#tests">Tests</a></li>
      </ul>
    </li>
    <li>
      <a href="#contributing">Contributing</a>
      <ul>
        <li><a href="#license">License</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->
<a id="about-the-project"></a>
# 🧠 About The Project — Dev Platform

<p align="center">
  <a href="https://github.com/nlabrazi/dev-platform">
    <img src="docs/banner.jpg" alt="Dev Platform Banner" width="100%" />
  </a>
</p>

<a id="description"></a>
### ℹ️ Description

Dev Platform is a shared internal development platform built as an npm Workspaces monorepo. It centralizes reusable tooling packages, TypeScript and testing presets, a headless Nuxt 4 layer, Renovate configurations, and canonical repository governance templates consumed across independent `nlabrazi` applications.

Instead of duplicating configuration files and maintaining diverging conventions across repositories, consuming applications adopt versioned `@nlabrazi/*` packages and centralized presets from a single source of truth.

- 📦 Independently versioned packages under the `@nlabrazi` scope with bundled tooling dependencies.
- 🧹 `@nlabrazi/config-biome` (`0.2.0`) — Shared Biome v2 configuration (JS, TS, Vue) with bundled `@biomejs/biome`.
- 📐 `@nlabrazi/tsconfig` (`0.1.0`) — Shared TypeScript configurations (`base.json`, `node.json`, `nuxt.json`) with bundled `typescript`.
- 🧪 `@nlabrazi/config-vitest` (`0.2.4`) — Shared Vitest helper (`defineSharedVitestConfig` & `createSharedCoverageConfig`) with Nuxt/Vue aliases, V8 coverage defaults/thresholds, and bundled test runner dependencies.
- 🎭 `@nlabrazi/config-playwright` (`0.1.0`) — Shared Playwright E2E helper (`defineSharedPlaywrightConfig`) with unified local/CI modes and bundled `@playwright/test`.
- 🧱 `@nlabrazi/nuxt-layer` (`0.1.1`) — Headless Nuxt 4 layer providing environment-aware Umami analytics (`useUmami`), standardized `GET /api/health`, and `useSiteSeo` with strict TypeScript compatibility.
- 🔄 Centralized Renovate presets (`configs/renovate/base.json` and opt-in `configs/renovate/automerge.json`) targeting `staging` with centralized `@nlabrazi` registry mapping.
- 📄 Canonical governance templates under [`templates/`](templates/README.md) (`README.template.md`, `CHANGELOG.template.md`, `LICENSE-MIT.template`, `LICENSE-PROPRIETARY.template`) consumed by `dev-tools`.
- 🚀 Jenkins pipeline ([`Jenkinsfile`](Jenkinsfile)) validating formatting, unit tests, and tarballs, then dynamically publishing new workspace package versions to GitHub Packages on `master` with bump-aware Telegram notifications via `nabster-ci`.

---

<a id="planned-features"></a>
## 🚀 Planned Features

- 🎨 Dedicated `@nlabrazi/nuxt-ui-layer` (extending `@nlabrazi/nuxt-layer`) for shared Tailwind v4 / `@nuxt/ui` components (navigation, footers, cards, forms).
- 🧰 Application starter templates consuming the same shared packages and governance templates.
- 🧩 Additional backend-oriented packages when concrete reuse cases emerge.

---

<a id="built-with"></a>
### 🏗️ Built With

* [![Node.js][NodeJS.io]][NodeJS-url]
* [![npm][npm.io]][npm-url]
* [![TypeScript][TypeScript.io]][TypeScript-url]
* [![Biome][Biome.io]][Biome-url]
* [![GitHub Packages][GitHubPackages.io]][GitHubPackages-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->
<a id="getting-started"></a>
# ✅ Getting Started

Dev Platform is a collection of shared packages, Renovate presets, and repository governance templates — not a standalone web application or service.

<a id="prerequisites"></a>
### 📋 Prerequisites

- **Node.js 26** (`>=26 <27`, declared in [`.nvmrc`](.nvmrc) and [`package.json`](package.json))
- **npm** with Workspaces support
- GitHub Packages authentication (`read:packages` / `write:packages`) when installing or publishing `@nlabrazi/*` packages

<a id="installation"></a>
### 💻 Installation

```bash
# Clone the repository
git clone https://github.com/nlabrazi/dev-platform.git
cd dev-platform

# Select the Node.js version declared in .nvmrc
nvm install
nvm use

# Install workspace dependencies
npm install

# List the packages recognized by npm
npm ls --workspaces --depth=0
```

<a id="configuration"></a>
### 🧩 Configuration

The root [`package.json`](package.json) declares the `packages/*` workspaces and remains `"private": true` to prevent accidental root publication, while each package under `packages/` is published independently to GitHub Packages.

The root [`.npmrc`](.npmrc) maps the `@nlabrazi` scope to GitHub Packages:

```ini
@nlabrazi:registry=https://npm.pkg.github.com
```

GitHub Packages requires npm authentication for installation and publication. Keep credentials in your user-level npm configuration or CI secret store (`github-packages-publish`); **never commit access tokens**.

<a id="usage"></a>
### ▶️ Usage

```bash
# Inspect available workspaces
npm ls --workspaces --depth=0

# Check formatting and linting across the monorepo
npm run check

# Run unit tests across packages, Renovate presets, and templates
npm test

# Preview the contents of all shared packages without publishing
npm run pack:check
```

<a id="shared-packages"></a>
### 📦 Shared Packages & Presets

Current repository structure:

```text
dev-platform/
├── configs/
│   └── renovate/
│       ├── automerge-python.json
│       ├── automerge.json
│       └── base.json
├── docs/
│   └── banner.jpg
├── packages/
│   ├── config-biome/
│   │   ├── configs/recommended.json
│   │   ├── biome-manifest.json
│   │   └── package.json
│   ├── config-playwright/
│   │   ├── index.d.ts
│   │   ├── index.js
│   │   └── package.json
│   ├── config-vitest/
│   │   ├── index.d.ts
│   │   ├── index.js
│   │   └── package.json
│   ├── nuxt-layer/
│   │   ├── app/
│   │   ├── server/
│   │   ├── shared/
│   │   ├── nuxt.config.ts
│   │   └── package.json
│   └── tsconfig/
│       ├── base.json
│       ├── node.json
│       ├── nuxt.json
│       └── package.json
├── templates/
│   ├── CHANGELOG.template.md
│   ├── LICENSE-MIT.template
│   ├── LICENSE-PROPRIETARY.template
│   ├── README.md
│   └── README.template.md
├── tests/
│   ├── nuxt-layer.test.js
│   ├── platform.test.js
│   └── templates.test.js
├── CHANGELOG.md
├── Jenkinsfile
├── LICENSE
├── biome.json
├── package.json
├── package-lock.json
├── renovate.json
├── .npmrc
└── .nvmrc
```

#### 1. `@nlabrazi/config-biome` (`0.2.1`)

Shared Biome v2 configuration with 2-space indentation, 100-character line width, single quotes, `asNeeded` semicolons, Git VCS integration, recommended lint rules, import organization, and `.vue` overrides. Bundles `@biomejs/biome`.

```json
{
  "extends": ["@nlabrazi/config-biome/configs/recommended"]
}
```

#### 2. `@nlabrazi/tsconfig` (`0.1.0`)

Shared TypeScript configurations (`base.json`, `node.json`, `nuxt.json`) bundling `typescript`.

```json
{
  "extends": "@nlabrazi/tsconfig/base.json"
}
```

#### 3. `@nlabrazi/config-vitest` (`0.3.0`)

Shared Vitest configuration helper (`defineSharedVitestConfig` and `createSharedCoverageConfig`) with Nuxt/Vue path aliases (`~`, `@`, `~~`, `@@`, `#shared`, `#server`), standard test and V8 coverage exclusions, coverage threshold support, and bundled `@vitejs/plugin-vue`, `@vue/test-utils`, and `happy-dom`. Declares `vitest` (`^5.0.0`) and optional `@vitest/coverage-v8` (`^5.0.0`) as `peerDependencies` so consumers avoid npm hoisting mismatches.

```ts
import { defineSharedVitestConfig } from '@nlabrazi/config-vitest'

export default defineSharedVitestConfig({
  rootDir: import.meta.url,
  coverage: {
    thresholds: { lines: 70 },
  },
})
```

#### 4. `@nlabrazi/config-playwright` (`0.1.1`)

Shared Playwright configuration helper with unified local dev server vs CI behavior, optional mobile viewports (`mobile: true`), and bundled `@playwright/test`.

```ts
import { defineSharedPlaywrightConfig } from '@nlabrazi/config-playwright'

export default defineSharedPlaywrightConfig({ port: 3000 })
```

#### 5. `@nlabrazi/nuxt-layer` (`0.1.1`)

Shared headless Nuxt 4 layer with zero runtime dependencies (`peerDependencies: { "nuxt": ">=4.0.0" }`, optional peer metadata) and explicit `#imports` compatibility for strict TypeScript projects. Provides environment-aware Umami analytics (`useUmami`), standardized `GET /api/health`, `useSiteSeo`, and standalone utility exports (`@nlabrazi/nuxt-layer/umami`, `/health`, `/seo`).

```ts
export default defineNuxtConfig({
  extends: ['@nlabrazi/nuxt-layer'],
  runtimeConfig: {
    public: {
      umami: {
        websiteId: '...',
        domains: 'app.nabster.dev',
        excludePaths: ['/internal/**'],
      },
    },
  },
})
```

#### 6. Renovate Presets ([`configs/renovate/base.json`](configs/renovate/base.json), [`configs/renovate/automerge.json`](configs/renovate/automerge.json) & [`configs/renovate/automerge-python.json`](configs/renovate/automerge-python.json))

- **`base.json`**: Targets `staging`, enforces a global **7-day** third-party supply-chain cooldown (`minimumReleaseAge: "7 days"`, `internalChecksFilter: "strict"`, with `0 days` for internal `@nlabrazi/**` and immediate `minimumReleaseAge: null` for `vulnerabilityAlerts`), sets `rangeStrategy: "bump"` (keeping `package.json` aligned with `package-lock.json`), pins `constraints.npm` to `^11.20.0` (matching Jenkins `node:26` and preventing bleeding-edge `npm 12` Arborist lockfile mismatches), injects `@nlabrazi:registry=https://npm.pkg.github.com/` and `allow-remote=all` (future-proofing for npm 12 `EALLOWREMOTE`), tracks Node.js runtime updates (`docker` / `node-version`) on major versions only, requires Dependency Dashboard approval by default (including opt-in `lockFileMaintenance` for controlled transitive refreshes without bypassing release-age quarantine), enables immediate manual `vulnerabilityAlerts` PRs (`security` label, `automerge: false`, `minimumReleaseAge: null`), groups `@nlabrazi/*` updates together, groups `vitest`/`@vitest/*` updates together (including majors), and groups remaining non-major updates to reduce PR noise.
- **`automerge.json`** *(opt-in for Node/Nuxt apps)*: Strict `npm` whitelist consolidating eligible safe updates (`@nlabrazi/*` non-major including `@nlabrazi/config-playwright` with 0-day age, third-party npm patches, and third-party npm `>= 1.0.0` minors after a **7-day** supply-chain cooldown) into a **single `renovate/automerge` branch** merged directly into `staging` via fast-forward after Jenkins CI passes. All non-npm ecosystems (Gradle/Android, Python, Docker, runtimes, GitHub Actions), majors, `0.x` third-party minors, direct `@playwright/**` packages, `lockFileMaintenance`, and `vulnerabilityAlerts` remain strictly manual.
- **`automerge-python.json`** *(opt-in for pure Python repos with full CI coverage)*: Whitelists `pip_requirements` patches and `>= 1.0.0` minors (**7-day** cooldown) into `renovate/automerge` while keeping `0.x` minors, majors, Docker, runtimes, and GitHub Actions manual. Execution timing (weekly Monday `04:00 / 05:00 / 06:00 Europe/Paris`) is controlled solely by the self-hosted `vps-renovate` systemd timers in `vps-infra`.

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": [
    "github>nlabrazi/dev-platform//configs/renovate/base",
    "github>nlabrazi/dev-platform//configs/renovate/automerge"
  ]
}
```

#### 7. CI & Package Publication ([`Jenkinsfile`](Jenkinsfile))

The Jenkins pipeline runs inside `node:26`, executes `npm ci`, `npm run check`, `npm test`, and `npm run pack:check` on every branch, and on `master` automatically checks each workspace version against GitHub Packages, publishes unpublished versions, and sends `package_published` Telegram notifications (including `INITIAL` / `PATCH` / `MINOR` / `MAJOR` bump details) via `nabster-ci`.

<a id="governance-templates"></a>
### 📄 Governance Templates

Canonical project documentation and licensing templates live under [`templates/`](templates/README.md) and are consumed by [`dev-tools`](https://github.com/nlabrazi/dev-tools) (`[9] Governance & Templates`) to audit repositories and scaffold missing governance files:

| File | Target | Purpose |
|---|---|---|
| [`templates/README.template.md`](templates/README.template.md) | `README.md` | English Best-README structure with collapsible TOC, explicit HTML anchors, visibility-aware shields, and centered hero visual |
| [`templates/CHANGELOG.template.md`](templates/CHANGELOG.template.md) | `CHANGELOG.md` | [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) + [SemVer 2.0.0](https://semver.org/spec/v2.0.0.html) starter |
| [`templates/LICENSE-MIT.template`](templates/LICENSE-MIT.template) | `LICENSE` | Canonical MIT License |
| [`templates/LICENSE-PROPRIETARY.template`](templates/LICENSE-PROPRIETARY.template) | `LICENSE` | Proprietary — All Rights Reserved license preserving third-party notices |

#### Licensing & Visibility Conventions

| Surface | Open Source (`MIT`) | Proprietary (`All Rights Reserved`) |
|---|---|---|
| `LICENSE` | `LICENSE-MIT.template` | `LICENSE-PROPRIETARY.template` |
| `package.json` (`"license"`) | `"MIT"` | `"UNLICENSED"` |
| `README.md` license badge | `license-MIT-green` → `LICENSE` | `license-Proprietary-red` → `LICENSE` |
| `README.md` top shields (`public`) | Contributors, Forks, Stars, Issues, License, LinkedIn | Contributors, Forks, Stars, Issues, License, LinkedIn |
| `README.md` top shields (`private`) | Private Repository, License, LinkedIn *(no broken public stat shields)* | Private Repository, License, LinkedIn *(no broken public stat shields)* |
| `README.md` Contributing | Open-source contribution steps | External contributions not accepted |

See [`templates/README.md`](templates/README.md) for the complete placeholder specification and third-party asset guidelines.

<a id="tests"></a>
### 🧪 Tests

```bash
# Validate formatting and linting across the repository
npm run check

# Run the Node.js unit test suite (packages, Renovate presets, and templates — 17 tests)
npm test

# Run unit tests with Node.js built-in coverage report
npm run test:coverage

# Check all workspace package tarballs prior to publication
npm run pack:check

# Inspect the workspace dependency graph
npm ls --workspaces --depth=0
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTRIBUTING -->
<a id="contributing"></a>
# 🙌 Contributing

Dev Platform evolves incrementally: each shared package, preset, or template should solve a demonstrated duplication problem without introducing unnecessary coupling between applications.

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/my-feature`)
3. Commit using [Conventional Commits](https://www.conventionalcommits.org/) (`git commit -m "feat: add my feature"`)
4. Validate with `npm run check`, `npm test`, and `npm run pack:check`
5. Push your branch (`git push origin feat/my-feature`)
6. Open a Pull Request

For changes to an existing package, evaluate the impact on consuming applications and bump the package version appropriately before release. See [`CHANGELOG.md`](CHANGELOG.md) for release history.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->
<a id="license"></a>
### 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for full terms.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->
<a id="contact"></a>
### 📬 Contact

- 💼 [LinkedIn][linkedin-url]
- 📨 [Open an issue][issues-url]
- 🌐 [Portfolio](https://www.nabster.dev/)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/github/contributors/nlabrazi/dev-platform.svg?style=for-the-badge
[contributors-url]: https://github.com/nlabrazi/dev-platform/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/nlabrazi/dev-platform.svg?style=for-the-badge
[forks-url]: https://github.com/nlabrazi/dev-platform/network/members
[stars-shield]: https://img.shields.io/github/stars/nlabrazi/dev-platform.svg?style=for-the-badge
[stars-url]: https://github.com/nlabrazi/dev-platform/stargazers
[issues-shield]: https://img.shields.io/github/issues/nlabrazi/dev-platform.svg?style=for-the-badge
[issues-url]: https://github.com/nlabrazi/dev-platform/issues
[license-shield]: https://img.shields.io/badge/license-MIT-green?style=for-the-badge
[license-url]: LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/in/nabil-labrazi/
[NodeJS.io]: https://img.shields.io/badge/Node.js_26-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white
[NodeJS-url]: https://nodejs.org/
[npm.io]: https://img.shields.io/badge/npm_Workspaces-CB3837?style=for-the-badge&logo=npm&logoColor=white
[npm-url]: https://docs.npmjs.com/cli/using-npm/workspaces
[TypeScript.io]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Biome.io]: https://img.shields.io/badge/Biome-60A5FA?style=for-the-badge&logo=biome&logoColor=white
[Biome-url]: https://biomejs.dev/
[GitHubPackages.io]: https://img.shields.io/badge/GitHub_Packages-181717?style=for-the-badge&logo=github&logoColor=white
[GitHubPackages-url]: https://docs.github.com/en/packages
