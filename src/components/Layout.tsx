import { ReactNode, useMemo, useState } from 'react';
import { BRAND_LOGO_URL, UseCase } from '../data/products';
import { buildCatalogWhatsAppUrl, QuoteItem } from '../utils/quote';
import { ResilientImage } from './ResilientImage';
import { FacebookLogo, InstagramLogo, WhatsAppLogo } from './SocialIcons';

export type PageRoute = 'home' | 'catalog' | 'group-order';

interface LayoutProps {
  currentRoute: PageRoute;
  quoteList?: QuoteItem[];
  onNavigate: (route: PageRoute, options?: { useCase?: UseCase | null; hash?: string }) => void;
  children: ReactNode;
}

export function Layout({ currentRoute, quoteList = [], onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const quoteSummary = useMemo(() => {
    let total = 0;
    let hasUnpriced = false;
    quoteList.forEach((item) => {
      if (item.subtotal && item.subtotal > 0) {
        total += item.subtotal;
      } else {
        hasUnpriced = true;
      }
    });
    return { count: quoteList.length, total, hasUnpriced };
  }, [quoteList]);

  const showStickyOrderBar = quoteSummary.count > 0 && currentRoute !== 'group-order';
  const floatingWaHref =
    quoteSummary.count > 0 ? buildCatalogWhatsAppUrl(quoteList) : 'https://wa.me/85265361497';

  const handleNavClick = (
    e: React.MouseEvent,
    route: PageRoute,
    options?: { useCase?: UseCase | null; hash?: string }
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route, options);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Top Announcement Bar */}
      <div className="bg-light-primary text-light-on-primary px-4 py-2 text-center">
        <p className="font-label text-label-sm">
          賀年團體訂購查詢｜御品味零食店 20 年香港實體老店・支援學校及社區機構報價
        </p>
      </div>

      {/* Shared Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 min-h-[80px] py-1.5 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-3 shrink-0"
          >
            <ResilientImage
              src={BRAND_LOGO_URL}
              alt="御品味零食店"
              className="h-14 sm:h-16 md:h-[72px] w-auto object-contain"
            />
            <span className="font-headline text-title-lg text-light-on-surface hidden sm:inline whitespace-nowrap">
              御品味零食店
            </span>
          </a>

          <nav aria-label="主導覽列" className="hidden md:flex items-center gap-7">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, 'home')}
              className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                currentRoute === 'home'
                  ? 'text-light-primary border-b-2 border-light-primary pb-0.5'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              首頁
            </a>
            <a
              href="/products"
              onClick={(e) => handleNavClick(e, 'catalog', { useCase: null })}
              className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                currentRoute === 'catalog'
                  ? 'text-light-primary border-b-2 border-light-primary pb-0.5'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              產品一覽
            </a>
            <a
              href="/group-order"
              onClick={(e) => handleNavClick(e, 'group-order')}
              className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                currentRoute === 'group-order'
                  ? 'text-light-primary border-b-2 border-light-primary pb-0.5'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              團體訂購
            </a>
            <a
              href="/#faq"
              onClick={(e) => handleNavClick(e, 'home', { hash: 'faq' })}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary whitespace-nowrap shrink-0 transition-colors duration-state-change"
            >
              常見問題
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/group-order"
              onClick={(e) => handleNavClick(e, 'group-order')}
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">索取報價</span>
            </a>
            <button
              type="button"
              aria-label="開啟選單"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded text-light-on-surface hover:bg-light-surface-container"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-4">
            <nav className="flex flex-col gap-2">
              <a
                href="/"
                onClick={(e) => handleNavClick(e, 'home')}
                className={`px-3 py-2.5 rounded font-label text-label-lg ${
                  currentRoute === 'home'
                    ? 'bg-light-surface-container-low text-light-primary'
                    : 'hover:bg-light-surface-container-low text-light-on-surface'
                }`}
              >
                首頁
              </a>
              <a
                href="/products"
                onClick={(e) => handleNavClick(e, 'catalog', { useCase: null })}
                className={`px-3 py-2.5 rounded font-label text-label-lg ${
                  currentRoute === 'catalog'
                    ? 'bg-light-surface-container-low text-light-primary'
                    : 'hover:bg-light-surface-container-low text-light-on-surface'
                }`}
              >
                產品一覽
              </a>
              <a
                href="/group-order"
                onClick={(e) => handleNavClick(e, 'group-order')}
                className={`px-3 py-2.5 rounded font-label text-label-lg ${
                  currentRoute === 'group-order'
                    ? 'bg-light-surface-container-low text-light-primary'
                    : 'hover:bg-light-surface-container-low text-light-on-surface'
                }`}
              >
                團體訂購
              </a>
              <a
                href="/#faq"
                onClick={(e) => handleNavClick(e, 'home', { hash: 'faq' })}
                className="px-3 py-2.5 rounded hover:bg-light-surface-container-low font-label text-label-lg text-light-on-surface"
              >
                常見問題
              </a>
              <a
                href="/group-order"
                onClick={(e) => handleNavClick(e, 'group-order')}
                className="mt-2 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                索取報價
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Shared Footer */}
      <footer
        className={`bg-light-inverse-surface text-light-inverse-on-surface pt-12 ${
          showStickyOrderBar ? 'pb-32 md:pb-24' : 'pb-20'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <ResilientImage
                src={BRAND_LOGO_URL}
                alt="御品味零食店"
                className="h-16 sm:h-20 w-auto object-contain bg-light-surface-container-lowest px-3.5 py-2 rounded-md"
              />
              <span className="font-headline text-title-lg text-light-inverse-on-surface">
                御品味零食店
              </span>
            </div>
            <p className="font-body text-body-md text-light-inverse-on-surface">
              開業逾 20 年香港實體老店，專為幼稚園、學校、家長教師會、社區中心及非牟利機構提供中式零食及賀年食品團體訂購，可出合樣版單據方便機構報銷。
            </p>
          </div>
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h3 className="font-label text-label-lg text-light-inverse-on-surface">網站導覽</h3>
            <a
              href="/"
              onClick={(e) => handleNavClick(e, 'home')}
              className="font-body text-body-md text-light-inverse-on-surface hover:underline"
            >
              首頁
            </a>
            <a
              href="/products"
              onClick={(e) => handleNavClick(e, 'catalog', { useCase: null })}
              className="font-body text-body-md text-light-inverse-on-surface hover:underline"
            >
              產品一覽
            </a>
            <a
              href="/group-order"
              onClick={(e) => handleNavClick(e, 'group-order')}
              className="font-body text-body-md text-light-inverse-on-surface hover:underline"
            >
              團體訂購及查詢
            </a>
            <a
              href="/#faq"
              onClick={(e) => handleNavClick(e, 'home', { hash: 'faq' })}
              className="font-body text-body-md text-light-inverse-on-surface hover:underline"
            >
              常見問題
            </a>
          </div>
          <div className="md:col-span-4 flex flex-col gap-2">
            <h3 className="font-label text-label-lg text-light-inverse-on-surface">門市自取及聯絡</h3>
            <p className="font-body text-body-md text-light-inverse-on-surface">
              聯絡人：張生｜電話／WhatsApp：6536 1497
            </p>
            <p className="font-body text-body-md text-light-inverse-on-surface">
              電郵：
              <a
                href="mailto:Jimmycheung@yummykinghk.com"
                className="underline hover:text-gold-tint"
              >
                Jimmycheung@yummykinghk.com
              </a>
            </p>
            <p className="font-body text-body-md text-light-inverse-on-surface">
              門市營業時間：10:00 AM – 8:00 PM
            </p>
            <p className="font-body text-body-md text-light-inverse-on-surface">
              屯門富泰商場 206 鋪
            </p>
            <p className="font-body text-body-md text-light-inverse-on-surface">
              天水圍天澤商場 G10 鋪
            </p>
            <p className="font-body text-body-md text-light-inverse-on-surface">
              天水圍天耀商場 LG09 鋪
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/yummykinghk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook：yummykinghk"
                title="FB：yummykinghk"
                className="w-11 h-11 inline-flex items-center justify-center rounded-md bg-light-surface-container-lowest/10 border border-light-outline hover:bg-light-surface-container-lowest/20 transition-colors"
              >
                <FacebookLogo className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com/yummykinghongkong"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram：yummykinghongkong"
                title="IG：yummykinghongkong"
                className="w-11 h-11 inline-flex items-center justify-center rounded-md bg-light-surface-container-lowest/10 border border-light-outline hover:bg-light-surface-container-lowest/20 transition-colors"
              >
                <InstagramLogo className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom WhatsApp Order Bar (when items are in quote list) */}
      {showStickyOrderBar ? (
        <div
          role="region"
          aria-label="已選貨單 WhatsApp 傳送列"
          className="fixed bottom-0 inset-x-0 z-40 bg-light-surface-container-lowest border-t-2 border-[#16A34A] shadow-[0_-4px_20px_rgba(0,0,0,0.12)]"
        >
          <div className="max-w-[1200px] mx-auto px-3.5 sm:px-4 md:px-6 py-2.5 md:py-3 flex items-center justify-between gap-2.5 sm:gap-4">
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-[12px] font-semibold tabular-nums shrink-0">
                  {quoteSummary.count}
                </span>
                <span className="font-title text-[14px] md:text-title-md text-light-on-surface truncate tabular-nums">
                  {quoteSummary.total > 0
                    ? `HK$${quoteSummary.total.toFixed(2)}${quoteSummary.hasUnpriced ? '＋' : ''}`
                    : `已選 ${quoteSummary.count} 款貨品`}
                </span>
              </div>
              <a
                href="/group-order"
                onClick={(e) => handleNavClick(e, 'group-order')}
                className="font-label text-[12px] text-light-primary hover:underline truncate"
              >
                查看／修改貨單（唔洗填日期或電郵）→
              </a>
            </div>

            <a
              href={floatingWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 md:px-6 py-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm font-label text-[13px] md:text-label-lg whitespace-nowrap shrink-0 transition-colors"
            >
              <WhatsAppLogo className="w-4 h-4 md:w-5 md:h-5 shrink-0" />
              <span className="hidden sm:inline">立即 WhatsApp 傳送貨單給店主</span>
              <span className="sm:hidden">WhatsApp 傳送貨單</span>
            </a>
          </div>
        </div>
      ) : (
        /* Floating Bottom-Left WhatsApp Button (Mobile & Desktop) */
        <a
          href={floatingWaHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="立即 WhatsApp 6536 1497"
          className="fixed bottom-3 left-3 md:bottom-5 md:left-5 z-40 inline-flex items-center gap-1.5 h-9 md:h-10 px-3 md:px-3.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg border border-white/25 transition-transform duration-state-change hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
        >
          <WhatsAppLogo className="w-4 h-4 shrink-0" />
          <span className="font-label text-[12px] md:text-[13px] font-medium leading-none tabular-nums">
            WhatsApp 6536 1497
          </span>
        </a>
      )}
    </div>
  );
}
