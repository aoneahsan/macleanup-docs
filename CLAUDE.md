# macleanup-docs — Project Rules

<!-- fleet:node-26-13-1 v1 --> Node 26.13.1 LTS (.nvmrc), packages latest — 2026-11-16

**Type:** Docusaurus 3 documentation site for the npm package `macleanup`
**Live:** https://macleanup-docs.aoneahsan.com (GitHub Pages)
**Source package:** `../macleanup` (READ-ONLY from here) · https://github.com/aoneahsan/macleanup
**Repo visibility:** 🔴 **PUBLIC**
**Last Updated:** 2026-12-25

> Mirror of `AGENTS.md` in this folder — byte-identical except the header. Change one, change both.

---

## 🔴 PUBLIC REPO — no secret ever enters it

Only `.env.example` with placeholder values. Real values live in `~/.secrets/` and the local build environment. **Every analytics provider is gated on its own key, so an absent key skips it and the
build still succeeds** — a docs build must never require a secret.

Sweep before every commit; it must return nothing:

```bash
git ls-files | grep -iE '(^|/)\.env$|\.env\.(local|production)|secret|credential|serviceaccount|\.pem$|\.jks$|\.keystore$|\.p8$|\.npmrc'
```

## Domain + deployment (IRON)

| | |
|---|---|
| Domain | `macleanup-docs.aoneahsan.com` — derived per `~/.claude/rules/docs-sites.md`: an npm package with no marketing site gets `<npm-package-name>-docs.aoneahsan.com` |
| Pinned in | `static/CNAME` · `docusaurus.config.ts` `url` |
| Host | **GitHub Pages only**, published by hand: build and verify locally, then commit `build/` to the `gh-pages` branch and push it (fast-forward, never force). Pages source = `gh-pages` `/`. **No GitHub Actions workflow, ever** (house rule 2026-10-31) |
| Firebase | ❌ **None.** No `firebase.json`, no `.firebaserc`, no `firebase:deploy` script. A docs site is not a Firebase app |
| Config | `baseUrl: '/'` · `organizationName: 'aoneahsan'` · `projectName: 'macleanup-docs'` |

DNS and the Pages custom-domain setting are **owner-only** → `docs/MANUAL-TASKS.md`.

## `docs/MANUAL-TASKS.md` must never publish

`docs/` is both the published content directory and the fixed path for the internal manual-tasks file.
It is excluded via the docs plugin's `exclude` array — and **`exclude` REPLACES the plugin defaults**,
so they are restated there. Do not remove any entry. Verify after any build:

```bash
find build -iname '*MANUAL*'    # must return nothing
```

## Content rules

- **Every page carries `title` + `description` front matter** (+ `tags`). A page without them is
  invisible to search and ships an empty meta description.
- **This tool deletes files, and that shapes the docs.** Lead with what is removed and how to preview
  safely; the "Before you run" category deliberately sits above "Getting started" in `sidebars.ts`.
- **Never imply a deletion is reversible when it is not.** Sections 12, 21 and 24 move items to the
  Trash. Other direct deletions need a backup. The three-tier classification in
  `docs/before-you-run/what-gets-deleted.md` is the single home for that fact — link to it, do not
  restate it differently elsewhere.
- **No invented numbers.** Do not claim how much space the tool frees. Source every factual claim from
  the package's README, `CHANGELOG.md` or `docs/` — never from memory.
- Sidebars update in the **same change** as a new page. Moved URLs get redirects, never 404s.
- `docs/compare/` holds the moving guides. Their facts render from `src/data/competitors.json`, a copy of the marketing site's `docs/comparison-hub/competitors.json`; that build refuses a copy that differs. `yarn build` refuses a third-party link on a guide without `nofollow`.
- `yarn build` IS the link checker (`onBrokenLinks` + `onBrokenAnchors` both `throw`).

## Blog

`blog/` holds the team's posts, one `.md` each (front matter: `slug`, `title`, `description`, `authors: [team]`, `image`,
`date`). `markdown.format` is `detect`, so a `.md` post marks its excerpt with `<!-- truncate -->` after the opening line. Each
image goes in `static/img/social/`. Empty, the blog stays off; the first post turns on the blog, its RSS and Atom feeds
(`/blog/rss.xml`, beside the release feed `/feed.xml`), its search index, its sitemap entries (dated from git; `/blog` by its
newest post), its Blog group on `/sitemap` and Posts on `/feed`, and the Blog links. The words live in `src/data/blog.ts`
(2026-11-22). `plugins/site-pages.ts` normalises CRLF when it reads the changelog, so a Windows checkout builds.

## Commands

```bash
yarn install
yarn build      # the gate — must exit 0
yarn serve      # verify the real build
yarn typecheck
```

**Never start a dev server automatically.** `yarn build` (+ `yarn serve`) only.

## Boundaries

- `../macleanup` is **READ-ONLY** from this repo. Source content from it; never edit it.
- Global rules are **pointed at, never copied**: `~/.claude/rules/docs-sites.md` (the governing law),
  `~/.claude/rules/manual-tasks.md`, `~/.claude/rules/public-repo-governance.md`.
- Skills: `aoneahsan-cccs-docusaurus`, `-markdown`, `-documentation`, `-copywriting`.

## Version drift

The site documents **macleanup 5.3.3**. When the package publishes a new version, update
`PKG_VERSION` in `docusaurus.config.ts`, the version line in `docs/intro.md`, `docs/changelog.md`, and
`static/llms.txt` in the same change.

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
| 2026-12-21 | "DEPLOY THE ABOUT-DEVELOPER PAGES AS EACH FINISHES, I APPROVE" | The `/about-developer` pages (website and docs) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, #5), from `docs/OWNER-VISION.md` and the dated project history | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these pages: each deploys as it is finished. Approved words elsewhere stay as they are. |

## Context budget

| | |
|---|---|
| Last optimized | 2026-12-25 |
| Next routine optimization eligible | 2027-01-24 |
| Guide bytes | 6497 B |
| Covered subtree | Exact repository |
| Method | Already short; nothing to move |
| Fleet record | kept in the private workspace |
