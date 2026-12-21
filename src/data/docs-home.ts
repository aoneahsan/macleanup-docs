/**
 * The docs home's own words: the intro, "Start here", "Popular guides" and the FAQ. The page renders them
 * and its FAQPage JSON-LD is built from the same FAQ array, so the markup is the page word for word.
 * Facts come from the docs pages each item links to; nothing here is a claim those pages do not make.
 */

/** The day these words last changed; shown on the page and checked by the SEO contract. */
export const HOME_UPDATED = '2026-12-21';

/** The one-sentence definition from seo/project.seo.json, word for word, shown first under the heading. */
export const HOME_DEFINITION =
  'macleanup is a cleanup tool for Mac users who want to read the paths before anything is deleted: a free command-line script, and a desktop app that runs the same script in a window.';

export const HOME_INTRO: readonly string[] = [
  'This is the manual for macleanup, the macOS cleanup tool that removes caches, logs, temp files, stale build output and the data deleted apps leave behind, one numbered section at a time. It is written for two readers: someone about to run it for the first time who wants to know exactly what will disappear, and someone who already runs it and needs a flag, a profile or a path.',
  'macleanup deletes most of what it removes for good, so these pages put the consequences first. Before you run lists each section\'s deletion method and recovery path. The reference pages give every flag, profile and setting with its default. Help covers recovery, troubleshooting and copy-paste recipes. The desktop app pages cover the Mac app, which runs the same script in a window with a disk gauge and a receipt for every run.',
  'Where a page says an item goes to the Trash, you can put it back until the Trash is emptied. Anywhere else, your own backup is the only way back.',
];

export type HomeLink = {title: string; to: string; line: string};

export const START_HERE: readonly HomeLink[] = [
  {title: 'Read what gets deleted', to: '/before-you-run/what-gets-deleted', line: 'Each section\'s deletion method and recovery path, before anything runs.'},
  {title: 'Preview with --dry-run', to: '/before-you-run/dry-run', line: 'npx macleanup --dry-run --all lists the paths and deletes nothing.'},
  {title: 'Install it', to: '/getting-started/installation', line: 'npx, a global npm install, or a git checkout that needs no Node at all.'},
  {title: 'Your first run', to: '/getting-started/first-run', line: 'Preview, read the report, run one section, then widen.'},
];

export const POPULAR_GUIDES: readonly HomeLink[] = [
  {title: 'The 28 sections', to: '/reference/sections', line: 'What each section removes, whether it needs sudo, and whether it is reversible.'},
  {title: 'CLI reference', to: '/reference/cli', line: 'Every flag with its default, examples and exit codes.'},
  {title: 'Profiles', to: '/reference/profiles', line: 'dev, minimal, cache-only, deep and audit, and which of them delete permanently.'},
  {title: 'Safety model', to: '/before-you-run/safety-model', line: 'The two-condition rule, the deep-section gate, sudo, and where the guarantees stop.'},
  {title: 'Recovery', to: '/recovery', line: 'What to do when a cleanup removed something you needed.'},
  {title: 'Troubleshooting', to: '/troubleshooting', line: 'Install failures, sections that find nothing, permission prompts and slow scans.'},
  {title: 'Recipes', to: '/recipes', line: 'Commands by goal: reclaim developer space, audit first, uninstall an app properly.'},
  {title: 'Configuration', to: '/reference/configuration', line: 'Defaults in ~/.macleanuprc, environment variables, and which one wins.'},
  {title: 'Reports and logs', to: '/reference/reports-and-logs', line: 'Where the dated logs and report files go, and how to move or prune them.'},
  {title: 'The desktop app', to: '/desktop-app/overview', line: 'The disk gauge, the dry-run ledger, receipts, and apps with their leftovers.'},
  {title: 'Install the desktop app', to: '/desktop-app/install', line: 'One disk image for Apple silicon and Intel, Open Anyway, and Full Disk Access.'},
  {title: 'Upgrading to 5.0', to: '/getting-started/upgrading-to-5', line: 'One name everywhere, and what the first 5.x run does with your old folder.'},
];

export type HomeQuestion = {question: string; answer: string; more: {label: string; to: string}};

export const HOME_FAQ: readonly HomeQuestion[] = [
  {
    question: 'Can I undo a macleanup run?',
    answer: 'No. macleanup has no undo command. Sections 12, 21 and 24 move items to the Trash, so those can be put back until the Trash is emptied; everything else is deleted directly, and only your own backup brings it back.',
    more: {label: 'Recovery', to: '/recovery'},
  },
  {
    question: 'Does --dry-run write anything to my Mac?',
    answer: 'It deletes no files. It still writes its normal session log, and several sections write a dated report to ~/.macleanup/reports/.',
    more: {label: 'Preview with --dry-run', to: '/before-you-run/dry-run'},
  },
  {
    question: 'Which sections does --all run?',
    answer: 'The safe batch only: sections 0, 3, 5, 7, 8, 9, 15, 18, 22 and 26. It never selects the six deep sections (6, 10, 11, 14, 21 and 24), even with --yes.',
    more: {label: 'CLI reference', to: '/reference/cli'},
  },
  {
    question: 'Does the script send anything over the network?',
    answer: 'Not during a cleanup. The one exception is the opt-in --check-update, an unauthenticated request to the npm registry for the latest version. Running it with npx also downloads the package from npm before the script starts.',
    more: {label: 'FAQ', to: '/faq'},
  },
  {
    question: 'Is the desktop app documented here too?',
    answer: 'Yes. The app runs the same script, so every section page applies to it. The desktop app pages cover installing it, Full Disk Access, the assistant, plans and keyboard shortcuts.',
    more: {label: 'The desktop app', to: '/desktop-app/overview'},
  },
];
