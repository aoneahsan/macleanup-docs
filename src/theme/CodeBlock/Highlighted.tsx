import type {ComponentProps, ComponentType} from 'react';
import {Prism} from 'prism-react-renderer';
import type CodeBlockType from '@theme/CodeBlock';
import Original from '@theme-original/CodeBlock';
import includeLanguages from '@theme/prism-include-languages';

// What the theme did at start-up: teach the highlighter `themeConfig.prism.additionalLanguages`, before the first block.
includeLanguages(Prism);

const Highlighted = Original as ComponentType<ComponentProps<typeof CodeBlockType>>;
export default Highlighted;
