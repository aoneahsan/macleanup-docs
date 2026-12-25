import type {ReactNode} from 'react';
import Footer from '@theme-original/Footer';
import type FooterType from '@theme/Footer';
import type {WrapperProps} from '@docusaurus/types';
import {LanguageButton} from '@site/src/components/Languages';
import MoreApps from '@site/src/components/MoreApps';

type Props = WrapperProps<typeof FooterType>;

/** The theme footer, with the "More from Zaions" carousel above it and the language button under it, on every page. */
export default function FooterWrapper(props: Props): ReactNode {
  return (
    <>
      <MoreApps />
      <Footer {...props} />
      <LanguageButton />
    </>
  );
}
