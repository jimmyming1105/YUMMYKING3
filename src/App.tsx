import { useCallback, useEffect, useState } from 'react';
import { Layout, PageRoute } from './components/Layout';
import { UseCase } from './data/products';
import { CatalogPage } from './pages/CatalogPage';
import { GroupOrderPage } from './pages/GroupOrderPage';
import { HomePage } from './pages/HomePage';
import {
  DEFAULT_INQUIRY_ITEMS,
  loadQuoteList,
  QuoteItem,
  saveQuoteList,
} from './utils/quote';

function parseRouteFromLocation(): { route: PageRoute; useCase: UseCase | null; hash: string } {
  const path = window.location.pathname;
  const params = new URLSearchParams(window.location.search);
  const useParam = params.get('use');
  const validUseCase: UseCase | null =
    useParam === 'school' || useParam === 'community' || useParam === 'giftbag'
      ? useParam
      : null;

  if (path.startsWith('/products')) {
    return { route: 'catalog', useCase: validUseCase, hash: '' };
  }
  if (path.startsWith('/group-order')) {
    return { route: 'group-order', useCase: null, hash: '' };
  }
  return { route: 'home', useCase: null, hash: window.location.hash.replace('#', '') };
}

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: '首頁｜御品味零食店 — 學校及社區機構團體訂購',
  catalog: '產品一覽｜御品味零食店',
  'group-order': '團體訂購及查詢｜御品味零食店',
};

export default function App() {
  const initial = parseRouteFromLocation();
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [useCase, setUseCase] = useState<UseCase | null>(initial.useCase);
  const [savedQuoteList, setSavedQuoteList] = useState<QuoteItem[] | null>(() => loadQuoteList());

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    if (route === 'group-order' && savedQuoteList === null) {
      setSavedQuoteList(DEFAULT_INQUIRY_ITEMS);
    }
  }, [route, savedQuoteList]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRouteFromLocation();
      setRoute(parsed.route);
      setUseCase(parsed.useCase);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleUpdateQuoteList = useCallback((nextList: QuoteItem[]) => {
    setSavedQuoteList(nextList);
    saveQuoteList(nextList);
  }, []);

  const handleNavigate = useCallback(
    (nextRoute: PageRoute, options?: { useCase?: UseCase | null; hash?: string }) => {
      const nextUse = options?.useCase ?? null;
      const nextHash = options?.hash ?? '';
      let targetUrl = '/';
      if (nextRoute === 'catalog') {
        targetUrl = nextUse ? `/products?use=${nextUse}` : '/products';
      } else if (nextRoute === 'group-order') {
        targetUrl = '/group-order';
      } else if (nextHash) {
        targetUrl = `/#${nextHash}`;
      }

      if (window.location.pathname + window.location.search + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }

      setRoute(nextRoute);
      setUseCase(nextUse);

      if (nextHash) {
        window.setTimeout(() => {
          document.getElementById(nextHash)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    []
  );

  const quoteList = savedQuoteList ?? [];
  const inquiryItems = savedQuoteList === null ? DEFAULT_INQUIRY_ITEMS : savedQuoteList;

  return (
    <Layout currentRoute={route} quoteList={quoteList} onNavigate={handleNavigate}>
      {route === 'home' && <HomePage onNavigate={handleNavigate} />}
      {route === 'catalog' && (
        <CatalogPage
          initialUseCase={useCase}
          quoteList={quoteList}
          onUpdateQuoteList={handleUpdateQuoteList}
          onNavigate={handleNavigate}
        />
      )}
      {route === 'group-order' && (
        <GroupOrderPage
          items={inquiryItems}
          onUpdateItems={handleUpdateQuoteList}
          onNavigate={handleNavigate}
        />
      )}
    </Layout>
  );
}
