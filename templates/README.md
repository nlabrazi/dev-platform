# Project Documentation & Governance Templates

Canonical templates shared across `nlabrazi` repositories for `README.md`, `CHANGELOG.md`, and `LICENSE`.

These templates are consumed by [`dev-tools`](https://github.com/nlabrazi/dev-tools) to initialize missing files, substitute project placeholders, and check licensing consistency across repositories.

## Available Templates

| File | Target | Purpose |
|---|---|---|
| `README.template.md` | `README.md` | English Best-README structure with collapsible TOC, explicit HTML anchors, visibility-aware shields, and screenshot banner |
| `CHANGELOG.template.md` | `CHANGELOG.md` | [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) + [SemVer 2.0.0](https://semver.org/spec/v2.0.0.html) |
| `LICENSE-MIT.template` | `LICENSE` | Canonical MIT License |
| `LICENSE-PROPRIETARY.template` | `LICENSE` | Proprietary — All Rights Reserved license (preserving third-party component licenses) |

## Placeholders

| Placeholder | Example | Description |
|---|---|---|
| `{{PROJECT_NAME}}` | `Sentinel` | Human-readable project name |
| `{{REPO_SLUG}}` | `sentinel` | GitHub repository slug |
| `{{GITHUB_OWNER}}` | `nlabrazi` | GitHub namespace / owner |
| `{{PROJECT_URL}}` | `https://github.com/nlabrazi/sentinel` | Live URL or repository URL |
| `{{SCREENSHOT_PATH}}` | `public/screenshot.png` | Repository-relative visual or banner path |
| `{{SCREENSHOT_ALT}}` | `Sentinel Screenshot` | Accessible `alt` text for the hero visual |
| `{{SHORT_DESCRIPTION}}` | `Self-hosted DevOps control plane...` | Concise project overview paragraph |
| `{{HIGHLIGHTS}}` | `- Feature 1...` | Markdown bullet list of key capabilities |
| `{{PLANNED_FEATURES}}` | `- Roadmap item...` | Markdown bullet list of upcoming work |
| `{{BUILT_WITH_BADGES}}` | `* [![Nuxt][Nuxt.js]][Nuxt-url]` | Technology badge bullet list |
| `{{BUILT_WITH_LINKS}}` | `[Nuxt.js]: ...` | Reference link definitions for stack badges |
| `{{PREREQUISITES}}` | `Node.js 22+, Docker...` | Runtime and system prerequisites |
| `{{INSTALL_COMMANDS}}` | `git clone ...` | Shell snippet for local installation |
| `{{CONFIGURATION_SECTION}}` | `Copy .env.example...` | Environment variables and configuration notes |
| `{{USAGE_COMMANDS}}` | `npm run dev` | Shell snippet for running the project |
| `{{TEST_COMMANDS}}` | `npm test` | Shell snippet for lint, typecheck, and tests |
| `{{SHIELDS_BLOCK}}` | *(auto-rendered)* | Top shields tailored for `public` vs `private` repositories |
| `{{SHIELDS_LINKS}}` | *(auto-rendered)* | Reference link definitions for top shields |
| `{{CONTRIBUTING_SECTION}}` | *(auto-rendered)* | Open-source contribution guide (`MIT`) or closed notice (`Proprietary`) |
| `{{LICENSE_SECTION}}` | *(auto-rendered)* | License summary aligned with `LICENSE` (+ optional third-party assets note) |
| `{{YEAR}}` | `2026` | Copyright year |
| `{{COPYRIGHT_HOLDER}}` | `Nabil Labrazi` | Copyright holder name |

## Licensing & Visibility Conventions

| Surface | Open Source (`MIT`) | Proprietary (`All Rights Reserved`) |
|---|---|---|
| `LICENSE` | `LICENSE-MIT.template` | `LICENSE-PROPRIETARY.template` |
| `package.json` (`"license"`) | `"MIT"` | `"UNLICENSED"` |
| `pyproject.toml` *(future PEP 639)* | `license = "MIT"` | `license = "LicenseRef-Proprietary"` |
| `README.md` badge | `License: MIT` (green) → `LICENSE` | `License: Proprietary` (red) → `LICENSE` |
| `README.md` top shields (`public`) | Contributors, Forks, Stars, Issues, License, LinkedIn | Contributors, Forks, Stars, Issues, License, LinkedIn |
| `README.md` top shields (`private`) | Private Repository, License, LinkedIn *(no broken GitHub stat shields)* | Private Repository, License, LinkedIn *(no broken GitHub stat shields)* |
| `README.md` Contributing | Open-source contribution steps | External contributions not accepted |

Notes:
- `package.json` `"private": true` is independent from licensing and GitHub visibility; it only prevents accidental `npm publish`.
- Repositories embedding third-party assets (e.g., third-party Agent Skills, game assets, or brand logos) must keep third-party license files intact and include a short *Third-Party Assets* note in the `License` section of `README.md`.
