# Search-console fix log — macleanup-docs

Fixed path in every repo (`aoneahsan-cccs-search-issue-remediation`). Newest first. Not published: excluded in
`docusaurus.config.ts`. The audit session retests with the commands under **Retest**.

## Lighter first load · 2026-12-23

Status: live, gh-pages b0b7c06c (main d222e95); 16 files on the live site equal the build.

SEO-33, the accessibility score. The footer is laid out with the page again: held back, the checker saw its links on white.

## Page speed: a lighter start · 2026-12-23

Status: live since 2026-12-23. The live speed check follows on a quiet machine.

React has a file of its own, the code highlighter and its languages come only with a code block, links on screen are
fetched one at a time, and a long page's lower blocks and the footer are laid out as they come near. Start-up script:
539,728 to 446,184 bytes. Section links land where they did at 1440 and 390, and code keeps its colours.

The first release of this (`f1d7d2d`) put the code blocks of 30 pages at the end of the served HTML, where a script moved
them into place. The code block now loads without waiting, so all 55 pages are served with their code where it is read.

Section links on a phone: a link past the held-back blocks could land about 100 px low, because those blocks still had
guessed heights. The whole page is now laid out the moment a section link is followed (`wholePageForLinks.ts`).
30 links on the longest pages were clicked at 390 px before the fix and 25 after: none is off now.

## 2026-12-20 — projects-finalization-record#2: the home-page check

Status: live since 2026-12-20, commit `3bc9713`, gh-pages `dc2f4c0b`. Seen at 1440 and 390; live pages match the build; IndexNow 200.

The roster's `source` line and the hidden-id list no longer name a private repository in the page code (`src/data/ecosystem.json`, `src/components/MoreApps/index.tsx`).

## 2026-12-19 — "More from Zaions" in the owner's order

The vendored roster follows the owner's order of 2026-12-19 (`projects-finalization-record` commit `18807c9`). The band before the footer shows every product with a `mainOrder`, lowest number first, without this host's own product. `/ecosystem` shows every product, main ones first, then the rest by id. aoneahsan.com (button "Visit aoneahsan.com") and SlackVault joined the list, each with a line written for this site.

The build's contract counts the band's followed product links, so a short or missing band stops the build. Retest: open the home page without scripts and compare the band with the roster's `mainOrder`.

## 2026-12-19 — aoneahsan/macleanup-docs#1 (raise indexing odds, part 3): link to the aoneahsan.com project page

**Why.** The search audit's "raise indexing odds" box asks that product, docs and the aoneahsan.com project page link each other both ways with descriptive anchors. The website already links `https://aoneahsan.com/projects/com.aoneahsan.macleanup` (200); the docs did not.

**Fix.** Footer column "Project": "The macleanup project page" (`docusaurus.config.ts:443`), so every page carries it, do-follow.

**Contract.** `plugins/seo-contract.mts:22`, `:66-69` (chained after the build) requires the link on every page and refuses nofollow/ugc/sponsored. Removing it from `build/index.html` fails ("/ index.html: no link to the macleanup project page", exit 1); restored, "seo-contract: 1 locale(s) pass".

**Live proof.** live 2026-12-20 (gh-pages).

## projects-finalization-record#2 (A, B) — docs home as a hub, More apps, publisher graph · 2026-12-18

Status: live-verified 2026-12-19 (commit `ef00db8`, gh-pages `df11934`). `/`, `/ecosystem/`, `sitemap.xml` and `llms.txt` byte-identical to `build/`; zero build warnings, no local paths in client JS; rendered live at 1440 and 390, no overflow, no errors; IndexNow 200 (54 URLs).

Status: **built, live 2026-12-20**. `yarn typecheck` passes (and failed on a planted type error).
`yarn build` passes with zero warnings, ending in "seo-contract: 1 locale(s) pass". The extended contract failed on
the previous `build/` with 62 problems, then on a planted `<div hidden>` around "Start here" and on planted
`<noscript>` words. Rendered at 1440 and 390.

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract |
|---|---|---|---|---|
| (A) docs home distinct from the product home | P30/P32 | hero + cards + one button row; no intro, guides or FAQ | `src/data/docs-home.ts` (intro 3 paragraphs, Start here 4, Popular guides 12, FAQ 5, `HOME_UPDATED`) rendered by `src/pages/index.tsx`; FAQPage built from the same array; new title and description | `plugins/seo-contract-home.mts`: intro 150–250 words, 3–5 steps, 8–12 guides, 4–6 FAQ = FAQPage word for word, visible date = sitemap lastmod, ≥ 500 words, no hidden/inert/noscript/template/closed-details words |
| (B) More apps + /ecosystem | P22 | 1 sibling host | `src/components/MoreApps` (12 products from `src/data/ecosystem.json`, roster `355b5f1`) through `src/theme/Footer/index.tsx` on every page but `/ecosystem`; `src/pages/ecosystem.tsx` (22 products, ItemList); footer "More apps by Ahsan Mahmood" | 8–12 sibling hosts on the home; roster links count as ours in `checkCompareLinks` (`plugins/site-pages.ts`) |
| (B) links to product home, /pricing, download | — | none from the docs home | home "The app and the plans" paragraph; footer Get macleanup gains Download page and Pricing | the three hrefs required |
| Publisher entity | P20 | four headTags, one an Organization named "Ahsan Mahmood" | `src/data/structured-data.ts` `siteGraph()`: Person, Zaions, WebSite, SoftwareApplication (real offers from `pricing.html`), SoftwareSourceCode; copyright "Built by Ahsan Mahmood at Zaions" | every page: Person + Zaions; no SearchAction |
| Sitemap | P06 | — | home lastmod also follows `src/data/docs-home.ts` (`plugins/site-pages.ts`) | sitemap holds every canonical; `onBrokenLinks: 'throw'` asserted |
| llms.txt | AI-05 | no pricing, download or ecosystem | `static/llms.txt` Get macleanup section | — |
| Ecosystem lines unique per host | P22 | the docs copy repeated the website's lines | all 22 lines in `src/data/ecosystem.json` rewritten in this host's family, *how it works under the hood*, from roster facts only; checked against the fleet line set and the website's lines | — |

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| Deploy + live proof | agent may not deploy | main session | publish `build/` to `gh-pages`, then Retest |
| 1 · 13 compare pages | refresh window passed | `/comparison-hub` refresh agent | re-read each competitor's pages |
| 5 · 14 other pages | a planned content batch, not started | owner confirms the batch | a unique angle per page; two inbound links each |
| `/ecosystem/<id>` pages, ten locales | English-only site; locales need an owner decision | owner | decide |
| Offers copied by hand from the website's `pricing.html` | no cross-repo check | main session | re-read on any price change |

### Retest

```bash
H=https://macleanup-docs.aoneahsan.com
for p in / /ecosystem/ /llms.txt /sitemap.xml; do printf '%s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code}' "$H$p")"; done
curl -s "$H/" | grep -o '"@type":"FAQPage"\|"@id":"https://aoneahsan.com/#person"' | sort -u
curl -s "$H/" | grep -c 'More apps by Ahsan Mahmood'
```

## macleanup-docs#1 — URL-level indexing + AEO fix list · 2026-11-27 · commit: see `git log -- docs/search-consoles/fix-log.md`

Status: trailing-slash box and boxes 3, 4 and 6 live-verified, google-pending (IndexNow 200); 1 and 5 Pending; 2 answered by
owner law. `yarn build` (zero warnings) ends with `yarn seo:contract` (`plugins/seo-contract.mts`), which failed on a
planted noindex on `/intro/` and then passed. Rendered `/faq/` at 1440.

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract | Live proof |
|---|---|---|---|---|---|
| Trailing-slash 404 (`/docs/` and every `/x/`) | P26/P31 | `trailingSlash: false` wrote `x.html`; `/docs` itself was never a page here (docs live at the root) | `docusaurus.config.ts` `trailingSlash: true`; `/docs` → `/intro/` (`plugins/seo-redirects.mts`); `plugins/site-pages.ts` follows the `<route>/index.html` layout (compare-link check, `/search/`), and sitemap dates compare routes slashless (`routeKey`) | fails on any `x.html` page, unslashed canonical or sitemap URL | see Retest |
| 3 · 16 tag pages | P32 | thin lists of pages the sidebar already groups | `tags:` → `topics:` in 43 docs (the `/sitemap` chips read it, `topicsOf`); every `/tags/*` redirects to its matching page or `/sitemap` (`plugins/seo-redirects.mts`, new dependency `@docusaurus/plugin-client-redirects`). Not noindexed | each redirect and target checked | `/tags/macos/` → refresh `/sitemap/` |
| 6 · AEO: FAQ without FAQPage | P30 | `/faq` shows 23 questions, no FAQPage | `plugins/faq-schema.ts` reads every `<h3>` question and its answer off the BUILT `/faq/` and writes FAQPage into its head (shared with clearhire-docs), so the markup is the page word for word | build fails if `/faq/` shows no question | see Retest |
| 4 · feeds / llms.txt / sitemap | P33 | machine files; no `.md` mirrors on this host | none needed | — | — |
| 2 · white-label pages | P32 | audit asked for noindex | overruled (owner, 2026-11-27: public pages are never noindexed) | contract: no noindex | — |

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| 1 · 13 compare pages | they carry dated specifics from `src/data/competitors.json`, but the refresh window (14 days) has passed | `/comparison-hub` refresh | re-read each competitor's own pages |
| 5 · 14 other pages | quality and authority signal | content pass | a unique angle per page; two inbound links each |
| Google re-crawl and Validate fix | console | daily audit | Validate fix |

### Retest

```bash
H=https://macleanup-docs.aoneahsan.com
for p in /docs /faq /faq/ /tags/macos/; do printf '%s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$H$p")"; done
curl -s "$H/faq/" | grep -o '"@type":"FAQPage"'
curl -s "$H/sitemap.xml" | grep -oE '<loc>[^<]*</loc>' | grep -vc '/</loc>'   # 0
```

### 2026-12-21 · seo-submit · docs

- IndexNow: 54 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-21 · seo-submit · docs

- IndexNow: 55 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: 55 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-25 · seo-submit · docs

- IndexNow: 748 new or changed addresses in groups of 100, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-25 · seo-submit · docs

- IndexNow: 1 new or changed addresses in groups of 100, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-25 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-26 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
