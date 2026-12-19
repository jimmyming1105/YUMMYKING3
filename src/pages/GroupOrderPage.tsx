import { useMemo, useRef, useState } from 'react';
import { PageRoute } from '../components/Layout';
import { ResilientImage } from '../components/ResilientImage';
import { FacebookLogo, InstagramLogo, WhatsAppLogo } from '../components/SocialIcons';
import { DELIVERY_OPTIONS, INNER_BANNER_URL, STORES, UseCase } from '../data/products';
import {
  buildInquiryWhatsAppUrl,
  formatPounds,
  getItemCalc,
  getItemDisplayQty,
  QuoteItem,
  resolvePricing,
} from '../utils/quote';

interface GroupOrderPageProps {
  items: QuoteItem[];
  onUpdateItems: (nextItems: QuoteItem[]) => void;
  onNavigate: (route: PageRoute, options?: { useCase?: UseCase | null; hash?: string }) => void;
}

export function GroupOrderPage({ items, onUpdateItems, onNavigate }: GroupOrderPageProps) {
  const [orgName, setOrgName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [delivery, setDelivery] = useState(DELIVERY_OPTIONS[0].value);
  const [remarks, setRemarks] = useState('');

  const [errors, setErrors] = useState<{
    orgName: boolean;
    contactName: boolean;
  }>({
    orgName: false,
    contactName: false,
  });

  const [hasBannerError, setHasBannerError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const errorBannerRef = useRef<HTMLDivElement>(null);

  const totals = useMemo(() => {
    let totalPrice = 0;
    let totalLbs = 0;
    let totalBags = 0;
    let hasUnpriced = false;

    items.forEach((item) => {
      const calc = getItemCalc(item);
      if (calc) {
        totalPrice += calc.subtotal;
        totalLbs += calc.lbs;
        if (calc.bags) totalBags += calc.bags;
      } else {
        hasUnpriced = true;
      }
    });

    return { totalPrice, totalLbs, totalBags, hasUnpriced };
  }, [items]);

  const updateItemName = (idx: number, val: string) => {
    const next = [...items];
    next[idx] = { ...next[idx], name: val };
    onUpdateItems(next);
  };

  const updateItemPieces = (idx: number, val: string) => {
    const n = parseInt(val, 10);
    const next = [...items];
    const current = {
      ...next[idx],
      pieces: Number.isFinite(n) && n > 0 ? n : null,
      undetermined: false,
    };
    const calc = getItemCalc(current);
    if (calc && calc.pieces) {
      current.lbs = calc.lbs;
      current.subtotal = calc.subtotal;
      current.qty = `${calc.pieces} 粒（需 ${formatPounds(calc.lbs)}・HK$${calc.subtotal.toFixed(2)}）`;
    } else {
      current.lbs = 0;
      current.subtotal = 0;
      current.qty = '';
    }
    next[idx] = current;
    onUpdateItems(next);
  };

  const updateItemBags = (idx: number, val: string) => {
    const n = parseInt(val, 10);
    const next = [...items];
    const current = {
      ...next[idx],
      bags: Number.isFinite(n) && n > 0 ? n : null,
      undetermined: false,
    };
    const calc = getItemCalc(current);
    if (calc && calc.bags) {
      current.lbs = 0;
      current.subtotal = calc.subtotal;
      current.qty = `${calc.bags} 袋（HK$${calc.subtotal.toFixed(2)}）`;
    } else {
      current.lbs = 0;
      current.subtotal = 0;
      current.qty = '';
    }
    next[idx] = current;
    onUpdateItems(next);
  };

  const updateItemLbs = (idx: number, val: string) => {
    const n = parseFloat(val);
    const next = [...items];
    const current = {
      ...next[idx],
      lbs: Number.isFinite(n) && n > 0 ? n : 0,
      undetermined: false,
    };
    const calc = getItemCalc(current);
    if (calc && calc.lbs > 0) {
      current.lbs = calc.lbs;
      current.subtotal = calc.subtotal;
      current.qty = `${formatPounds(calc.lbs)}（HK$${calc.subtotal.toFixed(2)}）`;
    } else {
      current.lbs = 0;
      current.subtotal = 0;
      current.qty = '';
    }
    next[idx] = current;
    onUpdateItems(next);
  };

  const updateItemQty = (idx: number, val: string) => {
    const next = [...items];
    next[idx] = { ...next[idx], qty: val };
    onUpdateItems(next);
  };

  const toggleUndetermined = (idx: number, checked: boolean) => {
    const next = [...items];
    if (checked) {
      next[idx] = {
        ...next[idx],
        undetermined: true,
        qty: '未確定',
        pieces: null,
        bags: null,
        lbs: 0,
        subtotal: 0,
      };
    } else {
      next[idx] = {
        ...next[idx],
        undetermined: false,
      };
    }
    onUpdateItems(next);
  };

  const removeItem = (idx: number) => {
    const next = items.filter((_, i) => i !== idx);
    onUpdateItems(next);
  };

  const addEmptyItem = () => {
    onUpdateItems([
      ...items,
      {
        id: 'custom-' + Date.now(),
        name: '其他產品（請填寫）',
        qty: '未確定',
        lbs: 0,
        subtotal: 0,
        undetermined: true,
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = {
      orgName: !orgName.trim(),
      contactName: !contactName.trim(),
    };
    setErrors(nextErrors);

    const hasError = Object.values(nextErrors).some(Boolean);
    setHasBannerError(hasError);
    if (hasError) {
      window.setTimeout(() => {
        errorBannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 20);
      return;
    }
    setSubmitted(true);
  };

  const whatsappUrl = buildInquiryWhatsAppUrl({
    orgName,
    contactName,
    contactInfo,
    eventDate,
    delivery,
    remarks,
    items,
  });

  const itemSummaryText =
    items.map((i) => `${i.name}（${getItemDisplayQty(i)}）`).join('；') || '未指定';

  const shippingNote =
    totals.totalPrice >= 500
      ? '｜已滿 HK$500：可享順豐免費送貨'
      : `｜未滿 HK$500：順豐運費到付（差 HK$${(500 - totals.totalPrice).toFixed(2)} 免運）`;

  const poundsSummaryLine =
    totals.totalLbs > 0 || totals.totalBags > 0
      ? `預計合共：${totals.totalLbs > 0 ? formatPounds(totals.totalLbs) : ''}${
          totals.totalLbs > 0 && totals.totalBags > 0 ? ' ＋ ' : ''
        }${totals.totalBags > 0 ? `${totals.totalBags} 袋` : ''}${
          totals.hasUnpriced ? '（另含待報價／未確定項目）' : ''
        }${shippingNote}`
      : '輸入預計粒數或袋數後，系統會自動換算磅數及總數價錢（買滿 HK$500 順豐免運）';

  return (
    <>
      {/* Inner Banner */}
      <section className="relative border-b border-light-outline-variant bg-light-surface-container-low overflow-hidden">
        <ResilientImage
          src={INNER_BANNER_URL}
          alt=""
          ariaHidden
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative bg-light-surface/80">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 md:py-12 flex flex-col gap-3">
            <span className="font-label text-label-sm text-light-primary">
              GROUP ORDER INQUIRY
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
              索取團體訂購報價
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
              核對好貨單即可按「WhatsApp 65361497」查詢；如有需要亦可補充以下資料（聯絡電話／電郵及活動日期均為選填）。
            </p>
          </div>
        </div>
      </section>

      {/* Main Form + Direct Contact Sidebar */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <div className="lg:col-span-8">
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 md:p-8 flex flex-col gap-6 shadow-sm"
            >
              {/* Validation Error Banner */}
              {hasBannerError && (
                <div
                  ref={errorBannerRef}
                  className="bg-light-error-container text-light-on-error-container rounded-md p-4 flex items-start gap-3"
                  role="alert"
                >
                  <span
                    className="material-symbols-outlined text-[22px] shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    error
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-title text-title-md">請填寫所有必填欄位</span>
                    <span className="font-body text-body-md">
                      標有 * 的欄位為必填項目，請檢查以下紅色提示欄。
                    </span>
                  </div>
                </div>
              )}

              {/* Selected Products Editable List */}
              <div className="flex flex-col gap-3 pb-6 border-b border-light-outline-variant">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    已選產品及預計數量
                  </h2>
                  <a
                    href="/products"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('catalog', { useCase: null });
                    }}
                    className="font-label text-label-lg text-light-primary hover:underline"
                  >
                    + 返回產品一覽挑選更多
                  </a>
                </div>

                <div className="flex flex-col gap-3">
                  {items.length === 0 ? (
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      尚未選擇任何產品，請點擊下方按鈕新增或返回產品一覽挑選。
                    </p>
                  ) : (
                    items.map((item, idx) => {
                      const pricing = resolvePricing(item);
                      const calc = getItemCalc(item);
                      const isBagPriced = Boolean(pricing?.pricePerBag);
                      const isLbsOnly = Boolean(pricing?.lbsPricingOnly && pricing?.pricePerLb);
                      const isLbPriced = Boolean(pricing?.pricePerLb && pricing?.piecesPerLb);
                      const piecesVal =
                        item.pieces != null
                          ? String(item.pieces)
                          : isLbPriced && !item.undetermined
                            ? String(parseInt(String(item.qty || ''), 10) || '')
                            : '';
                      const lbsVal =
                        item.lbs && item.lbs > 0 && !item.undetermined ? String(item.lbs) : '';
                      const bagsVal =
                        item.bags != null
                          ? String(item.bags)
                          : isBagPriced && !item.undetermined
                            ? String(parseInt(String(item.qty || ''), 10) || '')
                            : '';

                      let badgeText = '按預算另行報價';
                      if (item.undetermined) {
                        badgeText = '未確定數量';
                      } else if (calc && calc.bags) {
                        badgeText = `${calc.bags} 袋・HK$${calc.subtotal.toFixed(2)}`;
                      } else if (calc && isLbsOnly) {
                        badgeText = `${formatPounds(calc.lbs)}・HK$${calc.subtotal.toFixed(2)}`;
                      } else if (calc) {
                        badgeText = `需 ${formatPounds(calc.lbs)}・HK$${calc.subtotal.toFixed(2)}`;
                      } else if (isBagPriced) {
                        badgeText = '請輸入袋數';
                      } else if (isLbsOnly) {
                        badgeText = '請輸入磅數（最低半磅）';
                      } else if (isLbPriced) {
                        badgeText = '請輸入粒數（最低半磅）';
                      }

                      return (
                        <div
                          key={`${item.id}-${idx}`}
                          className="p-3.5 rounded border border-light-outline-variant bg-light-surface-container-low grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                        >
                          <div className="sm:col-span-4">
                            <input
                              type="text"
                              value={item.name}
                              onChange={(e) => updateItemName(idx, e.target.value)}
                              aria-label="產品名稱"
                              className="w-full min-h-[40px] px-3 py-1.5 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md"
                            />
                            {isLbPriced && pricing && (
                              <span className="block mt-1 font-label text-label-sm text-light-on-surface-variant tabular-nums">
                                ${pricing.pricePerLb}/磅（1磅約{pricing.piecesPerLb}粒）
                              </span>
                            )}
                            {isLbsOnly && pricing && (
                              <span className="block mt-1 font-label text-label-sm text-light-on-surface-variant tabular-nums">
                                ${pricing.pricePerLb}/磅（1磅約46–80粒不等）
                              </span>
                            )}
                            {isBagPriced && pricing && (
                              <span className="block mt-1 font-label text-label-sm text-light-on-surface-variant tabular-nums">
                                ${pricing.pricePerBag}/袋（獨立網袋裝）
                              </span>
                            )}
                          </div>

                          <div className="sm:col-span-3">
                            {isLbPriced ? (
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="number"
                                  min={1}
                                  step={1}
                                  value={item.undetermined ? '' : piecesVal}
                                  disabled={item.undetermined}
                                  placeholder={item.undetermined ? '未確定' : '輸入粒數'}
                                  onChange={(e) => updateItemPieces(idx, e.target.value)}
                                  aria-label="預計粒數"
                                  className="w-full min-h-[40px] px-3 py-1.5 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md disabled:bg-light-surface-container-high tabular-nums"
                                />
                                <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                                  粒
                                </span>
                              </div>
                            ) : isLbsOnly ? (
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="number"
                                  min={0.5}
                                  step={0.5}
                                  value={item.undetermined ? '' : lbsVal}
                                  disabled={item.undetermined}
                                  placeholder={item.undetermined ? '未確定' : '輸入磅數'}
                                  onChange={(e) => updateItemLbs(idx, e.target.value)}
                                  aria-label="預計磅數"
                                  className="w-full min-h-[40px] px-3 py-1.5 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md disabled:bg-light-surface-container-high tabular-nums"
                                />
                                <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                                  磅
                                </span>
                              </div>
                            ) : isBagPriced ? (
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="number"
                                  min={1}
                                  step={1}
                                  value={item.undetermined ? '' : bagsVal}
                                  disabled={item.undetermined}
                                  placeholder={item.undetermined ? '未確定' : '輸入袋數'}
                                  onChange={(e) => updateItemBags(idx, e.target.value)}
                                  aria-label="預計袋數"
                                  className="w-full min-h-[40px] px-3 py-1.5 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md disabled:bg-light-surface-container-high tabular-nums"
                                />
                                <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                                  袋
                                </span>
                              </div>
                            ) : (
                              <input
                                type="text"
                                value={item.undetermined ? '' : item.qty || ''}
                                disabled={item.undetermined}
                                placeholder={item.undetermined ? '未確定數量' : '預計數量'}
                                onChange={(e) => updateItemQty(idx, e.target.value)}
                                aria-label="預計數量"
                                className="w-full min-h-[40px] px-3 py-1.5 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md disabled:bg-light-surface-container-high"
                              />
                            )}
                          </div>

                          <div className="sm:col-span-3">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm tabular-nums ${
                                calc ? 'text-light-primary' : 'text-light-on-surface-variant'
                              }`}
                            >
                              {badgeText}
                            </span>
                          </div>

                          <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2">
                            <label className="flex items-center gap-1.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={item.undetermined}
                                onChange={(e) => toggleUndetermined(idx, e.target.checked)}
                                className="rounded border-light-outline text-light-primary"
                              />
                              <span className="font-label text-label-sm text-light-on-surface whitespace-nowrap">
                                未確定
                              </span>
                            </label>
                            <button
                              type="button"
                              onClick={() => removeItem(idx)}
                              aria-label="移除項目"
                              className="w-9 h-9 rounded flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container"
                            >
                              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                                delete
                              </span>
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="bg-light-secondary-container/40 border border-light-outline-variant rounded-md px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      最低單位為半磅（不足半磅亦作半磅計）
                    </span>
                    <span className="font-body text-body-md text-light-on-surface tabular-nums">
                      {poundsSummaryLine}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-label text-label-lg text-light-on-surface">
                      預計總數價錢：
                    </span>
                    <span className="font-headline text-headline-md text-light-primary tabular-nums">
                      HK${totals.totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={addEmptyItem}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-1.5 rounded border border-light-outline text-light-on-surface hover:bg-light-surface-container-low font-label text-label-sm"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      add
                    </span>
                    <span>手動新增一項產品</span>
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm font-label text-label-lg transition-colors whitespace-nowrap"
                  >
                    <WhatsAppLogo className="w-5 h-5 shrink-0" />
                    <span>WhatsApp 65361497</span>
                  </a>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  核對以上貨單後，可直接按「WhatsApp 65361497」傳送查詢。如需要正式報價單，可補充以下資料（電話／電郵及活動日期為選填）：
                </p>
              </div>

              {/* Organization & Contact Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    機構／學校名稱 <span className="text-light-primary">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => {
                      setOrgName(e.target.value);
                      if (errors.orgName && e.target.value.trim()) {
                        setErrors((prev) => ({ ...prev, orgName: false }));
                      }
                    }}
                    placeholder="例如：XX 幼稚園 / 家長教師會 / 社區中心"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded border bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary ${
                      errors.orgName ? 'border-light-error' : 'border-light-outline'
                    }`}
                  />
                  {errors.orgName && (
                    <span className="font-body text-body-md text-light-error">
                      請填寫機構或學校名稱
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    聯絡人姓名 <span className="text-light-primary">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => {
                      setContactName(e.target.value);
                      if (errors.contactName && e.target.value.trim()) {
                        setErrors((prev) => ({ ...prev, contactName: false }));
                      }
                    }}
                    placeholder="例如：陳老師 / 李姑娘"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded border bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary ${
                      errors.contactName ? 'border-light-error' : 'border-light-outline'
                    }`}
                  />
                  {errors.contactName && (
                    <span className="font-body text-body-md text-light-error">
                      請填寫聯絡人姓名
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    聯絡電話或電郵 <span className="font-body text-body-md text-light-on-surface-variant">（選填）</span>
                  </span>
                  <input
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="例如：9XXX XXXX 或 order@school.edu.hk（可留空）"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    活動日期 <span className="font-body text-body-md text-light-on-surface-variant">（選填）</span>
                  </span>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              </div>

              {/* Delivery & Store Pickup Preference */}
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-on-surface">
                  取貨或送貨偏好（支援送貨及 3 間門市自取）
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DELIVERY_OPTIONS.map((opt) => (
                    <label
                      key={opt.value}
                      className="flex items-center gap-2.5 p-3.5 rounded border border-light-outline-variant bg-light-surface-container-low cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="delivery"
                        value={opt.value}
                        checked={delivery === opt.value}
                        onChange={(e) => setDelivery(e.target.value)}
                        className="text-light-primary focus:ring-light-primary"
                      />
                      <span className="font-body text-body-md text-light-on-surface">
                        {opt.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Remarks */}
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  備註及其他查詢
                </span>
                <textarea
                  rows={4}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="例如每份預算、禮袋配搭或需要合樣版單據／報價單"
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded bg-[#16A34A] hover:bg-[#15803D] text-white shadow-sm font-label text-label-lg transition-colors whitespace-nowrap"
                >
                  <WhatsAppLogo className="w-5 h-5 shrink-0" />
                  <span>WhatsApp 65361497</span>
                </a>
                <button
                  type="submit"
                  className="min-h-[48px] px-6 py-3 rounded border border-light-primary bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low font-label text-label-lg transition-colors whitespace-nowrap"
                >
                  送出報價查詢（原型示範）
                </button>
              </div>
            </form>
          ) : (
            /* Prototype Submission Result Screen */
            <div className="bg-light-surface-container-lowest border border-gold-accent rounded-lg p-6 md:p-8 flex flex-col gap-5 shadow-sm">
              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-[32px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-1">
                  <span className="self-start px-2.5 py-0.5 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                    原型示範結果畫面
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    已模擬送出團體訂購報價查詢
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    請注意：此網站目前為設計原型示範，尚未接駁實際電郵或後台收件功能；如需即時聯絡商戶，可直接按下方按鈕一鍵 WhatsApp 傳送。
                  </p>
                </div>
              </div>

              <div className="bg-light-surface-container-low rounded-md p-5 flex flex-col gap-2.5 font-body text-body-md text-light-on-surface">
                <div>
                  <strong>機構／學校名稱：</strong>
                  {orgName.trim()}
                </div>
                <div>
                  <strong>聯絡人：</strong>
                  {contactName.trim()}
                </div>
                <div>
                  <strong>聯絡方式：</strong>
                  {contactInfo.trim() || '未填寫'}
                </div>
                <div>
                  <strong>活動日期：</strong>
                  {eventDate || '未填寫'}
                </div>
                <div>
                  <strong>取貨／送貨偏好：</strong>
                  {delivery}
                </div>
                <div>
                  <strong>查詢產品及數量：</strong>
                  {itemSummaryText}
                </div>
                <div className="tabular-nums">
                  <strong>預計總數價錢：</strong>
                  {totals.totalPrice > 0 ? `HK$${totals.totalPrice.toFixed(2)}` : '待商戶報價'}
                </div>
                <div>
                  <strong>備註：</strong>
                  {remarks.trim() || '無'}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-[#16A34A] hover:bg-[#15803D] text-white font-label text-label-lg transition-colors whitespace-nowrap"
                >
                  <WhatsAppLogo className="w-5 h-5 shrink-0" />
                  <span>一鍵 WhatsApp 傳送此清單</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="min-h-[44px] px-6 py-2.5 rounded border border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-lg transition-colors whitespace-nowrap"
                >
                  返回修改查詢資料
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Direct Contact Column */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col gap-4 shadow-sm">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              20 年實體老店・直接聯絡
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              支援送貨及 3 間門市自取，並可提供合樣版正式報價單及收據方便機構 Claim 錢。
            </p>

            <div className="flex flex-col gap-3 pt-1">
              <a
                href="https://wa.me/85265361497"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[24px] shrink-0" aria-hidden="true">
                    chat
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-lg">WhatsApp 即時查詢</span>
                    <span className="font-body text-body-md tabular-nums">6536 1497</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>

              <a
                href="tel:+85265361497"
                className="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3 hover:border-light-primary transition-colors"
              >
                <span
                  className="material-symbols-outlined text-[24px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  call
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    致電查詢（聯絡人：張生）
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                    6536 1497
                  </span>
                </div>
              </a>

              <a
                href="mailto:Jimmycheung@yummykinghk.com"
                className="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3 hover:border-light-primary transition-colors"
              >
                <span
                  className="material-symbols-outlined text-[24px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  mail
                </span>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-label text-label-lg text-light-on-surface">
                    電郵查詢（聯絡人：張生）
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant break-all">
                    Jimmycheung@yummykinghk.com
                  </span>
                </div>
              </a>

              <div className="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-[24px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  storefront
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-lg text-light-on-surface">
                    門市自取地點（3 間分店）
                  </span>
                  <span className="font-label text-label-sm text-light-primary">
                    門市時間：10:00 AM – 8:00 PM
                  </span>
                  {STORES.map((store) => (
                    <span key={store} className="font-body text-body-md text-light-on-surface-variant">
                      {store}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-[24px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  account_balance
                </span>
                <div className="flex flex-col gap-1 tabular-nums">
                  <span className="font-label text-label-lg text-light-on-surface">
                    過數轉帳資料
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    轉數快：107780058
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    中銀戶口：01279400045421
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Nice Water Snack Company Limited
                  </span>
                </div>
              </div>

              <div className="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-[24px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  local_shipping
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-lg text-light-on-surface">
                    順豐送貨收費
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    買滿 HK$500 順豐免費送貨；未滿 HK$500 運費順豐到付。
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://www.facebook.com/yummykinghk"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook：yummykinghk"
                  title="FB：yummykinghk"
                  className="w-11 h-11 inline-flex items-center justify-center rounded border border-light-outline bg-light-surface-container-lowest hover:border-light-primary transition-colors"
                >
                  <FacebookLogo className="w-6 h-6" />
                </a>
                <a
                  href="https://www.instagram.com/yummykinghongkong"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram：yummykinghongkong"
                  title="IG：yummykinghongkong"
                  className="w-11 h-11 inline-flex items-center justify-center rounded border border-light-outline bg-light-surface-container-lowest hover:border-light-primary transition-colors"
                >
                  <InstagramLogo className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
