import { useEffect, useMemo, useState } from 'react';
import { PageRoute } from '../components/Layout';
import { ProductModal, ProductModalContent } from '../components/ProductModal';
import { ResilientImage } from '../components/ResilientImage';
import { WhatsAppLogo } from '../components/SocialIcons';
import { INNER_BANNER_URL, Product, ProductCategory, PRODUCTS, UseCase } from '../data/products';
import {
  buildCatalogWhatsAppUrl,
  buildQuoteEntryFromProduct,
  calcOrderFromBags,
  calcOrderFromLbs,
  calcOrderFromPieces,
  formatPounds,
  QuoteItem,
} from '../utils/quote';

interface CatalogPageProps {
  initialUseCase: UseCase | null;
  quoteList: QuoteItem[];
  onUpdateQuoteList: (nextList: QuoteItem[]) => void;
  onNavigate: (route: PageRoute, options?: { useCase?: UseCase | null; hash?: string }) => void;
}

const USE_CASE_LABELS: Record<UseCase, string> = {
  school: '已為您篩選適合「學校新春活動」的產品（獨立包裝為主）',
  community: '已為您篩選適合「社區中心節日派發」的產品',
  giftbag: '已為您篩選適合「機構禮物包」的禮袋組合',
};

const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'pastry', label: '角仔及笑口棗' },
  { id: 'candy', label: '中式糖果' },
  { id: 'giftbag', label: '禮袋組合' },
];

export function CatalogPage({
  initialUseCase,
  quoteList,
  onUpdateQuoteList,
  onNavigate,
}: CatalogPageProps) {
  const [activeUse, setActiveUse] = useState<UseCase | null>(initialUseCase);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>(
    initialUseCase === 'giftbag' ? 'giftbag' : 'all'
  );
  const [individualOnly, setIndividualOnly] = useState<boolean>(initialUseCase === 'school');
  const [qtyInputs, setQtyInputs] = useState<Record<string, string>>({});
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    setActiveUse(initialUseCase);
    if (initialUseCase === 'giftbag') {
      setActiveCategory('giftbag');
      setIndividualOnly(false);
    } else if (initialUseCase === 'school') {
      setActiveCategory('all');
      setIndividualOnly(true);
    } else if (initialUseCase === 'community') {
      setActiveCategory('all');
      setIndividualOnly(false);
    }
  }, [initialUseCase]);

  const clearUseCase = () => {
    setActiveUse(null);
    setActiveCategory('all');
    setIndividualOnly(false);
    onNavigate('catalog', { useCase: null });
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (individualOnly && !p.individual) return false;
      if (activeUse && !p.uses.includes(activeUse)) return false;
      return true;
    });
  }, [activeCategory, individualOnly, activeUse]);

  const handleAddToQuote = (product: Product) => {
    const rawVal = qtyInputs[product.id] ?? '';
    const entry = buildQuoteEntryFromProduct(product, rawVal);
    const existingIdx = quoteList.findIndex((item) => item.id === product.id);
    const nextList = [...quoteList];
    if (existingIdx >= 0) {
      nextList[existingIdx] = entry;
    } else {
      nextList.push(entry);
    }
    onUpdateQuoteList(nextList);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1400);
  };

  const quoteSummaryText = useMemo(() => {
    if (quoteList.length === 0) return '報價清單：尚未加入產品';
    let total = 0;
    let hasUnpriced = false;
    const names = quoteList
      .map((i) => {
        if (i.subtotal && i.subtotal > 0) {
          total += i.subtotal;
        } else {
          hasUnpriced = true;
        }
        return `${i.name}（${i.qty}）`;
      })
      .join('、');

    const shippingNote =
      total >= 500
        ? '（已滿 $500 享順豐免費送貨）'
        : total > 0
          ? `（未滿 $500 順豐到付，差 HK$${(500 - total).toFixed(2)} 免運）`
          : '';
    const totalSuffix =
      total > 0
        ? `｜預計總數價錢：HK$${total.toFixed(2)}${hasUnpriced ? '（未含待報價項目）' : ''}${shippingNote}`
        : '';
    return `已選 ${quoteList.length} 款產品：${names}${totalSuffix}`;
  }, [quoteList]);

  const modalContent: ProductModalContent | null = selectedProduct
    ? {
        title: selectedProduct.name,
        pack: selectedProduct.packLabel,
        img: selectedProduct.img,
        imgClass: selectedProduct.imgClass,
        gallery: selectedProduct.gallery,
        desc: selectedProduct.desc,
        spec: `${selectedProduct.spec}｜${selectedProduct.pieceCount}`,
        allergen: selectedProduct.allergen,
      }
    : null;

  return (
    <>
      {/* Inner Page Banner */}
      <section className="relative border-b border-light-outline-variant bg-light-surface-container-low overflow-hidden">
        <ResilientImage
          src={INNER_BANNER_URL}
          alt=""
          ariaHidden
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative bg-light-surface/75">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 md:py-12 flex flex-col gap-3">
            <span className="font-label text-label-sm text-light-primary">PRODUCT CATALOG</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
              產品一覽｜賀年食品及中式零食
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
              可按分類或「獨立包裝」篩選產品，填寫預計數量並一次過加入報價清單，帶往團體訂購表單查詢。
            </p>
          </div>
        </div>
      </section>

      {/* Active Use-Case Notice */}
      {activeUse && USE_CASE_LABELS[activeUse] && (
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 pt-6">
          <div className="bg-light-secondary-container text-light-on-secondary-container rounded-md px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <span className="font-label text-label-lg">{USE_CASE_LABELS[activeUse]}</span>
            <button
              type="button"
              onClick={clearUseCase}
              className="font-label text-label-sm underline cursor-pointer"
            >
              顯示全部用途
            </button>
          </div>
        </div>
      )}

      {/* Filter Controls */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-6 pt-8 pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="產品分類">
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={
                    isSelected
                      ? 'min-h-[44px] px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors whitespace-nowrap shrink-0'
                      : 'min-h-[44px] px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary font-label text-label-lg transition-colors whitespace-nowrap shrink-0'
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <label className="inline-flex items-center gap-2.5 cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-4 py-2.5 min-h-[44px] self-start md:self-auto">
            <input
              type="checkbox"
              checked={individualOnly}
              onChange={(e) => setIndividualOnly(e.target.checked)}
              className="rounded border-light-outline text-light-primary focus:ring-light-primary"
            />
            <span className="font-label text-label-lg text-light-on-surface whitespace-nowrap">
              只看獨立包裝
            </span>
          </label>
        </div>
      </section>

      {/* Quote List Summary Bar */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-6 pb-6">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-5 py-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span
              className="material-symbols-outlined text-[24px] text-light-primary shrink-0"
              aria-hidden="true"
            >
              shopping_bag
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-title text-title-md text-light-on-surface tabular-nums">
                {quoteSummaryText}
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                加入貨單後，直接按綠色「WhatsApp 傳送貨單」即可聯絡店主（唔洗填日期或電郵）
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildCatalogWhatsAppUrl(quoteList)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#16A34A] hover:bg-[#15803D] text-white font-label text-label-lg transition-colors whitespace-nowrap shadow-sm"
            >
              <WhatsAppLogo className="w-5 h-5 shrink-0" />
              <span>立即 WhatsApp 傳送貨單</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('group-order')}
              className="min-h-[44px] px-5 py-2.5 rounded border border-light-primary bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low font-label text-label-lg transition-colors whitespace-nowrap"
            >
              查看／修改貨單
            </button>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-6 pb-12">
        {filteredProducts.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 text-center flex flex-col items-center gap-4">
            <p className="font-body text-body-lg text-light-on-surface-variant">
              沒有符合篩選條件的產品，請重設篩選條件再試。
            </p>
            <button
              type="button"
              onClick={clearUseCase}
              className="min-h-[44px] px-5 py-2 rounded border border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-lg"
            >
              重設篩選條件
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProducts.map((p) => {
              const isNumberInput = Boolean(p.piecesPerLb || p.pricePerBag || p.lbsPricingOnly);
              const isLbsInput = Boolean(p.lbsPricingOnly);
              const qtyLabel = p.piecesPerLb
                ? '預計粒數'
                : p.lbsPricingOnly
                  ? '預計磅數'
                  : p.pricePerBag
                    ? '預計袋數'
                    : '預計數量';
              const qtyPlaceholder = p.piecesPerLb
                ? `例如：${p.piecesPerLb} 粒（最低半磅）`
                : p.lbsPricingOnly
                  ? '例如：1 或 0.5（$46／磅）'
                  : p.pricePerBag
                    ? '例如：10 袋（$12／袋）'
                    : p.category === 'giftbag'
                      ? '例如：50 份 或 未確定'
                      : '例如：2 磅 或 50 粒';

              const rawVal = qtyInputs[p.id] ?? '';
              const calcPieces = p.piecesPerLb
                ? calcOrderFromPieces(rawVal.trim(), p.piecesPerLb, p.pricePerLb)
                : null;
              const calcLbs = p.lbsPricingOnly
                ? calcOrderFromLbs(rawVal.trim(), p.pricePerLb)
                : null;
              const calcBags = p.pricePerBag
                ? calcOrderFromBags(rawVal.trim(), p.pricePerBag)
                : null;

              let estimateText =
                p.category === 'giftbag'
                  ? '禮袋按每份預算配搭，將另行報價'
                  : '填寫預計數量後將由專人確認粒數及報價';
              let hasCalculated = false;
              if (p.piecesPerLb) {
                if (calcPieces) {
                  estimateText = `需訂購：${formatPounds(calcPieces.lbs)}（約 HK$${calcPieces.subtotal.toFixed(2)}）`;
                  hasCalculated = true;
                } else {
                  estimateText = '輸入粒數自動換算磅數（最低半磅）及金額';
                }
              } else if (p.lbsPricingOnly) {
                if (calcLbs) {
                  estimateText = `需訂購：${formatPounds(calcLbs.lbs)}（HK$${calcLbs.subtotal.toFixed(2)}・約 ${Math.round(calcLbs.lbs * 46)}–${Math.round(calcLbs.lbs * 80)} 粒）`;
                  hasCalculated = true;
                } else {
                  estimateText = '輸入磅數自動計算金額（最低半磅 $23／1磅 $46）';
                }
              } else if (p.pricePerBag) {
                if (calcBags) {
                  estimateText = `需訂購：${calcBags.bags} 袋（共 HK$${calcBags.subtotal.toFixed(2)}）`;
                  hasCalculated = true;
                } else {
                  estimateText = '輸入袋數自動計算金額（HK$12.00／袋）';
                }
              }

              const justAdded = recentlyAddedId === p.id;

              return (
                <article
                  key={p.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full shadow-sm"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden shrink-0 bg-light-surface-container">
                    <ResilientImage
                      src={p.img}
                      alt={p.name}
                      className={`w-full h-full ${p.imgClass || 'object-cover object-center'}`}
                    />
                    {p.isSample && (
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-sm">
                        示意圖
                      </span>
                    )}
                    {p.gallery && p.gallery.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(p)}
                        className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded bg-light-inverse-surface/85 text-light-inverse-on-surface font-label text-[12px] flex items-center gap-1 hover:bg-light-inverse-surface"
                      >
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          photo_library
                        </span>
                        <span>{p.gallery.length} 張實拍圖</span>
                      </button>
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-1 gap-3">
                    <span className="self-start px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                      {p.packLabel}
                    </span>
                    <h2 className="font-title text-title-lg text-light-on-surface">{p.name}</h2>
                    <p className="font-label text-label-sm text-light-primary bg-light-surface-container-low px-3 py-1.5 rounded tabular-nums">
                      粒數參考：{p.pieceCount}
                    </p>
                    {p.allergen && (
                      <p className="font-label text-label-sm text-light-error bg-light-error-container/50 px-3 py-1.5 rounded">
                        {p.allergen}
                      </p>
                    )}
                    <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                      {p.desc}
                    </p>

                    <div className="pt-2 border-t border-light-surface-container flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <label
                          className="font-label text-label-sm text-light-on-surface-variant shrink-0"
                          htmlFor={`qty-${p.id}`}
                        >
                          {qtyLabel}
                        </label>
                        <input
                          id={`qty-${p.id}`}
                          type={isNumberInput ? 'number' : 'text'}
                          min={isNumberInput ? (isLbsInput ? 0.5 : 1) : undefined}
                          step={isNumberInput ? (isLbsInput ? 0.5 : 1) : undefined}
                          value={rawVal}
                          onChange={(e) =>
                            setQtyInputs((prev) => ({ ...prev, [p.id]: e.target.value }))
                          }
                          placeholder={qtyPlaceholder}
                          className="w-full min-h-[40px] px-3 py-1.5 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                        />
                      </div>
                      <p
                        className={`font-label text-label-sm min-h-[20px] tabular-nums ${
                          hasCalculated ? 'text-light-primary' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {estimateText}
                      </p>
                      <div className="grid grid-cols-2 gap-2 pt-0.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(p)}
                          className="min-h-[44px] px-3 py-2 rounded border border-light-outline text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg transition-colors"
                        >
                          查看詳情
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAddToQuote(p)}
                          className={`min-h-[44px] px-3 py-2 rounded font-label text-label-lg transition-colors ${
                            justAdded
                              ? 'bg-light-secondary text-light-on-secondary'
                              : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                          }`}
                        >
                          {justAdded ? '已加入清單 ✓' : '加入報價清單'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <ProductModal
        open={Boolean(selectedProduct)}
        content={modalContent}
        variant="catalog"
        primaryActionLabel="加入報價清單"
        onPrimaryAction={() => {
          if (selectedProduct) {
            handleAddToQuote(selectedProduct);
          }
          setSelectedProduct(null);
        }}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
