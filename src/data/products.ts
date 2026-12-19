export type ProductCategory = 'all' | 'pastry' | 'candy' | 'giftbag';
export type UseCase = 'school' | 'community' | 'giftbag';

export interface GalleryImage {
  src: string;
  caption: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  individual: boolean;
  isSample: boolean;
  pricePerLb: number | null;
  piecesPerLb: number | null;
  lbsPricingOnly?: boolean;
  pricePerBag?: number;
  img: string;
  imgClass?: string;
  gallery?: GalleryImage[];
  packLabel: string;
  pieceCount: string;
  spec: string;
  allergen?: string;
  desc: string;
  uses: UseCase[];
}

export const BRAND_LOGO_URL = '/assets/aistudio/yummyking_logo_v2.png';

export const HERO_IMAGE_URL = '/assets/aistudio/real_hero_collage.jpg';

export const INNER_BANNER_URL = '/assets/aistudio/real_hero_collage.jpg';

export const DELIVERY_RECORDS = [
  {
    id: 'record-box',
    title: '原箱獨立衛生裝備貨',
    desc: '按團體訂購箱數包裝，隨貨附上御品味零食店正式單據。',
  },
  {
    id: 'record-receipt',
    title: '按機構訂單分裝及收據',
    desc: '提供合樣版正式收據及轉帳資料，方便學校與中心報銷。',
  },
  {
    id: 'record-van',
    title: '順豐運送，最快第2日到貨',
    desc: '按活動日期準時配送至學校、社福機構或社區中心。',
  },
  {
    id: 'record-event',
    title: '學校及中心派發實況',
    desc: '獨立包裝衛生易分派，適合長者聚會、親子日及新春活動。',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'yau-gok-single',
    name: '獨立包裝角仔（花生芝麻）',
    category: 'pastry',
    individual: true,
    isSample: false,
    pricePerLb: 46,
    piecesPerLb: 33,
    img: '/assets/aistudio/real_yau_gok.jpg',
    packLabel: 'HK$46.00／磅｜單件獨立包裝',
    pieceCount: '1 磅約 33 粒（±2 粒左右）',
    spec: '單件透明獨立包裝・HK$46.00／磅（1 磅約 33 粒 ±2 粒）',
    desc: '經典花生芝麻角仔，單件獨立密封包裝衛生方便，適合學校、幼稚園及社區中心按人頭派發。角仔內含有花生。',
    uses: ['school', 'community'],
  },
  {
    id: 'siu-hau-jou-single',
    name: '獨立包裝笑口棗',
    category: 'pastry',
    individual: true,
    isSample: false,
    pricePerLb: 46,
    piecesPerLb: 42,
    img: '/assets/aistudio/real_siu_hau_jou.jpg',
    packLabel: 'HK$46.00／磅｜單件獨立包裝',
    pieceCount: '1 磅約 42 粒（±2 粒左右）',
    spec: '單件透明獨立包裝・HK$46.00／磅（1 磅約 42 粒 ±2 粒）',
    desc: '傳統白芝麻笑口棗，獨立小包裝易於分派，適合課堂體驗、長者茶聚及新春活動。',
    uses: ['school', 'community'],
  },
  {
    id: 'gold-coin-medium',
    name: '中金幣（賀年金幣朱古力）',
    category: 'candy',
    individual: true,
    isSample: false,
    pricePerLb: 68,
    piecesPerLb: 108,
    img: '/assets/aistudio/real_gold_coins.jpg',
    packLabel: 'HK$68.00／磅｜獨立箔紙包裝',
    pieceCount: '1 磅約 108 粒（±2 粒左右）',
    spec: '金色箔紙獨立包裝・HK$68.00／磅（1 磅約 108 粒 ±2 粒）',
    desc: '細粒裝賀年中金幣，每磅粒數多，特別適合幼稚園、小學派發利是小禮物或全盒添置。',
    uses: ['school', 'community'],
  },
  {
    id: 'gold-coin-large',
    name: '大金幣（賀年金幣朱古力）',
    category: 'candy',
    individual: true,
    isSample: false,
    pricePerLb: 68,
    piecesPerLb: 60,
    img: '/assets/aistudio/real_gold_coins.jpg',
    packLabel: 'HK$68.00／磅｜獨立箔紙包裝',
    pieceCount: '1 磅約 60 粒（±2 粒左右）',
    spec: '金色箔紙獨立包裝・HK$68.00／磅（1 磅約 60 粒 ±2 粒）',
    desc: '大尺寸賀年大金幣，賣相大方得體，適合禮物包配搭及節慶活動派發。',
    uses: ['school', 'community'],
  },
  {
    id: 'gold-ingot',
    name: '金元寶（賀年朱古力）',
    category: 'candy',
    individual: true,
    isSample: false,
    pricePerLb: 68,
    piecesPerLb: 67,
    img: '/assets/aistudio/real_gold_coins.jpg',
    packLabel: 'HK$68.00／磅｜獨立箔紙包裝',
    pieceCount: '1 磅約 67 粒（±2 粒左右）',
    spec: '金色元寶獨立包裝・HK$68.00／磅（1 磅約 67 粒 ±2 粒）',
    desc: '金元寶造型喜慶應節，適合社區中心長者聚會、機構迎春活動及禮袋點綴。',
    uses: ['school', 'community'],
  },
  {
    id: 'gold-peanut',
    name: '金花生（賀年花生造型朱古力）',
    category: 'candy',
    individual: true,
    isSample: false,
    pricePerLb: null,
    piecesPerLb: null,
    img: '/assets/aistudio/real_gold_coins.jpg',
    packLabel: '獨立箔紙包裝｜歡迎查詢報價',
    pieceCount: '每磅價錢及粒數請向商戶查詢',
    spec: '金色箔紙花生造型獨立包裝・歡迎查詢磅數及粒數',
    desc: '立體金色箔紙花生造型賀年朱古力，獨立衛生包裝，適合學校新春活動、社區中心派發及全盒配搭。',
    uses: ['school', 'community'],
  },
  {
    id: 'mix-candy-46',
    name: '糖果任揀（散裝獨立包裝糖果）',
    category: 'candy',
    individual: true,
    isSample: false,
    pricePerLb: 46,
    piecesPerLb: null,
    lbsPricingOnly: true,
    img: '/assets/aistudio/real_candy_wall.jpg',
    gallery: [
      { src: '/assets/aistudio/real_candy_wall.jpg', caption: '門市散裝糖果牆實拍（$46／磅・$23／半磅）' },
      { src: '/assets/aistudio/real_candy_lot100.jpg', caption: 'Lot 100 一百分果汁軟糖（多款果味）' },
      { src: '/assets/aistudio/real_candy_burger.jpg', caption: '漢堡包軟糖（獨立包裝）' },
      { src: '/assets/aistudio/real_candy_plum.jpg', caption: '小貝京梅糖（獨立包裝）' },
      { src: '/assets/aistudio/real_candy_citrus.jpg', caption: '檸檬片糖（彩色包裝）' },
      { src: '/assets/aistudio/real_candy_baribari.jpg', caption: 'ばりばり條裝汽水餅糖（獨立包裝）' },
    ],
    packLabel: 'HK$46.00／磅｜多款糖果任揀',
    pieceCount: '1 磅約 46–80 粒不等（視乎款式）',
    spec: 'HK$46.00／磅（半磅 HK$23）｜獨立包裝散裝糖果任揀',
    desc: '多款獨立包裝糖果自由任揀，包括 Lot 100 果汁軟糖、漢堡包軟糖、小貝京梅糖、檸檬片糖、ばりばり汽水餅糖及各款賀年糖果等。點擊「查看詳情」可瀏覽更多實拍糖果款式！',
    uses: ['school', 'community', 'giftbag'],
  },
  {
    id: 'golden-eagle-bag',
    name: '金鷹朱古力（袋裝金幣）',
    category: 'candy',
    individual: true,
    isSample: false,
    pricePerLb: null,
    piecesPerLb: null,
    pricePerBag: 12,
    img: '/assets/aistudio/real_golden_eagle_bag.jpg',
    gallery: [
      { src: '/assets/aistudio/real_golden_eagle_bag.jpg', caption: '袋裝金鷹金幣朱古力' },
      { src: '/assets/aistudio/real_golden_eagle_detail.jpg', caption: '實物包裝及營養標籤（淨重 64.8g）' },
    ],
    packLabel: 'HK$12.00／袋｜網袋獨立金幣',
    pieceCount: '每袋獨立網袋裝（淨重約 64.8g・HK$12／袋）',
    spec: 'HK$12.00／袋・淨重 64.8g・適合幼稚園、小學及社區活動派發',
    desc: '金鷹袋裝金幣朱古力，每袋 HK$12，網袋包裝方便派發或放入賀年禮物包。',
    uses: ['school', 'community', 'giftbag'],
  },
  {
    id: 'gift-bag-standard',
    name: '賀年零食禮袋（可按預算配搭）',
    category: 'giftbag',
    individual: true,
    isSample: true,
    pricePerLb: null,
    piecesPerLb: null,
    img: '/assets/aistudio/real_gift_bag_collage.jpg',
    packLabel: '禮袋組合｜內含獨立包裝',
    pieceCount: '可自由配搭角仔、笑口棗、金幣／元寶／金花生',
    spec: '按每份預算及人數配搭（歡迎聯絡查詢）',
    desc: '預先配搭多款獨立包裝賀年食品，省卻機構自行分裝時間，適合親子同樂日及會員禮品。',
    uses: ['giftbag', 'school', 'community'],
  },
];

export interface HomeModalEntry {
  key: string;
  title: string;
  pack: string;
  img: string;
  gallery?: GalleryImage[];
  desc: string;
  allergen?: string;
}

export const HOME_POPULAR_MODAL_DATA: Record<string, HomeModalEntry> = {
  'yau-gok': {
    key: 'yau-gok',
    title: '獨立包裝角仔（花生芝麻）',
    pack: 'HK$46.00／磅｜1 磅約 33 粒（±2 粒）',
    img: '/assets/aistudio/real_yau_gok.jpg',
    desc: '經典花生芝麻角仔，單件獨立密封包裝衛生方便，適合學校及社區機構按人頭派發。角仔內含有花生。',
  },
  'siu-hau-jou': {
    key: 'siu-hau-jou',
    title: '獨立包裝笑口棗',
    pack: 'HK$46.00／磅｜1 磅約 42 粒（±2 粒）',
    img: '/assets/aistudio/real_siu_hau_jou.jpg',
    desc: '傳統白芝麻笑口棗，單件獨立包裝，適合新春聚會、長者茶聚及校園分享。',
  },
  'chinese-candy': {
    key: 'chinese-candy',
    title: '金幣／金元寶／金花生系列',
    pack: 'HK$68.00／磅（金幣／元寶）｜獨立箔紙包裝',
    img: '/assets/aistudio/real_gold_coins.jpg',
    desc: '中金幣 1 磅約 108 粒（±2 粒）、大金幣 1 磅約 60 粒（±2 粒）、金元寶 1 磅約 67 粒（±2 粒）；另有金花生造型朱古力及袋網金鷹金幣可供查詢訂購。',
  },
  'mix-candy': {
    key: 'mix-candy',
    title: '糖果任揀（散裝獨立包裝糖果）',
    pack: 'HK$46.00／磅（半磅 HK$23）｜1 磅約 46–80 粒不等',
    img: '/assets/aistudio/real_candy_wall.jpg',
    gallery: [
      { src: '/assets/aistudio/real_candy_wall.jpg', caption: '門市散裝糖果牆實拍（$46／磅・$23／半磅）' },
      { src: '/assets/aistudio/real_candy_lot100.jpg', caption: 'Lot 100 一百分果汁軟糖（多款果味）' },
      { src: '/assets/aistudio/real_candy_burger.jpg', caption: '漢堡包軟糖（獨立包裝）' },
      { src: '/assets/aistudio/real_candy_plum.jpg', caption: '小貝京梅糖（獨立包裝）' },
      { src: '/assets/aistudio/real_candy_citrus.jpg', caption: '檸檬片糖（彩色包裝）' },
      { src: '/assets/aistudio/real_candy_baribari.jpg', caption: 'ばりばり條裝汽水餅糖（獨立包裝）' },
    ],
    desc: '多款獨立包裝散裝糖果自由任揀，1 磅約 46–80 粒不等（視乎所選糖果大細及重量）。可點選下方縮圖預覽各款實拍糖果！',
  },
  'gift-bag': {
    key: 'gift-bag',
    title: '賀年零食禮袋（示意圖）',
    pack: '禮袋組合｜按預算配搭',
    img: '/assets/aistudio/real_gift_bag_collage.jpg',
    desc: '可按每份預算自由配搭角仔、笑口棗、糖果任揀、金幣、金花生及金元寶。',
  },
};

export const REFERENCE_PRICE_LIST = [
  { name: '角仔（花生芝麻）', price: 'HK$46／磅', note: '1 磅約 33 粒（±2 粒）' },
  { name: '笑口棗', price: 'HK$46／磅', note: '1 磅約 42 粒（±2 粒）' },
  { name: '糖果任揀（散裝獨立包裝）', price: 'HK$46／磅', note: '1 磅約 46–80 粒不等（半磅 $23）' },
  { name: '中金幣', price: 'HK$68／磅', note: '1 磅約 108 粒（±2 粒）' },
  { name: '大金幣', price: 'HK$68／磅', note: '1 磅約 60 粒（±2 粒）' },
  { name: '金元寶', price: 'HK$68／磅', note: '1 磅約 67 粒（±2 粒）' },
  { name: '金鷹朱古力（袋裝金幣）', price: 'HK$12／袋', note: '獨立網袋裝（淨重 64.8g）' },
];

export const FAQ_ITEMS = [
  {
    q: '1. 最低訂購量是多少？',
    a: '視乎產品及包裝而定，請向我們查詢（待商戶確認）。',
  },
  {
    q: '2. 獨立包裝規格如何？',
    a: '提供單件獨立包裝及整批包裝，詳細規格請向我們查詢。',
  },
  {
    q: '3. 食物成分資料？',
    a: '角仔內含有花生，笑口棗含有白芝麻；其他詳細成分資料可向我們查詢。',
  },
  {
    q: '4. 食用期限、保質期及儲存方式？',
    a: '由送貨到地址日起計 3 個月內食用最佳（一般保質期約半年）；請存放於陰涼乾爽處，避免陽光直射及高溫潮濕環境。',
  },
  {
    q: '5. 截單日期？',
    a: '建議最少於活動前一星期確認預訂；由於新春期間各供應及物流單位或有休假及旺季缺貨情況，提早落單可確保貨源充足及準時到貨。',
  },
  {
    q: '6. 取貨或送貨安排？',
    a: '買滿 HK$500 可享順豐免費送貨，未滿 HK$500 運費順豐到付。亦可於我們 3 間實體門市自取（屯門富泰商場 206 鋪、天水圍天澤商場 G10 鋪、天水圍天耀商場 LG09 鋪，門市營業時間：10:00 AM – 8:00 PM）。',
  },
  {
    q: '7. 正式報價單及收據？',
    a: '我們具備多個學校及社區團體合作經驗，可因應機構財務及核數要求提供合樣版的正式報價單及收據，方便機構 Claim 錢報銷。',
  },
  {
    q: '8. 過數轉帳及付款方式？',
    a: '支援轉數快（FPS：107780058）或中銀戶口轉帳（01279400045421，帳戶名稱：Nice Water Snack Company Limited）。',
  },
];

export const STORES = [
  '屯門富泰商場 206 鋪',
  '天水圍天澤商場 G10 鋪',
  '天水圍天耀商場 LG09 鋪',
];

export const DELIVERY_OPTIONS = [
  { value: '門市自取：屯門富泰商場 206 鋪', label: '自取：屯門富泰商場 206 鋪' },
  { value: '門市自取：天水圍天澤商場 G10 鋪', label: '自取：天水圍天澤商場 G10 鋪' },
  { value: '門市自取：天水圍天耀商場 LG09 鋪', label: '自取：天水圍天耀商場 LG09 鋪' },
  {
    value: '安排順豐送貨（買滿 $500 免費送貨，未滿 $500 順豐到付）',
    label: '安排順豐送貨（滿 $500 免運，未滿到付）',
  },
];
