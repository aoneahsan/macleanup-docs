import type {ReactNode} from 'react';
import Footer from '@theme-original/Footer';
import type FooterType from '@theme/Footer';
import type {WrapperProps} from '@docusaurus/types';
import {useLocation} from '@docusaurus/router';
import MoreApps from '@site/src/components/MoreApps';

type Props = WrapperProps<typeof FooterType>;

/**
 * The theme footer, with "More apps by Ahsan Mahmood" above it on every page except /ecosystem,
 * which already lists every product.
 */
export default function FooterWrapper(props: Props): ReactNode {
  const {pathname} = useLocation();
  return (
    <>
      {/^\/ecosystem\/?$/.test(pathname) ? null : <MoreApps />}
      <Footer {...props} />
    </>
  );
}
