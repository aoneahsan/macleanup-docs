/**
 * The docs home's long guide (owner, 21 December 2026: a home of 3,000 words or more, written for someone using
 * macleanup). Setup, a first task, the concepts, the flags people reach for, where files live, a glossary and a
 * troubleshooting map. Every line restates a page it links to; nothing here is a claim those pages do not make.
 * Rendered by `src/components/DocsHomeGuide`.
 */

/** A row of plain text cells; a cell that starts with "`" and ends with "`" renders as code. */
export type GuideRow = readonly string[];

/** A linked page: label and route on this docs site. */
export type GuideLink = {label: string; to: string};

export const SETUP_LEAD: readonly string[] = [
  'macleanup runs on macOS 11 or later, on Apple silicon and Intel, with the bash 3.2 that Apple ships. It refuses to start on any other system, so there is nothing to configure for Linux or Windows. Pick one of three ways to run it; the arguments are the same in all three, and every example in these docs works with any of them.',
  'Your logs and reports are written to ~/.macleanup/ in your home folder, never inside an npm cache, so they survive every run whichever way you start it.',
];

export const SETUP_METHODS: readonly GuideRow[] = [
  ['npx, nothing installed', '`npx macleanup`', 'Node.js 14 or later', 'Trying it, or running it now and then'],
  ['A global npm install', '`npm install -g macleanup`', 'Node.js 14 or later', 'Regular runs, cron and launchd'],
  ['A git checkout', '`./macleanup.sh`', 'Nothing beyond bash', 'Reading the source before the first run'],
  ['The Mac app', 'macleanup.dmg', 'macOS 11 or later', 'A window with a gauge, ledger and receipts'],
];

export const SETUP_AFTER: readonly string[] = [
  'Check the install with macleanup --version and macleanup --list. Neither deletes anything, and the list is the quickest way to learn the section numbers.',
  'Defaults can live in ~/.macleanuprc, one key = value per line, or wherever MACLEANUP_RC points. A flag you type wins over an environment variable, which wins over the file, which wins over the built-in default. Unknown keys are ignored.',
];

export const SETUP_LINKS: readonly GuideLink[] = [
  {label: 'Installation', to: '/getting-started/installation'},
  {label: 'Configuration', to: '/reference/configuration'},
  {label: 'Install the Mac app', to: '/desktop-app/install'},
];

/** A step of the worked first task: its title, the command, and what to look for. */
export type TaskStep = {title: string; command: string; body: string};

export const FIRST_TASK_LEAD =
  'A common first job: a developer Mac is short of space and you suspect caches and old builds. These steps stay in preview until step 6, and each one narrows the choice before anything is removed.';

export const FIRST_TASK: readonly TaskStep[] = [
  {title: 'See where the space went', command: 'macleanup --profile audit --dry-run', body: 'The audit profile runs system health, orphaned app data, large files, idle apps, the launch-items audit and a disk-usage report. With --dry-run it deletes nothing. Open ~/.macleanup/reports/ and read the disk-usage report first.'},
  {title: 'Preview the developer profile', command: 'macleanup --profile dev --dry-run', body: 'The dev profile is sections 1, 2, 3, 4 and 23: Xcode, Android and Gradle, package managers, Docker, and stale build folders. The preview prints each path and an estimate of the space it would free.'},
  {title: 'Protect what you are working on', command: 'macleanup --profile dev --exclude-path "$HOME/Code/active" --dry-run', body: 'Section 23 deletes build folders for good. Keep active projects out with --exclude-path, which applies to every section, and preview again to see them drop off the list.'},
  {title: 'Tighten the age threshold', command: 'macleanup --only 23 --stale-build-days 120 --dry-run', body: 'A higher threshold selects fewer folders. Check the new list; lowering a threshold can widen a section far more than you expect.'},
  {title: 'Run the caches first', command: 'macleanup --only 1,2,3', body: 'Caches rebuild when the tools need them, though some downloads may be needed again. Each section asks before it acts; answer each prompt yourself on a first run.'},
  {title: 'Then the build folders', command: 'macleanup --only 23 --stale-build-days 120', body: 'Only folders untouched for the whole threshold are removed, and only inside your scan roots. A deleted node_modules comes back with your package manager while the lockfile still resolves.'},
  {title: 'Check the result', command: 'df -h / && macleanup --stats', body: 'df shows free space now; --stats shows what has run and where the logs are. If free space did not move, Time Machine local snapshots may still hold the files.'},
];

/** How to read a preview, and where a preview stops being a guarantee (from Preview with --dry-run). */
export const PREVIEW_LEAD =
  'A preview is a strong promise about what macleanup will do, and a weak one about your disk. Read its output with these limits in mind.';

export const PREVIEW_POINTS: readonly {title: string; body: string}[] = [
  {title: 'What the output shows', body: 'Each destructive step prints a [dry-run] line with the path it would remove. Sections that choose items, such as orphaned data, idle apps, stale builds and large files, list their candidates by name. The run ends with an estimate of the space it would free, measured since 4.6.1.'},
  {title: 'It is a snapshot', body: 'The preview reflects your disk at that moment. Open a file afterwards and its access time changes, so it may no longer qualify on the real run, or the reverse.'},
  {title: 'A real run can find more', body: 'Files keep ageing past a threshold between the two runs. If a while has passed, preview again before the real run.'},
  {title: 'Interactive sections still ask', body: 'The preview shows the candidate list; on the real run you choose from it. What you select is what goes.'},
  {title: 'It cannot judge for you', body: 'macleanup can tell you a folder has not been touched in 200 days. It cannot tell you whether you still need it.'},
  {title: 'It is not a backup', body: 'Keep a separate, current backup before a large run. If Time Machine is set up, tmutil snapshot asks for a local snapshot, which helps but does not replace that backup.'},
];

/** A concept card: its heading and what it means in practice. */
export type Concept = {id: string; title: string; body: string};

export const CONCEPTS: readonly Concept[] = [
  {id: 'c-selection', title: 'Nothing runs unless you select it', body: 'Sections run only when you choose them: from the interactive menu, by number with --only, or as part of --all or a profile. --exclude removes sections from any selection.'},
  {id: 'c-confirmation', title: 'Destructive steps ask first', body: 'A section that deletes asks [y/N] before it acts. --yes answers for you in a batch. Section 14 asks for a typed yes and needs a restart afterwards.'},
  {id: 'c-preview', title: 'A preview deletes nothing', body: '--dry-run makes every destructive step print what it would remove. It combines with every flag and always wins. It still writes the session log and any reports.'},
  {id: 'c-deep', title: 'The deep gate', body: 'Sections 6, 10, 11, 14, 21 and 24 are refused in a batch unless --yes comes with --i-understand-deep. Section 25 needs the pair before it removes launch items. --all never selects them.'},
  {id: 'c-tiers', title: 'Three recovery tiers', body: 'Routine direct removal (mostly caches that rebuild), moved to the Trash (sections 12, 21 and 24), and permanent removal where your own backup is the only way back.'},
  {id: 'c-two-conditions', title: 'The two-condition rule', body: 'In sections 12, 21, 23 and 24 an item is removed automatically only when no installed tool uses it and it has been untouched for the full idle threshold.'},
  {id: 'c-thresholds', title: 'Thresholds decide what counts as old', body: 'Ages default to 100 days: --cache-age-days, --idle-days, --threshold, --stale-build-days and --large-file-days. Section 24 also uses --large-file-size-gb, 1 by default.'},
  {id: 'c-scan-roots', title: 'Scan roots fence the file search', body: 'Sections 23 and 24 search only their scan roots, found automatically or set with --scan-roots. When it finds none, section 23 stops instead of searching your whole home folder, and it never enters toolchain folders such as ~/.bun or ~/.volta.'},
  {id: 'c-sudo', title: 'Sudo sections are skipped whole', body: 'Sections that need root are skipped, never half-run, when sudo is unavailable or --no-sudo is set. The Mac app asks for the password through MACLEANUP_ASKPASS.'},
  {id: 'c-reports', title: 'Reports only look', body: 'Sections 0, 15, 18 and 26 write dated text files to ~/.macleanup/reports/ and change nothing. Section 25 reports too, and removes launch items only when confirmed.'},
  {id: 'c-events', title: 'Machine-readable output', body: '--json prints a one-line summary at the end; --json-events streams one event per line during the run. A path appears only in the local stream, log and report.'},
  {id: 'c-one-folder', title: 'One folder for both tools', body: 'The script and the Mac app share ~/.macleanup/, so logs, reports, receipts and archives from either sit in one place, and one history covers both.'},
];

export const COMMON_FLAGS: readonly GuideRow[] = [
  ['`--list`', 'Print all 28 sections and exit', 'off'],
  ['`--dry-run`', 'Preview: report what would go, delete nothing', 'off'],
  ['`--all`', 'The safe batch: 0, 3, 5, 7, 8, 9, 15, 18, 22, 26', 'off'],
  ['`--only "L"`', 'Run only the listed sections', '—'],
  ['`--exclude "L"`', 'Skip the listed sections', '—'],
  ['`--profile NAME`', 'audit, dev, minimal, cache-only or deep', '—'],
  ['`--yes`', 'Answer the [y/N] prompts for you', 'off'],
  ['`--i-understand-deep`', 'With --yes, allow the deep sections in a batch', 'off'],
  ['`--exclude-path PATH`', 'Never touch PATH or anything under it', '—'],
  ['`--archive-path PATH`', 'Copy PATH to ~/.macleanup/archives/ before removal', '—'],
  ['`--no-sudo`', 'Skip every section that needs root', 'off'],
  ['`--json`', 'One-line JSON summary on stdout', 'off'],
  ['`--stats`', 'Show run history under ~/.macleanup', 'off'],
  ['`--prune-history N`', 'Delete logs and reports older than N days', '90'],
];

export const ON_DISK: readonly GuideRow[] = [
  ['`~/.macleanup/logs/`', 'A dated log for every session, previews included', '--logs-dir or MACLEANUP_LOGS_DIR'],
  ['`~/.macleanup/reports/`', 'Dated text reports from the report sections', '--reports-dir or MACLEANUP_REPORTS_DIR'],
  ['`~/.macleanup/archives/`', 'Copies made by --archive-path and the Mac app\'s archive choice', '—'],
  ['`~/.macleanuprc`', 'Your defaults, one key = value per line', 'MACLEANUP_RC'],
];

/** A glossary entry. */
export type Term = {term: string; meaning: string};

export const GLOSSARY: readonly Term[] = [
  {term: 'Section', meaning: 'One numbered job from 0 to 27, such as section 3 for package-manager caches. Selections, profiles and reports are all lists of section numbers.'},
  {term: 'Safe batch', meaning: 'What --all selects. The name describes the selection rule; several of its sections still delete caches and logs directly.'},
  {term: 'Deep section', meaning: 'One of 6, 10, 11, 14, 21 and 24, which a batch runs only with both --yes and --i-understand-deep.'},
  {term: 'Real run', meaning: 'A run that changes files. The Mac app\'s Free plan counts these; previews and reports never count.'},
  {term: 'Idle threshold', meaning: 'How long an item must sit untouched before sections 12, 21, 23 and 24 treat it as unused. Build folders and large files are judged by both access and modification time.'},
  {term: 'Orphaned app data', meaning: 'Support files, caches and containers left by an app that is no longer installed. Section 12 finds them and moves your choice to the Trash.'},
  {term: 'Stale build artefact', meaning: 'A build folder such as node_modules, vendor, dist, .next, target or Pods, untouched for --stale-build-days. Section 23 deletes these for good.'},
  {term: 'Purgeable space', meaning: 'Space macOS can release on its own. Section 22 asks it to; the Mac app\'s gauge shows the amount separately.'},
  {term: 'Snapshot-held space', meaning: 'Space Time Machine local snapshots still hold. Deleted files inside a snapshot do not free space until the snapshot goes.'},
  {term: 'Ledger', meaning: 'The Mac app\'s list of every path and size before a run, with keep, archive or delete on rows that may be the only copy.'},
  {term: 'Receipt', meaning: 'The Mac app\'s record after a run: attempted, completed, skipped and failed sections, with free space before and after.'},
];

export const TROUBLE_MAP: readonly {symptom: string; where: GuideLink}[] = [
  {symptom: 'npx: command not found, or the macleanup command is missing after npm install -g', where: {label: 'Troubleshooting: install and invocation', to: '/troubleshooting'}},
  {symptom: 'A section finds nothing, though the files are there', where: {label: 'Troubleshooting: a section finds nothing', to: '/troubleshooting'}},
  {symptom: 'Section 23 says no scan roots were found', where: {label: 'Troubleshooting: a section finds nothing', to: '/troubleshooting'}},
  {symptom: 'A deep section was refused in a batch', where: {label: 'The safety model', to: '/before-you-run/safety-model'}},
  {symptom: 'A section was skipped with a sudo message', where: {label: 'Troubleshooting: deletions that did not take effect', to: '/troubleshooting'}},
  {symptom: 'Free space did not change after a cleanup', where: {label: 'Troubleshooting: snapshots and the Trash', to: '/troubleshooting'}},
  {symptom: 'Something you needed was removed', where: {label: 'Recovery', to: '/recovery'}},
  {symptom: 'Developer tools vanished after section 23 on 4.3.0', where: {label: 'Recovery: the 4.3.0 incident', to: '/recovery'}},
  {symptom: 'Logs and reports keep piling up', where: {label: 'Reports and logs', to: '/reference/reports-and-logs'}},
  {symptom: 'macOS will not open the Mac app the first time', where: {label: 'Install the Mac app', to: '/desktop-app/install'}},
  {symptom: 'The Mac app skips protected folders', where: {label: 'Full Disk Access', to: '/desktop-app/install'}},
];

export const HELP_LEAD: readonly string[] = [
  'Still stuck: macleanup --stats shows what has run and where the logs are, and macleanup --check-update asks npm whether a newer version exists. macleanup --report-issue opens a pre-filled GitHub issue with locally gathered details, and copies the last 50 lines of your most recent log to the clipboard when pbcopy is available.',
  'For a security problem, do not open a public issue; the about page says how to report it privately. For anything about plans, accounts or the Mac app download, the macleanup website has the current answer.',
];
