import { useEffect, useState } from 'react';
import { GalleryImage } from '../data/products';
import { ResilientImage } from './ResilientImage';

export interface ProductModalContent {
  title: string;
  pack: string;
  img: string;
  imgClass?: string;
  gallery?: GalleryImage[];
  desc: string;
  spec?: string;
  allergen?: string;
}

interface ProductModalProps {
  open: boolean;
  content: ProductModalContent | null;
  primaryActionLabel: string;
  onPrimaryAction: () => void;
  onClose: () => void;
  variant: 'home' | 'catalog';
}

export function ProductModal({
  open,
  content,
  primaryActionLabel,
  onPrimaryAction,
  onClose,
  variant,
}: ProductModalProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [content?.title, open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open || !content) return null;

  const gallery = content.gallery && content.gallery.length > 0 ? content.gallery : null;
  const activeImage = gallery ? gallery[activeIdx] || gallery[0] : null;
  const mainSrc = activeImage ? activeImage.src : content.img;
  const mainAlt = activeImage ? activeImage.caption : content.title;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-inverse-surface/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-xl w-full overflow-hidden shadow-lg">
        <div className="flex items-center justify-between px-5 py-4 border-b border-light-outline-variant">
          <h3 id="product-modal-title" className="font-headline text-title-lg text-light-on-surface">
            {content.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉詳情"
            className="w-10 h-10 rounded-full flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4 max-h-[75vh] overflow-y-auto">
          <div className="flex flex-col gap-2">
            <ResilientImage
              src={mainSrc}
              alt={mainAlt}
              className={`w-full aspect-[4/3] ${content.imgClass || 'object-cover'} rounded border border-light-outline-variant`}
            />
            {activeImage?.caption && (
              <p className="font-label text-label-sm text-light-on-surface-variant text-center">
                {activeImage.caption}
              </p>
            )}
            {gallery && gallery.length > 1 && (
              <div className="grid grid-cols-6 gap-2 pt-1">
                {gallery.map((g, idx) => (
                  <button
                    key={g.src}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={g.caption}
                    className={`relative aspect-square rounded overflow-hidden border-2 transition-all ${
                      idx === activeIdx
                        ? 'border-light-primary ring-1 ring-light-primary'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={g.src}
                      alt={g.caption}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
          <span className="self-start px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
            {content.pack}
          </span>
          <p className="font-body text-body-md text-light-on-surface-variant">{content.desc}</p>

          {variant === 'catalog' ? (
            <div className="bg-light-surface-container-low rounded p-4 flex flex-col gap-2.5">
              <div className="flex justify-between gap-4 border-b border-light-outline-variant pb-2">
                <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                  包裝規格（單件 vs 整批）
                </span>
                <span className="font-body text-body-md text-light-on-surface text-right">
                  {content.spec}
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-light-outline-variant pb-2">
                <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                  最低訂購量
                </span>
                <span className="font-body text-body-md text-light-on-surface text-right">
                  請向我們查詢（待商戶確認）
                </span>
              </div>
              {content.allergen && (
                <div className="flex justify-between gap-4 border-b border-light-outline-variant pb-2">
                  <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                    成分提示
                  </span>
                  <span className="font-body text-body-md text-light-on-surface text-right">
                    {content.allergen}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                  食用期限及儲存方式
                </span>
                <span className="font-body text-body-md text-light-on-surface text-right">
                  由送貨到地址計 3 個月內最佳（保質期約半年，陰涼處存放）
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-light-surface-container-low rounded p-4 grid grid-cols-1 gap-2">
              <div className="flex justify-between gap-4">
                <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                  最低訂購量
                </span>
                <span className="font-body text-body-md text-right">請向我們查詢</span>
              </div>
              {content.allergen && (
                <div className="flex justify-between gap-4">
                  <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                    成分提示
                  </span>
                  <span className="font-body text-body-md text-right">{content.allergen}</span>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                  食用期限及儲存
                </span>
                <span className="font-body text-body-md text-right">
                  由送貨到地址計 3 個月內最佳（保質期約半年，陰涼處存放）
                </span>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onPrimaryAction}
              className="flex-1 min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors"
            >
              {primaryActionLabel}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2.5 rounded border border-light-outline text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg transition-colors"
            >
              關閉
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
