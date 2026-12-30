import CasePage from './CasePage';
import Home from './Home';
import { cases } from './cases';

// `page` is the data-page attribute on #root: empty for home, else a case slug.
export function Page({ page }: { page: string }) {
  const item = cases.find((c) => c.slug === page);
  return item ? <CasePage item={item} /> : <Home />;
}
