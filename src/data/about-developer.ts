/**
 * The words of /about-developer (aoneahsan-cccs-about-developer), kept out of the page component.
 *
 * The reason comes only from macleanup-root/docs/OWNER-VISION.md (owner, 2026-11-16), inside its claim boundary:
 * his 512 GB Mac is his own result, never a promise, and no competitor price is repeated. Every journey row
 * names where its date was read; nothing is dated from memory. The Person node is the site graph every page
 * carries (src/data/structured-data.ts, from projects-finalization-record/ecosystem/owner-profile.json).
 */

/** The day these words last changed: shown on the page; the sitemap reads the file's git date. */
export const ABOUT_UPDATED = '2026-12-21';

/** One dated milestone. `source` is for the next editor and is not printed. */
export type Milestone = {date: string; tag: string; text: string; source: string};

export const JOURNEY: readonly Milestone[] = [
  {date: '2026-04-17', tag: '4.0.0', text: 'macleanup is rewritten as one self-contained Bash script. All sections share one confirmation helper, and --all no longer runs a destructive section by itself.', source: 'macleanup CHANGELOG.md [4.0.0]'},
  {date: '2026-05-10', tag: '4.3.0', text: 'The repository goes public on GitHub; the package is on npm by the same night.', source: 'macleanup 54a9a15 (2026-05-10 00:53 +05:00); npm time.created 2026-05-09T21:43Z (4.3.2)'},
  {date: '2026-06-08', tag: 'app 4.6.0', text: 'A first desktop app for Intel Macs, unsigned. A real run asks for the admin password once; a dry run never asks.', source: 'GitHub release desktop-v4.6.0'},
  {date: '2026-07-25', tag: 'docs', text: 'This documentation site is started, on Docusaurus.', source: 'macleanup-docs cd12641'},
  {date: '2026-10-23', tag: '4.7.0', text: 'Orphan data and app removals stop falling back to permanent deletion. When Finder cannot move an item to the Trash, it stays where it is.', source: 'macleanup CHANGELOG.md [4.7.0]'},
  {date: '2026-10-26', tag: 'website', text: 'The marketing website goes live on Cloudflare Pages.', source: 'macleanup-website 697e227, c46be95'},
  {date: '2026-10-29', tag: '5.0.0', text: 'The command, the script, the data folder and the settings file all take one name: macleanup. The old names are still read during 5.x.', source: 'macleanup CHANGELOG.md [5.0.0]'},
  {date: '2026-10-30', tag: 'app 5.2.0', text: 'The desktop app is rebuilt on Tauri 2 and React, as one universal disk image. It runs the same macleanup.sh you run with npx.', source: 'GitHub release v5.2.0; macleanup-desktop ef978c5'},
  {date: '2026-11-07', tag: 'compare', text: 'Comparison guides for 12 other Mac cleaners, each fact sourced and dated.', source: 'macleanup-website 1f0974c'},
  {date: '2026-11-17', tag: 'app 5.3.8', text: 'A new version reaches the app as soon as it is published, rather than at the next periodic check.', source: 'GitHub release v5.3.8'},
  {date: '2026-11-22', tag: 'app 5.3.12', text: 'The newest desktop release when this page was written; it keeps the Update link visible in a narrow window.', source: 'GitHub release v5.3.12'},
];

/** How it is built: a heading and the plain facts under it. */
export const BUILT: ReadonlyArray<{title: string; body: string}> = [
  {title: 'A script you can read', body: 'macleanup.sh and its ordered modules in lib/, each file under 500 lines, plus a short Node launcher for npx. It runs on macOS 11 or later with bash 3.2 or later, under the MIT licence.'},
  {title: 'Preview first', body: '--dry-run reports the paths a run would remove and removes none. Normal logs and reports may still be written to ~/.macleanup/.'},
  {title: 'Three recovery tiers', body: 'Sections 12, 21 and 24 move items to the Trash. Every other deletion is direct, so a backup is the only way back; the page on what gets deleted lists each section.'},
  {title: 'One engine, two front ends', body: 'The Mac app (Tauri 2 and React) starts the same script and reads its --json-events stream, then keeps a receipt for each run.'},
  {title: 'Accounts and updates', body: 'Sign-in, plans and synced history live on Supabase. App updates come through a signed updater.'},
  {title: 'No paths for the assistant', body: 'The in-app assistant is given section numbers, sizes and counts. It is never given a file path.'},
];

/** Followed links to his own sites; the first is this site's own list. */
export const MORE_LINKS: ReadonlyArray<{href: string; label: string; line: string}> = [
  {href: '/ecosystem', label: 'More apps by Ahsan Mahmood', line: 'His other apps and packages, each with one line on what it does.'},
  {href: 'https://aoneahsan.com/projects', label: "Ahsan's projects", line: 'The full list, on aoneahsan.com.'},
  {href: 'https://aoneahsan.com/projects/com.aoneahsan.macleanup', label: 'The macleanup project page', line: 'macleanup as written up on his own site.'},
  {href: 'https://zaions.com/', label: 'Zaions', line: 'The name his products are published under.'},
  {href: 'https://github.com/aoneahsan', label: 'GitHub', line: 'Public source, the macleanup script and this site among it.'},
  {href: 'https://www.linkedin.com/in/aoneahsan', label: 'LinkedIn', line: 'His work history and current work.'},
];
