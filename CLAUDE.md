# Repository guide for agents

## Commits
- Write every commit message in **English**, following **Conventional Commits**:
  `type(scope): subject` — types: `feat`, `fix`, `chore`, `docs`, `style`, `refactor`,
  `perf`, `test`, `build`, `ci`, `revert`. Subject in imperative mood, lower case,
  no trailing period, ≤ 72 chars.
- Author identity must be **juju35** (`juju35 <julienstephan29@gmail.com>`), never an assistant identity.
- Messages are checked by **commitlint** (Conventional Commits) via the pre-commit
  `commit-msg` hook; run `pre-commit install` once so the hook is active locally.
- **External contributions**: add the contributor as a commit **co-author** (their GitHub
  noreply address) **only** when they supplied a patch/PR or a translation — never for a
  mere idea or feature issue.
- Keep history clean and linear: small, focused commits, one logical change each.
- `main` is protected by a ruleset: **squash-merge only**, the commit message is the PR
  **title + description** (not the commit list, so the screenshots bot commits stay on the PR branch).

## Development

Follow juju35/homeassistant-projects docs/NEW-PROJECT.md. Build from src with python scripts/build.py. The release includes the assembled frontend, not the design mockups. Keep 22 languages in sync. Run the checks in the README and test the minimum supported Home Assistant release. Keep version, manifest, card and changelog in sync. Release only on explicit request. See custom_components/pharmacies_france/AGENT.md.

## Before a pull request

Run the README development commands and pre-commit. Test the narrow layout and both themes in WebKit. Keep the ha-card element, skip unchanged output and preserve scroll. Leave generated screenshots to the App. Keep YAML examples usable independently of the visual editor. Load translations on demand from frontend JSON files.

Follow the README section order in NEW-PROJECT.md. Use Marketplace terminology. This standalone integration has no Supported integrations table. Answer issues in the reporter's language. Keep the integration independent of other custom projects.

## Publication

Follow the README release checklist. Use a patch for fixes, a minor version for features and a major version for breaking changes. Documentation-only changes need no bump. Never tag by hand.
