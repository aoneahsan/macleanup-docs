# Story decisions — macleanup

## 2026-10-23 — Discover draft

Evidence: published package 4.7.0, existing public docs, script behavior and the voice registry. The proposed Bible and fingerprint were inferred from those sources.

## 2026-10-26 — GATE 1 approved

The owner replied: “Approve the draft as written.” This approves the audience, 70/25/5 emotional palette and provisional fingerprint based on existing product copy. Chosen calibration samples remain optional. The owner separately replied “Approve both registry updates,” authorizing this Codex session to edit `~/.claude/story-system/registry/` and `~/.claude/palettes/project-palettes.json`. The voice entry and website primaryHue 169 are now registered.

## 2026-10-26 — GATE 2 approved

The owner replied: “Approve the content map.” The mapped CLI, README, documentation and static marketing surfaces may now be drafted and reviewed. Publication still requires GATE 4; the marketing UI separately follows the click-dummy approval gates.

## 2026-10-26 — Package and docs review; GATE 4 requested

The 4.7.1 release copy names the section 25 path-with-spaces fix and retains the 4.7.0 safety limits. The README and docs now distinguish a dry-run that deletes nothing from one that writes no files: logs and reports may still be written. Recovery copy distinguishes regenerable caches from potentially unique logs and temp files. The docs production build and typecheck pass; the introduction renders its safety warning at desktop and 390 px mobile widths without horizontal overflow. Internal story, tracker and manual-task files are excluded from the build. No invented savings or benchmark claims were added. Product and docs publication await the owner's GATE 4 approval; the marketing site will have its own later approval.

## 2026-10-26 — GATE 4 approved for package and docs

The owner replied: “approve all, finish all remaining work now.” This approves publication of the reviewed 4.7.1 package and docs, including the section 25 two-flag batch removal guard. The package commit `7e02218` was pushed to public `main`; npm accepted the 4.7.1 publication and is processing it. The same reply approves continuation through the marketing click-dummy and deployment gates.

## 2026-10-29 — One name: macleanup

The owner wrote: “please get everything fully on 1 name please, macleanup”, “that is the name, brand, cli command, npx command, and everything related to macleanup” and “make sure it's "macleanup" everywhere please”. The glossary now has one row: `macleanup`, always lowercase, for the product, brand, package, command, script and data folder. The separate command row is removed. macleanup 5.0.0 ships the rename; entries in the changelog before 5.0.0 keep their historical wording, and the upgrading page names the old forms only to explain the migration. The “not a GUI app” limit stays until the desktop app ships, when its own surface rows are added.

## 2026-10-30 — Desktop app, team voice, analytics, backups

- **Desktop app approved and shipped.** The owner approved the desktop dummy (“approve desktop app click-dummy, please plan and get it all developed as best as possible now 100%”); macleanup 5.2.0 ships the app beside the CLI. The glossary's desktop-app surface is live.
- **The product speaks as the macleanup team.** Docs, CLI output, logs and reports name “the macleanup team” with the website, docs and issues page; personal phone, address and profile links are removed. The MIT copyright line keeps the copyright holder's name, because that is a legal fact, not a voice.
- **Analytics (owner's choice of option: “Follow the fleet rule”).** The desktop app and website follow the fleet analytics standard: on by default, told once in the legal bar, no opt-out, never a path, file name or email. The command line stays free of telemetry. Until the analytics IDs exist, nothing is collected, and every surface keeps saying so; the privacy text, the bar line and the “no analytics” claims change in the same release that turns analytics on.
- **The CLI is split into modules** (owner: “Split the CLI too”). Copy says “plain bash in short files” where it said “a single script” or “two readable files”.
- **Backups (owner: “Platform backups only”).** Account data sits in the database host's daily backups for up to 7 days; a deleted account is never restored from them.

## 2026-11-22 — Recovery policy corrected

The production Supabase project is on the Free plan and its backup list was empty. Supabase's Free-plan guidance says automatic backups are unavailable, so the seven-day daily-backup claim above was based on a mistaken assumption. The owner chose “Correct the policy to say no restorable database backup is available (Recommended).” The database note now records that choice; the public Privacy Policy awaits its content-map and publication approvals. The historical 30 October decision remains above to show why the old claim existed.

## 2026-12-24 — Privacy, Terms, Settings and the 5.3.13 note approved

- **GATE 2:** the owner chose "Approve all five" for the Privacy backup and usage rows, the Terms analytics notice, the desktop Settings text and the AI-provider row.
- **GATE 4:** the owner approved the backup text, all four usage texts, the OpenAI sentence and the 5.3.13 release note, each as written in `drafts/privacy-usage-2026-12-24.md`. The home page sentence and the docs privacy page carry the same facts.
- **OpenAI sentence:** the paid-plan fallback exists in the code, but production has no OpenAI key, so it cannot run today. The owner chose to publish the sentence now, worded as "may".
- **Docs counting:** the documentation counts page visits with Google Analytics, without search words. The policy now says so.

## 2026-12-25 — Ten languages

- **The website and the documentation are written in ten languages:** English, 简体中文, हिन्दी, Español, العربية, Français, Português (Brasil), Русский, 日本語 and اردو. English is the source; its pages keep their addresses, and each other language has its own under `/<code>/`.
- **Kept in English everywhere:** macleanup, Zaions, commands, flags, paths, the typed confirmation words, and the plan names Free, Pro and Team. The product words of each language are in the desktop app's `docs/i18n/GLOSSARY.md`, approved 2026-12-24.
- **The voice travels with the text:** no humor near deletion, and the recovery limit is said as plainly in every language as in English.
- **Publication:** the English wording added with the languages waits for GATE 4 with the 5.4.0 release note.
