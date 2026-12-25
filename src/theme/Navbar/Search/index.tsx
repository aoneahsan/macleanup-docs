import type {ReactNode} from 'react';
import Search from '@theme-original/Navbar/Search';
import type SearchType from '@theme/Navbar/Search';
import type {WrapperProps} from '@docusaurus/types';
import {LanguageGlobe} from '@site/src/components/Languages';

type Props = WrapperProps<typeof SearchType>;

/** The header's search with the language globe beside it: the one place the header shows at every width. */
export default function NavbarSearch({children, ...props}: Props): ReactNode {
  return <Search {...props}><span className="navbar-tools"><LanguageGlobe />{children}</span></Search>;
}
