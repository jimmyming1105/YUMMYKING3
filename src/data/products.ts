export type ProductCategory = 'all' | 'pastry' | 'candy' | 'giftbag';
export type UseCase = 'school' | 'community' | 'giftbag';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  individual: boolean;
  isSample: boolean;
  pricePerLb: number | null;
  piecesPerLb: number | null;
  pricePerBag?: number;
  img: string;
  imgClass?: string;
  packLabel: string;
  pieceCount: string;
  spec: string;
  allergen?: string;
  desc: string;
  uses: UseCase[];
}

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrB2mQ1qMrzlEK0x0RBK90ffzgZoL8jRiXGyK_jXmvWaBumwHFCtBt47rJoePUkuDPm-8WCLFoOHFjVhaX5s2YPy-W3W9FiKQgCBu8wh6NWtcUNXehlV2ObtK28IAMIeRy36ua1KUqNjfWH6uGD727spU8oO3w7CSv9zh7LqFytNID_qy15f6M3anCX05pykKNbRKIQuYt6MPOCnprGD94szDEGUM4S1pBqRwyf1rYiJZOBnZCf3IoVPe-4';

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAjWJv-PhcbvtYJZhoBx-aLSRdLofqLNOgUywyPk8hBFtAVlFrVRS3ZqFUaIjIhU3VZodbESoCFDjz-S4suLtPgAMrKSU_Jaus-R4uZ74HOOw5A-aHn2NHblp1vOtr_US7vrK81R0nndz8igcYuH73O8LpSdRUnWmEmd6_Nw1O_JBaHQ5dvOvWJb7ASmzRylUQqBGmDB-5v0HI5mnEqMdbyEzMFOG7yK-3YG9Wxh_ScNZQVTTT4qARCtz4X1JyLjw';

export const INNER_BANNER_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrB564GVWzJZUQ1wEHDKj3tEbAUWTItOdWBToT1fsasKZNlmfcici1D9YoIEeq8zVNjPIoM2J6zZUWHCNIpjRnai0cs_USi55InGWBls6ABte8eWdphncTtFeazyOrIf_hXJDyet7iseHQdEPm68avUiEkaulS8VFbZaFaiym2AtwngSfcdRBkuMGWGeOilEG-H5CfsBoEZ9rxkp3ykgz5e3OtRnCCo3FZ6i8iYqh3UBxd3hpUnVYHa_7Dlij42C';

export const DELIVERY_RECORDS = [
  {
    id: 'record-box',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDarv9nMiZedeD99ZCReOjXpf-oFV6_8RURCfQIW2mKM1Llb4Ejb6BgqSpC8cXY3LepALIaYIjrf8rlFEG-sKSyv9zSMyvYAUvSBvqCcBQY1wowT7JMx5CoA5Kll4UatjY2aDtiwZqVN6UKpl0pgQixxGk2GeUXPA3UY1FGo_Qk7CxKna2sW65ioLRHiNDfq-u7u125ghU8MfsLKp0AjmtN9NN4jtzBbg7ueJx1tyCSq-Yhn2ezGxsAwjto',
    alt: '原箱衛生獨立裝及御品味零食店正式收據',
    title: '原箱獨立衛生裝備貨',
    desc: '按團體訂購箱數包裝，隨貨附上御品味零食店正式單據。',
  },
  {
    id: 'record-receipt',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAzmVUg0urwFNYVHGAMseu59fu4KM4IN-Z9dKOrujcg9hsRXs_HogbZPQSezfXwhL-_BnFbaQ42LIKisccv0XIxNbS6L5_uqyDTIgAJYzCINlo7-nDaHVn2f8qOjdY5WUINI4lLjioRvm9PXSwL0_gW9qwayVHcfoCWnp5ZxUTIFFZIgIDuAX4vkGEms3rryJzUCDxklGCqrf9J1xpSHwKQMqLEQzEJmcqHTrCr3ozhO7KPCyepNdzHZtdm',
    alt: '笑口棗及中金幣分裝連同 Nice Water Snack Company Limited 單據',
    title: '按機構訂單分裝及收據',
    desc: '提供合樣版正式收據及轉帳資料，方便學校與中心報銷。',
  },
  {
    id: 'record-van',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCiL0u3SPYLdTzSvtemFNjT19qW3XFQXkjASrCo8Lg9zQJYjFfjLrOsyq0sbcMDPhn4z9UxYK382uHMxYg8-qXlPFZzdvfj0Pz1-j2_4a70wHHYMYkTZl7NSRJa88sPj869IFaV_dLpOAKlu5mPw_7t4srwRx7u3i1WTuWN21ztkFJlTznmpndfXJzNYcfN1ux68AmNIkPLKZP8dJk1M_UAcv4k6Lay6urexdt04Wkh-xqcvz7-rJ-6sKM',
    alt: '順豐運送直達香港社區及機構門口',
    title: '順豐運送，最快第2日到貨',
    desc: '按活動日期準時配送至學校、社福機構或社區中心。',
  },
  {
    id: 'record-event',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD2eiHe1TcgwZ1BbDU1pZDzrQRJJZOvkA_J_ibluGZQDARgTTDBPLl01H4Wbzy6m2KYsEV4lXOPHS2TXTUkOfDMq5mlRRbdgrxMYEXmr7I5RpiJNnm_cFEaG-S4Ef0iqRHPQNObOLUfSZBqFyXO33T-cbT5lUub4nM6FNClww0CGsvRmreNUghPw09iD41la0TWs3ZoDRnkVJ6ONU818KFWON88K5t_cLpZTtoOomACuiwGHroj4ZTiTAo',
    alt: '學校及社區中心新春活動派發實況',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDoTN7CVyfRXE3U_pEA3l0EM4W9iJQVXydgKd_Kwc4U1AgeKcUYVAa7MjtUZVj6RWdFLHxjwz9NaJCjVlNQ58lLK0d8ESZyNEDDI4wWrg_Qa4mv-AzzfgrHICG_cnWBBCaftsFdghrpZAn1qViQPPo70Uv35WxY19i1KAPqb0-KWKXn7zRvHjRPYrv8iumvEQPdPMb2a8ocmoxO2jyUj6nihpWGZGkuyVpuow3PleNir22n2DDRVoJ5V_Gt',
    packLabel: 'HK$46.00／磅｜單件獨立包裝',
    pieceCount: '1 磅約 33 粒（±2 粒左右）',
    spec: '單件透明獨立包裝・HK$46.00／磅（1 磅約 33 粒 ±2 粒）',
    allergen: '角仔含有花生，敏感者留意',
    desc: '經典花生芝麻角仔，單件獨立密封包裝衛生方便，適合學校、幼稚園及社區中心按人頭派發。',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBoOLq29ujQ40ZHiKLrpLc0oYXe9YLvLm04FqqGa7pYTjqWu4KIKv0GD5qbSc42QTeTKN6vIKDACjtWXVsNcwTM2ma5JJ0rmCF3i_EAuOiB0TSRUAgRYEu7vR8SZ3q_1msh4c2Yr4kBU84QR2SyUIfiQhW0vFsBidhAeA34DjqlAFJKUKIoIObWU4V3Z9jSXMzPnJJMUKZkFH8SRcCr5Z07Pf4mnPBfsVir3f5FjPY6kUZGaKkVmx_7TCSZ',
    packLabel: 'HK$46.00／磅｜單件獨立包裝',
    pieceCount: '1 磅約 42 粒（±2 粒左右）',
    spec: '單件透明獨立包裝・HK$46.00／磅（1 磅約 42 粒 ±2 粒）',
    allergen: '笑口棗有白芝麻，敏感者留意',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDfYfPDCjXdoEMYO-hhrUFl-TEiGKEOU-B0JdZLS2soBJ8Aev_d_TM_J-XKjT7EAbT8dPDkIXQ8hfN6D0FQ_jgeLfupH6seUc1PJl0omVTr-qeLY32BbOQFqmFUt-Jp9K9_c9tzgAkSmOqOQtAu4Tjl2TxGqNQYffFlTE7Hg-oeSEERZwMjYr9muvdNQQZTMlENcZO8y1OvQ9cMRTt3GvqxK38xk4NXYJ2IEnKXB8ZrseYEBYPWEd04Z9Q',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDfYfPDCjXdoEMYO-hhrUFl-TEiGKEOU-B0JdZLS2soBJ8Aev_d_TM_J-XKjT7EAbT8dPDkIXQ8hfN6D0FQ_jgeLfupH6seUc1PJl0omVTr-qeLY32BbOQFqmFUt-Jp9K9_c9tzgAkSmOqOQtAu4Tjl2TxGqNQYffFlTE7Hg-oeSEERZwMjYr9muvdNQQZTMlENcZO8y1OvQ9cMRTt3GvqxK38xk4NXYJ2IEnKXB8ZrseYEBYPWEd04Z9Q',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDfYfPDCjXdoEMYO-hhrUFl-TEiGKEOU-B0JdZLS2soBJ8Aev_d_TM_J-XKjT7EAbT8dPDkIXQ8hfN6D0FQ_jgeLfupH6seUc1PJl0omVTr-qeLY32BbOQFqmFUt-Jp9K9_c9tzgAkSmOqOQtAu4Tjl2TxGqNQYffFlTE7Hg-oeSEERZwMjYr9muvdNQQZTMlENcZO8y1OvQ9cMRTt3GvqxK38xk4NXYJ2IEnKXB8ZrseYEBYPWEd04Z9Q',
    packLabel: 'HK$68.00／磅｜獨立箔紙包裝',
    pieceCount: '1 磅約 67 粒（±2 粒左右）',
    spec: '金色元寶獨立包裝・HK$68.00／磅（1 磅約 67 粒 ±2 粒）',
    desc: '金元寶造型喜慶應節，適合社區中心長者聚會、機構迎春活動及禮袋點綴。',
    uses: ['school', 'community'],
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDBFaRHdk0TA56fYC9Mv9ElzAEolKnLHyN3Z4F_N-owRFdHbLEkkHfbKc9yXhy33eSOuw_PESJvA8QdZXzV591UwOZdRj_FFNQV6P6oXPBpu65CaoVahj2a6ICSx7y2j3EGAmfGr_bQJzUJQj5_-xUDggc3G0j-2cq2_LVylH8dcfIHNRhH_ssE7kPHsixoU_iHjz89tBHAR_Ue5KFnj5WjC5KMhIjegl0d9fRyPoH1Wuz25EHuhO06lo00',
    imgClass: 'object-cover object-[50%_33%]',
    packLabel: 'HK$12.00／袋｜網袋獨立金幣',
    pieceCount: '每袋獨立網袋裝（HK$12／袋）',
    spec: 'HK$12.00／袋・適合幼稚園、小學及社區活動派發',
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
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCGOL1V2xw4FgnTxFmYBm0f8HKL5dGMjetctyg_SS4ksIjPHUvKlZvNi8Kd8dTcpNHHQVkPr3NHPrSw1BeQQihaSQD6JqziYybIhsm8ypMSMsv9_6Q-YRVei_be4jUDiwbH1np0n469Iv5lvxiRJ37h8ambC9OADhuvNgil9bogssUjEzzlZs-XYurGOUi-bo2PdW-vUjg88SN1dj0PyfYbrNKWnkOxXUE8958n6nYIq5RJOM2MtfK7ymUm',
    packLabel: '禮袋組合｜內含獨立包裝',
    pieceCount: '可自由配搭角仔、笑口棗、金幣／元寶',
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
  desc: string;
}

export const HOME_POPULAR_MODAL_DATA: Record<string, HomeModalEntry> = {
  'yau-gok': {
    key: 'yau-gok',
    title: '獨立包裝角仔（花生芝麻）',
    pack: 'HK$46.00／磅｜1 磅約 33 粒（±2 粒）',
    img: PRODUCTS[0].img,
    desc: '經典花生芝麻角仔，單件獨立密封包裝衛生方便，適合學校及社區機構按人頭派發。角仔含有花生，敏感者留意。',
  },
  'siu-hau-jou': {
    key: 'siu-hau-jou',
    title: '獨立包裝笑口棗',
    pack: 'HK$46.00／磅｜1 磅約 42 粒（±2 粒）',
    img: PRODUCTS[1].img,
    desc: '傳統白芝麻笑口棗，單件獨立包裝，適合新春聚會、長者茶聚及校園分享。笑口棗有白芝麻，敏感者留意。',
  },
  'chinese-candy': {
    key: 'chinese-candy',
    title: '金幣／金元寶系列',
    pack: 'HK$68.00／磅｜獨立箔紙包裝',
    img: PRODUCTS[2].img,
    desc: '中金幣 1 磅約 108 粒（±2 粒）、大金幣 1 磅約 60 粒（±2 粒）、金元寶 1 磅約 67 粒（±2 粒）。',
  },
  'gift-bag': {
    key: 'gift-bag',
    title: '賀年零食禮袋（示意圖）',
    pack: '禮袋組合｜按預算配搭',
    img: PRODUCTS[6].img,
    desc: '可按每份預算自由配搭角仔、笑口棗、金幣及金元寶。',
  },
};

export const REFERENCE_PRICE_LIST = [
  { name: '角仔（花生芝麻）', price: 'HK$46／磅', note: '1 磅約 33 粒（±2 粒）' },
  { name: '笑口棗', price: 'HK$46／磅', note: '1 磅約 42 粒（±2 粒）' },
  { name: '中金幣', price: 'HK$68／磅', note: '1 磅約 108 粒（±2 粒）' },
  { name: '大金幣', price: 'HK$68／磅', note: '1 磅約 60 粒（±2 粒）' },
  { name: '金元寶', price: 'HK$68／磅', note: '1 磅約 67 粒（±2 粒）' },
  { name: '金鷹朱古力（袋裝金幣）', price: 'HK$12／袋', note: '獨立網袋裝，方便按份派發' },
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
    q: '3. 食物成分及致敏原資料？',
    a: '角仔含有花生，笑口棗含有白芝麻，敏感者請特別留意；其他詳細成分資料可向我們查詢。',
  },
  {
    q: '4. 保質期及儲存方式？',
    a: '保質期一般為約半年；請存放於陰涼乾爽處，避免陽光直射及高溫潮濕環境。',
  },
  {
    q: '5. 截單日期？',
    a: '建議最少於活動前一星期確認預訂；由於新春期間各供應及物流單位或有休假及旺季缺貨情況，提早落單可確保貨源充足及準時到貨。',
  },
  {
    q: '6. 取貨或送貨安排？',
    a: '買滿 HK$500 可享順豐免費送貨，未滿 HK$500 運費順豐到付。亦可於我們 3 間實體門市自取（屯門富泰商場 206 鋪、天水圍天澤商場 G10 鋪、天水圍天耀商場 LG09 鋪）。',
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
