export function DeliveryRecordVisual({ id }: { id: string }) {
  if (id === 'record-box') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#FBF6EE] to-[#F0E6D6] flex items-center justify-center p-5 select-none">
        <svg viewBox="0 0 240 170" className="w-full h-full max-w-[230px]" aria-hidden="true">
          <rect x="28" y="42" width="184" height="106" rx="8" fill="#FFFFFF" stroke="#C9973B" strokeWidth="2" />
          <path d="M28 66 H212" stroke="#E1BFBC" strokeWidth="1.5" />
          <rect x="44" y="80" width="46" height="52" rx="4" fill="#FFEED9" stroke="#C9973B" strokeWidth="1.5" />
          <rect x="97" y="80" width="46" height="52" rx="4" fill="#FFEED9" stroke="#C9973B" strokeWidth="1.5" />
          <rect x="150" y="80" width="46" height="52" rx="4" fill="#FFEED9" stroke="#C9973B" strokeWidth="1.5" />
          <circle cx="67" cy="106" r="10" fill="#D99B26" opacity="0.85" />
          <circle cx="120" cy="106" r="10" fill="#D99B26" opacity="0.85" />
          <circle cx="173" cy="106" r="10" fill="#D99B26" opacity="0.85" />
          <rect x="52" y="20" width="136" height="30" rx="5" fill="#7A0012" />
          <text
            x="120"
            y="40"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="600"
          >
            原箱衛生獨立裝
          </text>
        </svg>
      </div>
    );
  }

  if (id === 'record-receipt') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#FBF6EE] to-[#F3E9DD] flex items-center justify-center p-5 select-none">
        <div className="w-full max-w-[210px] bg-white border border-light-outline-variant rounded-md shadow-sm p-3.5 flex flex-col gap-2">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-1.5">
            <span className="font-title text-[11px] font-semibold text-light-on-surface">
              Nice Water Snack Co. Ltd
            </span>
            <span className="px-1.5 py-0.5 rounded bg-light-primary text-white text-[10px] font-medium">
              正式單據
            </span>
          </div>
          <div className="flex flex-col gap-1 text-[11px] text-light-on-surface-variant tabular-nums">
            <div className="flex justify-between">
              <span>獨立包裝角仔</span>
              <span>2 磅</span>
            </div>
            <div className="flex justify-between">
              <span>獨立包裝笑口棗</span>
              <span>2 磅</span>
            </div>
            <div className="flex justify-between">
              <span>賀年中金幣</span>
              <span>3 磅</span>
            </div>
          </div>
          <div className="border-t border-dashed border-light-outline-variant pt-1.5 flex items-center justify-between">
            <span className="text-[10px] text-light-on-surface-variant">支援學校／中心報銷</span>
            <span className="text-[11px] font-semibold text-light-primary">合樣版收據</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'record-van') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#FBF6EE] to-[#EFE5D5] flex items-center justify-center p-5 select-none">
        <div className="w-full max-w-[215px] bg-white border border-light-outline-variant rounded-md shadow-sm p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                local_shipping
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-light-primary text-white text-[11px] font-semibold">
              最快第 2 日到貨
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-light-on-surface">
            <span className="font-semibold">御品味門市</span>
            <span className="flex-1 border-t border-dashed border-light-primary/50" />
            <span className="font-semibold text-light-primary">順豐直達</span>
          </div>
          <div className="bg-light-surface-container-low rounded px-2.5 py-1.5 text-[11px] text-light-on-surface-variant tabular-nums">
            買滿 HK$500 免運費・準時配送機構
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#FDF5EB] to-[#F4E4D4] flex items-center justify-center p-5 select-none">
      <div className="w-full max-w-[215px] bg-white border border-light-outline-variant rounded-md shadow-sm p-4 flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded bg-light-primary text-white flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              celebration
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-title text-[12px] font-semibold text-light-on-surface">
              學校・社區中心派發
            </span>
            <span className="text-[11px] text-light-on-surface-variant">獨立包裝衛生易分派</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 pt-1 text-center text-[10px] text-light-on-secondary-container">
          <div className="bg-light-secondary-container rounded py-1.5 px-1 font-medium">
            幼稚園早會
          </div>
          <div className="bg-light-secondary-container rounded py-1.5 px-1 font-medium">
            長者茶聚
          </div>
          <div className="bg-light-secondary-container rounded py-1.5 px-1 font-medium">
            新春禮物包
          </div>
        </div>
      </div>
    </div>
  );
}
