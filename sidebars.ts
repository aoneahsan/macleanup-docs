import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';
import { speakerFor } from './plugins/words';

const say = speakerFor('config');

/**
 * Sidebar layout for macleanup docs.
 *
 * Ordering is deliberate and reflects what the tool is: macleanup DELETES
 * files. 'Before you run' therefore sits ABOVE 'Getting started' — a reader
 * must be able to see what will be removed, and how to preview it, before
 * they are shown how to install and invoke it.
 */
const sidebars: SidebarsConfig = {
  mainSidebar: [
    'intro',
    {
      type: 'category',
      label: say('Before you run'),
      collapsed: false,
      link: {
        type: 'generated-index',
        title: say('Before you run macleanup'),
        description: say('macleanup deletes files. Read these three pages first: what it removes, how to preview a run that deletes nothing, and where the safety rules stop.'),
        slug: '/before-you-run',
      },
      items: [
        'before-you-run/what-gets-deleted',
        'before-you-run/dry-run',
        'before-you-run/safety-model',
      ],
    },
    {
      type: 'category',
      label: say('Getting started'),
      collapsed: false,
      link: {
        type: 'generated-index',
        title: say('Getting started with macleanup'),
        description: say('Install macleanup, or run it with nothing installed, then walk through a first session: preview, audit, one real section, and the interactive menu.'),
        slug: '/getting-started',
      },
      items: ['getting-started/installation', 'getting-started/first-run', 'getting-started/upgrading-to-5'],
    },
    {
      type: 'category',
      label: say('Reference'),
      collapsed: false,
      link: {
        type: 'generated-index',
        title: say('macleanup reference: flags and sections'),
        description: say('Every flag with its default, every section and profile, the config file, where the logs and reports go, and the JSON event stream for scripts.'),
        slug: '/reference',
      },
      items: [
        'reference/cli',
        'reference/sections',
        'reference/profiles',
        'reference/configuration',
        'reference/reports-and-logs',
        'reference/json-events',
      ],
    },
    {
      type: 'category',
      label: say('Desktop app'),
      collapsed: false,
      link: {
        type: 'generated-index',
        title: say('The macleanup desktop app pages'),
        description: say('The macleanup Mac app runs the same script in a window: installing it, what the plans include, what stays on your Mac, the assistant and shortcuts.'),
        slug: '/desktop-app',
      },
      items: [
        'desktop-app/overview',
        'desktop-app/install',
        'desktop-app/plans',
        'desktop-app/privacy',
        'desktop-app/keyboard-shortcuts',
      ],
    },
    'recipes',
    {
      type: 'category',
      label: say('White-label & licensing'),
      collapsed: true,
      link: {
        type: 'generated-index',
        title: say('White-label & licensing'),
        description: say('macleanup under your name: what a white-label licence delivers for the Mac app and command line, updates and renewals, the buyout, and licence checks.'),
        slug: '/white-label',
      },
      items: ['white-label/overview', 'white-label/delivery', 'white-label/updates', 'white-label/verify', 'white-label/faq'],
    },
    {
      type: 'category',
      label: say('Moving to macleanup'),
      collapsed: true,
      link: { type: 'doc', id: 'compare/index' },
      items: [
        'compare/cleanmymac',
        'compare/daisydisk',
        'compare/onyx',
        'compare/appcleaner',
        'compare/ccleaner-mac',
        'compare/pearcleaner',
        'compare/sensei',
        'compare/mackeeper',
        'compare/grandperspective',
        'compare/maccleaner-pro',
        'compare/buhocleaner',
        'compare/mac-cleanup-py',
      ],
    },
    {
      type: 'category',
      label: say('When something goes wrong'),
      collapsed: false,
      link: {
        type: 'generated-index',
        title: say('When something goes wrong'),
        description: say('Fix a problem by its symptom, recover files after a cleanup, and restore developer tools removed by the 4.3.0 section 23 bug, with the commands.'),
        slug: '/help',
      },
      items: ['troubleshooting', 'recovery'],
    },
    'faq',
    'changelog',
    {
      type: 'category',
      label: say('About'),
      collapsed: true,
      items: ['about-the-author'],
    },
  ],
};

export default sidebars;
