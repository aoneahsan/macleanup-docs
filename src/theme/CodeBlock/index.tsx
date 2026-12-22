import React, {Suspense, lazy, type ComponentProps, type ReactNode} from 'react';
import type CodeBlockType from '@theme/CodeBlock';

const Highlighted = lazy(() => import('./Highlighted'));

/**
 * The theme's code block, highlighter and languages in files of their own. They ran at start-up on every page, while
 * most pages show no code.
 * @param props - the code block props from MDX
 * @returns the rendered code block
 */
export default function CodeBlock(props: ComponentProps<typeof CodeBlockType>): ReactNode {
  return (
    <Suspense fallback={<pre>{props.children}</pre>}>
      <Highlighted {...props} />
    </Suspense>
  );
}
