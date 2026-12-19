import { useState } from 'react';
import { DeliveryRecordVisual } from '../components/DeliveryRecordVisual';
import { PageRoute } from '../components/Layout';
import { ProductModal, ProductModalContent } from '../components/ProductModal';
import { ResilientImage } from '../components/ResilientImage';
import { FacebookLogo, InstagramLogo } from '../components/SocialIcons';
import {
  DELIVERY_RECORDS,
  FAQ_ITEMS,
  HERO_IMAGE_URL,
  HOME_POPULAR_MODAL_DATA,
  PRODUCTS,
  REFERENCE_PRICE_LIST,
  UseCase,
} from '../data/products';

interface HomePageProps {
  onNavigate: (route: PageRoute, options?: { useCase?: UseCase | null; hash?: string }) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [modalEntry, setModalEntry] = useState<ProductModalContent | null>(null);

  const openPopularModal = (key: keyof typeof HOME_POPULAR_MODAL_DATA) => {
    const item = HOME_POPULAR_MODAL_DATA[key];
    if (!item) return;
    setModalEntry({
      title: item.title,
      pack: item.pack,
      img: item.img,
      gallery: item.gallery,
      desc: item.desc,
      allergen: item.allergen,
    });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="py-10 md:py-14 bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
              TAILORED BY ACTIVITY
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              學校及社區機構團體訂購｜賀年食品及中式零食
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              獨立包裝角仔、笑口棗及中式糖果，適合新春活動、節日派發及禮物包。
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="/group-order"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('group-order');
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors duration-state-change whitespace-nowrap"
              >
                索取團體報價
              </a>
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('catalog', { useCase: null });
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded border border-light-primary bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container font-label text-label-lg transition-colors duration-state-change whitespace-nowrap"
              >
                查看食品及包裝
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <ResilientImage
              src={HERO_IMAGE_URL}
              alt="角仔、笑口棗及中式糖果實物與獨立包裝展示"
              className="w-full aspect-[16/10] object-cover rounded-lg border border-light-outline-variant shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Activity Purpose Cards FIRST below the Hero */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-primary">CHOOSE YOUR SCENARIO</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              按活動用途選購｜先選您的活動情境
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <a
              href="/products?use=school"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('catalog', { useCase: 'school' });
              }}
              className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-5 hover:border-light-primary transition-colors duration-state-change shadow-sm h-full"
            >
              <div className="flex flex-col gap-3">
                <div className="w-11 h-11 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    school
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary">
                  學校新春活動
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  課堂新春體驗、全校早會及聯歡會派發。推薦獨立包裝角仔、笑口棗及中式糖果，方便老師分派。
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary">
                <span>進入學校活動食品分類</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </a>

            <a
              href="/products?use=community"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('catalog', { useCase: 'community' });
              }}
              className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-5 hover:border-light-primary transition-colors duration-state-change shadow-sm h-full"
            >
              <div className="flex flex-col gap-3">
                <div className="w-11 h-11 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    diversity_3
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary">
                  社區中心節日派發
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  中心長者活動、節慶探訪及社區聚會茶點。可按中心人數選擇獨立包裝或整批預訂。
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary">
                <span>進入社區派發食品分類</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </a>

            <a
              href="/products?use=giftbag"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('catalog', { useCase: 'giftbag' });
              }}
              className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-5 hover:border-light-primary transition-colors duration-state-change shadow-sm h-full"
            >
              <div className="flex flex-col gap-3">
                <div className="w-11 h-11 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    redeem
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary">
                  機構禮物包
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  親子同樂日、機構會員及職員賀年心意包。可按每份預算彈性配搭賀年零食禮袋。
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary">
                <span>進入禮袋組合分類</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Trust & Physical Stores */}
      <section className="py-10 md:py-12 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex items-start gap-3.5 shadow-sm">
              <span
                className="material-symbols-outlined text-[26px] text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                storefront
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">
                  扎根香港 20 年實體老店
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  開業逾 20 年，於屯門及天水圍設有 3 間實體門市，支援送貨及門市自取。
                </p>
              </div>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex items-start gap-3.5 shadow-sm">
              <span
                className="material-symbols-outlined text-[26px] text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                handshake
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">
                  多個學校及社區團體合作經驗
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  熟悉幼稚園、中小學、家教會及社區中心活動採購與派發流程。
                </p>
              </div>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex items-start gap-3.5 shadow-sm">
              <span
                className="material-symbols-outlined text-[26px] text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                receipt_long
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">
                  提供合樣版單據方便 Claim 錢
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  可因應機構財務及資助核數要求，開立合樣版正式報價單及收據。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-light-on-surface">
                門市自取地點（3 間分店）｜聯絡人：張生 ・ 電話／WhatsApp：6536 1497
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant">
                屯門富泰商場 206 鋪 ・ 天水圍天澤商場 G10 鋪 ・ 天水圍天耀商場 LG09 鋪（門市時間：10:00 AM – 8:00 PM）
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                電郵查詢：
                <a
                  href="mailto:Jimmycheung@yummykinghk.com"
                  className="text-light-primary hover:underline"
                >
                  Jimmycheung@yummykinghk.com
                </a>
              </p>
              <p className="font-label text-label-sm text-light-primary">
                送貨安排：買滿 HK$500 順豐免費送貨，未滿 HK$500 運費順豐到付
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="https://www.facebook.com/yummykinghk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook：yummykinghk"
                title="FB：yummykinghk"
                className="inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline bg-light-surface-container-lowest hover:border-light-primary transition-colors"
              >
                <FacebookLogo className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com/yummykinghongkong"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram：yummykinghongkong"
                title="IG：yummykinghongkong"
                className="inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline bg-light-surface-container-lowest hover:border-light-primary transition-colors"
              >
                <InstagramLogo className="w-6 h-6" />
              </a>
              <a
                href="https://wa.me/85265361497"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg whitespace-nowrap transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp 6536 1497</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Past Deliveries & Institutional Event Records */}
      <section className="py-12 md:py-16 bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-primary">
              DELIVERY &amp; EVENT RECORDS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              歷來團體送貨及活動實況
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              實際原箱獨立裝備貨、合樣版單據、順豐運送及學校與社區機構派發紀錄。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {DELIVERY_RECORDS.map((rec) => (
              <article
                key={rec.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full shadow-sm"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden shrink-0 bg-light-surface-container">
                  <DeliveryRecordVisual id={rec.id} />
                </div>
                <div className="p-4 flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-light-on-surface">{rec.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{rec.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-primary">POPULAR PRODUCTS</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                熱門產品一覽
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('catalog', { useCase: null });
              }}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline"
            >
              <span>查看全部產品</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {/* Card 1: Yau Gok */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full shadow-sm">
              <ResilientImage
                src={PRODUCTS[0].img}
                alt="獨立包裝角仔（花生芝麻）"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-5 flex flex-col flex-1 gap-2.5">
                <span className="self-start px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  HK$46.00／磅｜單件獨立包裝
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  獨立包裝角仔（花生芝麻）
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                  1 磅約 33 粒（±2 粒），獨立密封包裝，內含花生。
                </p>
                <button
                  type="button"
                  onClick={() => openPopularModal('yau-gok')}
                  className="w-full min-h-[44px] px-4 py-2 rounded border border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-lg transition-colors"
                >
                  查看詳情
                </button>
              </div>
            </article>

            {/* Card 2: Siu Hau Jou */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full shadow-sm">
              <ResilientImage
                src={PRODUCTS[1].img}
                alt="獨立包裝笑口棗"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-5 flex flex-col flex-1 gap-2.5">
                <span className="self-start px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  HK$46.00／磅｜單件獨立包裝
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">獨立包裝笑口棗</h3>
                <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                  1 磅約 42 粒（±2 粒），白芝麻香脆，獨立密封包裝。
                </p>
                <button
                  type="button"
                  onClick={() => openPopularModal('siu-hau-jou')}
                  className="w-full min-h-[44px] px-4 py-2 rounded border border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-lg transition-colors"
                >
                  查看詳情
                </button>
              </div>
            </article>

            {/* Card 3: Chinese Candy */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full shadow-sm">
              <ResilientImage
                src="/assets/aistudio/real_gold_coins.jpg"
                alt="賀年中金幣、大金幣、金花生及金元寶"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-5 flex flex-col flex-1 gap-2.5">
                <span className="self-start px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  HK$68.00／磅｜獨立箔紙包裝
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  金幣／金元寶／金花生系列
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                  中金幣約 108 粒、大金幣約 60 粒、金元寶約 67 粒／磅（±2 粒），另有金花生歡迎查詢。
                </p>
                <button
                  type="button"
                  onClick={() => openPopularModal('chinese-candy')}
                  className="w-full min-h-[44px] px-4 py-2 rounded border border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-lg transition-colors"
                >
                  查看詳情
                </button>
              </div>
            </article>

            {/* Card 4: Gift Bag */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full shadow-sm">
              <div className="relative">
                <ResilientImage
                  src="/assets/aistudio/real_gift_bag_collage.jpg"
                  alt="賀年零食禮袋"
                  className="w-full aspect-[4/3] object-cover"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-sm">
                  示意圖
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1 gap-2.5">
                <span className="self-start px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  禮袋組合｜按預算配搭
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">賀年零食禮袋</h3>
                <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                  可自由配搭角仔、笑口棗及金幣朱古力，按機構預算報價。
                </p>
                <button
                  type="button"
                  onClick={() => openPopularModal('gift-bag')}
                  className="w-full min-h-[44px] px-4 py-2 rounded border border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-lg transition-colors"
                >
                  查看詳情
                </button>
              </div>
            </article>
          </div>

          {/* Highlighted Pick-and-Mix Candy Showcase (HK$46/lb) */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative bg-light-surface-container">
              <ResilientImage
                src="/assets/aistudio/real_candy_wall.jpg"
                alt="門市散裝糖果牆實拍（糖果任揀 $46／磅）"
                className="w-full h-full min-h-[240px] aspect-[4/3] lg:aspect-auto object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="self-start px-3 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  HK$46.00／磅（半磅 $23）｜約 46–80 粒不等
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  糖果任揀（散裝獨立包裝糖果）
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  門市多款獨立包裝糖果自由配搭，包括 Lot 100 果汁軟糖、漢堡包軟糖、小貝京梅糖、檸檬片糖、ばりばり條裝汽水餅糖及賀年糖果等。
                </p>
                <div className="grid grid-cols-5 gap-2 pt-2">
                  {[
                    { src: '/assets/aistudio/real_candy_lot100.jpg', alt: 'Lot 100 一百分果汁軟糖' },
                    { src: '/assets/aistudio/real_candy_burger.jpg', alt: '漢堡包軟糖' },
                    { src: '/assets/aistudio/real_candy_plum.jpg', alt: '小貝京梅糖' },
                    { src: '/assets/aistudio/real_candy_citrus.jpg', alt: '檸檬片糖' },
                    { src: '/assets/aistudio/real_candy_baribari.jpg', alt: 'ばりばり汽水餅糖' },
                  ].map((thumb) => (
                    <button
                      key={thumb.src}
                      type="button"
                      onClick={() => openPopularModal('mix-candy')}
                      className="aspect-square rounded overflow-hidden border border-light-outline-variant hover:border-light-primary transition-colors"
                      aria-label={`查看 ${thumb.alt}`}
                    >
                      <ResilientImage
                        src={thumb.src}
                        alt={thumb.alt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openPopularModal('mix-candy')}
                  className="min-h-[44px] px-5 py-2 rounded border border-light-primary text-light-primary hover:bg-light-surface-container-low font-label text-label-lg transition-colors"
                >
                  瀏覽 6 張實拍圖
                </button>
                <a
                  href="/products"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('catalog', { useCase: null });
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center px-5 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors"
                >
                  前往加入貨單
                </a>
              </div>
            </div>
          </div>

          {/* Piece-Count & Price Reference Box */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  每磅價錢及粒數參考（方便社區中心及學校點算人頭）
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  手工及秤重包裝會有輕微誤差（約 ±2 粒），方便機構按活動人數估算訂購磅數。
                </p>
              </div>
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('catalog', { useCase: null });
                }}
                className="self-start md:self-auto font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
              >
                前往產品一覽加入清單 →
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 tabular-nums">
              {REFERENCE_PRICE_LIST.map((item) => (
                <div
                  key={item.name}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex flex-col gap-1"
                >
                  <span className="font-label text-label-sm text-light-primary">{item.name}</span>
                  <span className="font-title text-title-md text-light-on-surface">{item.price}</span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {item.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Group Ordering Flow */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-primary">ORDER PROCESS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              團體訂購流程
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-2">
              <span className="font-label text-label-sm text-light-secondary">01</span>
              <h3 className="font-title text-title-lg text-light-on-surface">挑選食品</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                依活動用途選擇獨立包裝食品或禮袋組合。
              </p>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-2">
              <span className="font-label text-label-sm text-light-secondary">02</span>
              <h3 className="font-title text-title-lg text-light-on-surface">提供數量及活動日期</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                填寫機構聯絡資料及預計數量（未確定亦可先查詢）。
              </p>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-2">
              <span className="font-label text-label-sm text-light-secondary">03</span>
              <h3 className="font-title text-title-lg text-light-on-surface">確認報價及交收安排</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                收取正式報價單，並確認門市自取或送貨細節。
              </p>
            </div>
          </div>
          <div>
            <a
              href="/group-order"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('group-order');
              }}
              className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors"
            >
              索取報價
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-primary">FAQ</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              常見問題
            </h2>
          </div>
          <div className="flex flex-col gap-3 max-w-4xl">
            {FAQ_ITEMS.map((faq) => (
              <details
                key={faq.q}
                className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none hover:bg-light-surface-container-low">
                  <span className="font-title text-title-md text-light-on-surface">{faq.q}</span>
                  <span
                    className="material-symbols-outlined text-[22px] text-light-primary transition-transform group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="px-5 pb-4 pt-1 border-t border-light-surface-container">
                  <p className="font-body text-body-md text-light-on-surface-variant">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ProductModal
        open={Boolean(modalEntry)}
        content={modalEntry}
        variant="home"
        primaryActionLabel="前往產品一覽加入清單"
        onPrimaryAction={() => {
          setModalEntry(null);
          onNavigate('catalog', { useCase: null });
        }}
        onClose={() => setModalEntry(null)}
      />
    </>
  );
}
