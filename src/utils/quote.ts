import { Product } from '../data/products';

export interface QuoteItem {
  id: string;
  name: string;
  pieces?: number | null;
  bags?: number | null;
  piecesPerLb?: number | null;
  lbsPricingOnly?: boolean;
  pricePerLb?: number | null;
  pricePerBag?: number | null;
  lbs: number;
  subtotal: number;
  qty: string;
  undetermined: boolean;
}

export interface PricingRule {
  name?: string;
  pricePerLb?: number;
  piecesPerLb?: number;
  lbsPricingOnly?: boolean;
  pricePerBag?: number;
}

export const PRICING_MAP: Record<string, PricingRule> = {
  'yau-gok-single': { name: '獨立包裝角仔（花生芝麻）', pricePerLb: 46, piecesPerLb: 33 },
  'siu-hau-jou-single': { name: '獨立包裝笑口棗', pricePerLb: 46, piecesPerLb: 42 },
  'mix-candy-46': { name: '糖果任揀（散裝獨立包裝糖果）', pricePerLb: 46, lbsPricingOnly: true },
  'gold-coin-medium': { name: '中金幣（賀年金幣朱古力）', pricePerLb: 68, piecesPerLb: 108 },
  'gold-coin-large': { name: '大金幣（賀年金幣朱古力）', pricePerLb: 68, piecesPerLb: 60 },
  'gold-ingot': { name: '金元寶（賀年朱古力）', pricePerLb: 68, piecesPerLb: 67 },
  'golden-eagle-bag': { name: '金鷹朱古力（袋裝金幣）', pricePerBag: 12 },
};

export const QUOTE_STORAGE_KEY = 'hk_snack_quote_list';

export const DEFAULT_INQUIRY_ITEMS: QuoteItem[] = [
  {
    id: 'yau-gok-single',
    name: '獨立包裝角仔（花生芝麻）',
    pricePerLb: 46,
    piecesPerLb: 33,
    pieces: 49,
    lbs: 1.5,
    subtotal: 69,
    qty: '49 粒（需 1 磅半・HK$69.00）',
    undetermined: false,
  },
  {
    id: 'gold-coin-medium',
    name: '中金幣（賀年金幣朱古力）',
    pricePerLb: 68,
    piecesPerLb: 108,
    pieces: 108,
    lbs: 1,
    subtotal: 68,
    qty: '108 粒（需 1 磅・HK$68.00）',
    undetermined: false,
  },
];

export function calcOrderFromPieces(
  pieces: number | string,
  piecesPerLb: number | null | undefined,
  pricePerLb: number | null | undefined
): { pieces: number; lbs: number; subtotal: number } | null {
  const n = Number(pieces);
  if (!Number.isFinite(n) || n <= 0 || !piecesPerLb || !pricePerLb) return null;
  const lbs = Math.max(0.5, Math.ceil((n / piecesPerLb) * 2) / 2);
  const subtotal = lbs * pricePerLb;
  return { pieces: Math.round(n), lbs, subtotal };
}

export function calcOrderFromBags(
  bags: number | string,
  pricePerBag: number | null | undefined
): { bags: number; subtotal: number } | null {
  const n = Number(bags);
  if (!Number.isFinite(n) || n <= 0 || !pricePerBag) return null;
  const qty = Math.round(n);
  return { bags: qty, subtotal: qty * pricePerBag };
}

export function calcOrderFromLbs(
  lbsInput: number | string,
  pricePerLb: number | null | undefined
): { lbs: number; subtotal: number } | null {
  const n = Number(lbsInput);
  if (!Number.isFinite(n) || n <= 0 || !pricePerLb) return null;
  const lbs = Math.max(0.5, Math.ceil(n * 2) / 2);
  return { lbs, subtotal: lbs * pricePerLb };
}

export function formatPounds(lbs: number): string {
  if (lbs === 0.5) return '半磅';
  if (lbs % 1 === 0) return `${lbs} 磅`;
  return `${Math.floor(lbs)} 磅半`;
}

export function resolvePricing(item: Partial<QuoteItem>): PricingRule | null {
  if (item.id && PRICING_MAP[item.id]) return PRICING_MAP[item.id];
  if (item.piecesPerLb && item.pricePerLb) {
    return { piecesPerLb: item.piecesPerLb, pricePerLb: item.pricePerLb };
  }
  if (item.lbsPricingOnly && item.pricePerLb) {
    return { pricePerLb: item.pricePerLb, lbsPricingOnly: true };
  }
  if (item.pricePerBag) {
    return { pricePerBag: item.pricePerBag };
  }
  const name = item.name || '';
  if (name.includes('角仔')) return PRICING_MAP['yau-gok-single'];
  if (name.includes('笑口棗')) return PRICING_MAP['siu-hau-jou-single'];
  if (name.includes('糖果任揀') || name.includes('散裝糖果')) return PRICING_MAP['mix-candy-46'];
  if (name.includes('中金幣')) return PRICING_MAP['gold-coin-medium'];
  if (name.includes('大金幣')) return PRICING_MAP['gold-coin-large'];
  if (name.includes('元寶')) return PRICING_MAP['gold-ingot'];
  if (name.includes('金鷹')) return PRICING_MAP['golden-eagle-bag'];
  return null;
}

export function getItemCalc(
  item: QuoteItem
): { pieces?: number; bags?: number; lbs: number; subtotal: number } | null {
  if (item.undetermined) return null;
  const pricing = resolvePricing(item);
  if (!pricing) return null;
  if (pricing.pricePerBag) {
    const bags =
      item.bags != null ? Number(item.bags) : parseInt(String(item.qty || ''), 10);
    if (!Number.isFinite(bags) || bags <= 0) return null;
    const rounded = Math.round(bags);
    return { bags: rounded, lbs: 0, subtotal: rounded * pricing.pricePerBag };
  }
  if (pricing.lbsPricingOnly && pricing.pricePerLb) {
    const rawLbs =
      item.lbs && item.lbs > 0 ? item.lbs : parseFloat(String(item.qty || ''));
    return calcOrderFromLbs(rawLbs, pricing.pricePerLb);
  }
  const rawPieces =
    item.pieces != null ? item.pieces : parseInt(String(item.qty || ''), 10);
  if (!pricing.piecesPerLb || !pricing.pricePerLb) return null;
  return calcOrderFromPieces(rawPieces, pricing.piecesPerLb, pricing.pricePerLb);
}

export function getItemDisplayQty(item: QuoteItem): string {
  if (item.undetermined) return '未確定';
  const calc = getItemCalc(item);
  if (calc && calc.bags) {
    return `${calc.bags} 袋（HK$${calc.subtotal.toFixed(2)}）`;
  }
  if (calc && calc.pieces) {
    return `${calc.pieces} 粒（需 ${formatPounds(calc.lbs)}・HK$${calc.subtotal.toFixed(2)}）`;
  }
  if (calc && calc.lbs > 0) {
    return `${formatPounds(calc.lbs)}（HK$${calc.subtotal.toFixed(2)}）`;
  }
  return item.qty || '未確定';
}

export function buildQuoteEntryFromProduct(p: Product, rawVal: string): QuoteItem {
  const trimmed = rawVal.trim();
  const calcPieces = p.piecesPerLb
    ? calcOrderFromPieces(trimmed, p.piecesPerLb, p.pricePerLb)
    : null;
  const calcLbs = p.lbsPricingOnly
    ? calcOrderFromLbs(trimmed, p.pricePerLb)
    : null;
  const calcBags = p.pricePerBag
    ? calcOrderFromBags(trimmed, p.pricePerBag)
    : null;

  if (calcPieces) {
    const lbsText = formatPounds(calcPieces.lbs);
    return {
      id: p.id,
      name: p.name,
      pieces: calcPieces.pieces,
      piecesPerLb: p.piecesPerLb,
      pricePerLb: p.pricePerLb,
      lbs: calcPieces.lbs,
      subtotal: calcPieces.subtotal,
      qty: `${calcPieces.pieces} 粒（需 ${lbsText}・HK$${calcPieces.subtotal.toFixed(2)}）`,
      undetermined: false,
    };
  }
  if (calcLbs) {
    const lbsText = formatPounds(calcLbs.lbs);
    return {
      id: p.id,
      name: p.name,
      pieces: null,
      piecesPerLb: null,
      lbsPricingOnly: true,
      pricePerLb: p.pricePerLb,
      lbs: calcLbs.lbs,
      subtotal: calcLbs.subtotal,
      qty: `${lbsText}（HK$${calcLbs.subtotal.toFixed(2)}）`,
      undetermined: false,
    };
  }
  if (calcBags) {
    return {
      id: p.id,
      name: p.name,
      bags: calcBags.bags,
      pricePerBag: p.pricePerBag,
      lbs: 0,
      subtotal: calcBags.subtotal,
      qty: `${calcBags.bags} 袋（HK$${calcBags.subtotal.toFixed(2)}）`,
      undetermined: false,
    };
  }
  if (trimmed && trimmed !== '未確定') {
    return {
      id: p.id,
      name: p.name,
      pieces: null,
      piecesPerLb: p.piecesPerLb,
      pricePerLb: p.pricePerLb,
      pricePerBag: p.pricePerBag || null,
      lbs: 0,
      subtotal: 0,
      qty: trimmed,
      undetermined: false,
    };
  }
  return {
    id: p.id,
    name: p.name,
    pieces: null,
    piecesPerLb: p.piecesPerLb,
    pricePerLb: p.pricePerLb,
    pricePerBag: p.pricePerBag || null,
    lbs: 0,
    subtotal: 0,
    qty: '未確定',
    undetermined: true,
  };
}

export function loadQuoteList(): QuoteItem[] | null {
  try {
    const saved = localStorage.getItem(QUOTE_STORAGE_KEY);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage access issues
  }
  return null;
}

export function saveQuoteList(list: QuoteItem[]): void {
  try {
    localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore storage access issues
  }
}

export function buildCatalogWhatsAppUrl(quoteList: QuoteItem[]): string {
  let total = 0;
  const listText =
    quoteList.length > 0
      ? quoteList
          .map((i, idx) => {
            if (i.subtotal && i.subtotal > 0) total += i.subtotal;
            return `${idx + 1}. ${i.name}（${i.qty}）`;
          })
          .join('\n')
      : '（尚未於網頁加入特定產品，想先查詢團體訂購詳情）';
  const totalLine = total > 0 ? `\n預計總數價錢：HK$${total.toFixed(2)}` : '';
  const msg = `你好！我想查詢賀年及中式零食團體訂購報價：\n\n【已選產品清單】\n${listText}${totalLine}\n\n請問可否提供相關報價及交收安排？`;
  return 'https://wa.me/85265361497?text=' + encodeURIComponent(msg);
}

export function buildInquiryWhatsAppUrl(params: {
  orgName: string;
  contactName: string;
  contactInfo: string;
  eventDate: string;
  delivery: string;
  remarks: string;
  items: QuoteItem[];
}): string {
  let totalPrice = 0;
  const itemSummary =
    params.items
      .map((i, idx) => {
        const calc = getItemCalc(i);
        if (calc) totalPrice += calc.subtotal;
        return `${idx + 1}. ${i.name}（${getItemDisplayQty(i)}）`;
      })
      .join('\n') || '未指定';
  const totalLine =
    totalPrice > 0 ? `\n預計總數價錢：HK$${totalPrice.toFixed(2)}` : '';

  const detailsLines: string[] = [];
  if (params.orgName.trim()) detailsLines.push(`機構／學校：${params.orgName.trim()}`);
  if (params.contactName.trim()) detailsLines.push(`聯絡人：${params.contactName.trim()}`);
  if (params.contactInfo.trim()) detailsLines.push(`聯絡方式：${params.contactInfo.trim()}`);
  if (params.eventDate.trim()) detailsLines.push(`活動日期：${params.eventDate.trim()}`);
  if (params.delivery.trim()) detailsLines.push(`取貨／送貨：${params.delivery.trim()}`);

  const detailsSection =
    detailsLines.length > 0 ? `\n\n【補充資料】\n${detailsLines.join('\n')}` : '';
  const remarksLine = params.remarks.trim() ? `\n\n【備註】${params.remarks.trim()}` : '';

  const msg =
    `你好！我想查詢賀年及中式零食訂購報價：\n\n` +
    `【查詢產品清單】\n${itemSummary}${totalLine}` +
    `${detailsSection}${remarksLine}`;

  return 'https://wa.me/85265361497?text=' + encodeURIComponent(msg);
}
