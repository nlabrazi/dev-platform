# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Enforce global third-party 7-day supply-chain cooldown (`minimumReleaseAge: "7 days"`, `internalChecksFilter: "strict"`) in `configs/renovate/base.json` so manual repositories and major/non-automerge updates also respect the 7-day maturity window (keeping internal `@nlabrazi/**` at `0 days` and `vulnerabilityAlerts` immediate with `minimumReleaseAge: null`)
- Increase third-party `minimumReleaseAge` cooldown from `3 days` to `7 days` in `configs/renovate/automerge.json` and `configs/renovate/automerge-python.json` (keeping `@nlabrazi/*` at `0 days`) to strengthen supply-chain protection alongside weekly Monday Renovate runs
- Enable dashboard-approved manual `lockFileMaintenance` (for controlled transitive lockfile refreshes without bypassing the 7-day automerge quarantine) and immediate manual `vulnerabilityAlerts` PRs (`security` label, `minimumReleaseAge: null`, `automerge: false`) in `configs/renovate/base.json`

### Fixed

- Pin `"constraints": { "npm": "^11.20.0" }` in `configs/renovate/base.json` so self-hosted Renovate uses npm 11 (aligned with Jenkins `node:26`) instead of auto-upgrading to `npm@12.x`, preventing Arborist lockfile desyncs (`EUSAGE` missing nested dependencies) and `EALLOWREMOTE` regressions
- Ignore `minor`/`patch` updates for `node` across `docker` and `node-version` datasources in `configs/renovate/base.json` so `rangeStrategy: "bump"` does not spam `26` → `26.x.y` updates on major-only `Dockerfile` tags, `.nvmrc`, or `engines.node`
- Disable Renovate bumps on `peerDependencies` in `dev-platform/renovate.json` to preserve intentionally broad compatibility ranges in `@nlabrazi/*` shared packages (`vitest ^5.0.0`, `nuxt >=4.0.0`)

## [v0.12.0] - 2026-12-07

### Added

- Add `configs/renovate/automerge-python.json` opt-in preset whitelisting `pip_requirements` minor (`>= 1.0.0`) and patch updates for pure Python repositories with full CI coverage
- Add `bumpVersions` rule in `dev-platform/renovate.json` to automatically increment workspace package patch versions when bundled non-major dependencies are updated

### Changed

- Release `@nlabrazi/config-vitest` `0.3.0`: move `vitest` (`^5.0.0`) and optional `@vitest/coverage-v8` (`^5.0.0`) to `peerDependencies` to eliminate npm hoisting mismatches in consumer apps
- Set `"rangeStrategy": "bump"` and add a `vitest`/`@vitest/**` grouping rule (including majors) in `configs/renovate/base.json` so `package.json` stays synchronized with `package-lock.json`
- Refactor `configs/renovate/automerge.json` into a strict `npm` whitelist (re-enabling `@nlabrazi/config-playwright` now backed by dynamic `runPlaywrightE2e` in `nabster-ci`, while keeping Gradle/Android, Python, Docker, runtimes, GitHub Actions, majors, and third-party `0.x` minors manual)

## [v0.11.2] - 2026-12-07

### Changed

- Bump `@nlabrazi/config-biome` to `0.2.1` (`@biomejs/biome` `^2.6.10`), `@nlabrazi/config-playwright` to `0.1.1` (`@playwright/test` `^1.65.2`), and `@nlabrazi/config-vitest` to `0.2.5` (`@vitejs/plugin-vue` `^6.1.1`, `vitest` / `@vitest/coverage-v8` `^5.1.2`)
- Exclude `gradle-wrapper` updates from `configs/renovate/automerge.json` so Gradle wrapper bumps remain manual instead of updating `gradle-wrapper.properties` without regenerating `gradle-wrapper.jar`

### Fixed

- Add `allow-remote=all` to `npmrc` in `configs/renovate/base.json` to prevent npm 12 `EALLOWREMOTE` lockfile failures on registry packages declaring `bundleDependencies` (such as `@parcel/watcher-wasm` pulled by Nuxt 4)

## [v0.11.1] - 2026-11-30

### Changed

- Consolidate all eligible Renovate automerge updates (`@nlabrazi/*` non-major excluding Playwright, plus third-party patches and `>= 1.0.0` minors) into a single `renovate/automerge` branch in `configs/renovate/automerge.json` to prevent multi-branch `stale` rebase cascades
- Set `schedule` to `["at any time"]` in `configs/renovate/automerge.json` so execution cadence is controlled solely by the self-hosted `vps-renovate` systemd timers in `vps-infra`

## [v0.10.1] - 2026-11-26

### Fixed

- Remove duplicate #imports lines in useUmami and umami plugin
- Remove duplicate imports in umami composables and plugin
- Import Nuxt helpers explicitly from #imports for strict tsc projects (0.1.1)

## [v0.10.0] - 2026-11-26

### Added

- Add useSiteSeo composable
- Add standardized /api/health endpoint
- Add Umami analytics plugin and useUmami composable
- Scaffold headless @nlabrazi/nuxt-layer package

### Changed

- Add unit tests and document layer usage

## [v0.9.1] - 2026-11-26

### Fixed

- Remove unescaped regex backslashes inside Groovy triple-quoted sh block

## [v0.7.1] - 2026-11-20

### Changed

- Update vitest and related dependencies to v5.1.1

## [v0.7.0] - 2026-11-19

### Added

- Add support for coverage thresholds configuration

## [v0.6.0] - 2026-11-19

### Added

- Add shared coverage configuration with default excludes and reporter options

## [v0.5.0] - 2026-11-19

### Added

- Enhance coverage excludes with default patterns and preserve custom excludes

### Changed

- Add comprehensive tests for config-vitest and config-playwright handling

## [v0.4.1] - 2026-11-18

### Changed

- Add test coverage script

## [v0.4.0] - 2026-11-17

### Added

- Add coverage configuration support

## [v0.3.5] - 2026-11-16

### Changed

- Update dependencies and add peer flag to package-lock.json
- Update biome and vue test utils dependencies

## [v0.3.4] - 2026-11-14

### Changed

- Remove renovate notification stage and enable dashboard approval

## [v0.3.3] - 2026-11-14

### Changed

- Remove renovate PR notification logic from Jenkinsfile
- Refactor CI pipeline and update package validation scripts

## [v0.3.2] - 2026-11-13

### Changed

- Disable PR limits in renovate configuration

## [v0.3.1] - 2026-11-12

### Changed

- Add base configuration file

## [v0.3.0] - 2026-11-08

### Added

- Add notification for renovate PRs

## [v0.2.0] - 2026-11-08

### Added

- Notify Telegram only on successful package publication
- Add package publishing to GitHub Packages

### Changed

- Remove weekly schedule from renovate config
- Update renovate configuration
- Release config-biome 0.1.2
- Refactor Jenkinsfile for improved readability
- Add renovate.json

## [v0.1.2] - 2026-11-06

### Changed

- Add Jenkinsfile for CI pipeline

## [v0.1.1] - 2026-11-06

### Fixed

- Remove pinned Biome schema from shared config

## [v0.1.0] - 2026-11-06

### Added

- Initialize dev-platform with shared Biome config

### Changed

- Setup npm registry and update package configurations
