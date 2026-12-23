import { useState } from 'react';
import {
  DISCORD_URL,
  HERO_SAMPLER_ITEMS,
  QUICK_STATS,
} from '../data/capyData.ts';
import {
  PixelCapybara,
  PixelItem,
  PixelLantern,
} from './MinecraftPixels.tsx';

export function Hero() {
  const [selectedId, setSelectedId] = useState<string>(HERO_SAMPLER_ITEMS[0].id);
  const current =
    HERO_SAMPLER_ITEMS.find((item) => item.id === selectedId) ??
    HERO_SAMPLER_ITEMS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--color-stone-line)] py-12 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="voxel-grid-bg pointer-events-none absolute inset-0"
      />

      <div className="capy-container relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="relative z-10 lg:col-span-6">
            <div className="capy-enter inline-flex flex-wrap items-center gap-2 rounded-md border border-[var(--color-stone-line)] bg-[var(--color-deepslate)] px-3 py-1.5 font-mono text-[12px] text-[var(--color-sandstone)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]"
              />
              <span>Minecraft 1.21+ • Paper / Folia • Cross-Platform (Java &amp; Bedrock)</span>
            </div>

            <h1 className="capy-enter mt-6 text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--color-birch)] sm:text-[48px] lg:text-[56px] xl:text-[62px]">
              Biến ý tưởng server Minecraft của bạn thành trải nghiệm khác biệt.
            </h1>

            <p className="capy-enter-late mt-5 max-w-2xl text-[16px] leading-[1.68] text-[var(--color-sandstone)] sm:text-[17px]">
              Mình là <span className="font-medium text-[var(--color-birch)]">CappyBooMc</span> — Founder của{' '}
              <span className="font-medium text-[var(--color-birch)]">Capy Studio</span>. Chuyên thiết kế hệ thống plugin chuẩn Paper 1.21+, port mod sang plugin, tối ưu Java–Bedrock và build map trọn gói cho các chủ server muốn nâng tầm trải nghiệm người chơi.
            </p>

            <div className="capy-enter-late mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#projects"
                className="capy-btn-primary inline-flex h-12 items-center justify-center rounded-lg px-6 text-[15px] font-medium"
              >
                Xem dự án &amp; sản phẩm
              </a>
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="capy-btn-secondary inline-flex h-12 items-center justify-center rounded-lg px-6 text-[15px] font-medium"
              >
                Thuê dịch vụ qua Discord
              </a>
            </div>
          </div>

          {/* Interactive Minecraft Inventory & Tooltip Showcase (zero AI background box) */}
          <div className="capy-enter-late relative z-10 lg:col-span-6">
            <div className="relative pt-10">
              {/* Transparent pixel Capybara & lantern perched cleanly on top edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-0 z-20 flex items-end gap-2"
              >
                <PixelCapybara size={68} />
                <PixelLantern size={36} className="mb-1" />
              </div>

              <div className="slot-bevel rounded-2xl border border-[var(--color-stone-strong)] bg-[var(--color-deepslate)] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[12px] text-[var(--color-sandstone)]">
                    Kho sản phẩm Capy Studio
                  </span>
                  <span className="font-mono text-[11px] text-[var(--color-slate)]">
                    Chọn ô để xem chi tiết
                  </span>
                </div>

                {/* 6 clickable Minecraft inventory slots */}
                <div
                  role="tablist"
                  aria-label="Chọn xem nhanh sản phẩm tiêu biểu"
                  className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-6"
                >
                  {HERO_SAMPLER_ITEMS.map((item) => {
                    const active = item.id === current.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`${item.name} — ${item.priceRange}`}
                        title={item.name}
                        onClick={() => setSelectedId(item.id)}
                        className={`slot-recessed flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border transition-colors duration-150 ${
                          active
                            ? 'border-[var(--color-amber)] bg-[var(--color-amber-soft)]'
                            : 'border-[var(--color-stone-line)] bg-[var(--color-slot)] hover:border-[var(--color-stone-strong)] hover:bg-[var(--color-spruce)]'
                        }`}
                      >
                        <PixelItem name={item.icon} size={32} />
                      </button>
                    );
                  })}
                </div>

                {/* Live Minecraft-style Tooltip readout */}
                <div
                  key={current.id}
                  className="mc-tooltip capy-tab-in mt-4 rounded-xl p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-[var(--font-display)] text-[20px] font-semibold text-[var(--color-birch)]">
                        {current.name}
                      </span>
                      <span className="rounded border border-[var(--color-stone-line)] bg-[var(--color-deepslate)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-amber)]">
                        {current.tag}
                      </span>
                    </div>
                    <span className="font-mono text-[16px] font-medium tabular-nums text-[var(--color-emerald)]">
                      {current.priceRange}
                    </span>
                  </div>

                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-sandstone)]">
                    {current.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-stone-line)] pt-3 font-mono text-[12px] text-[var(--color-slate)]">
                    <span>{current.compat}</span>
                    <a
                      href="#projects"
                      className="text-[var(--color-birch)] underline decoration-[var(--color-stone-strong)] capy-link transition-colors duration-150 hover:decoration-[var(--color-amber)]"
                    >
                      Xem đầy đủ bảng giá
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minecraft-inspired 4-slot hotbar stats strip */}
        <div className="relative z-10 mt-12 rounded-2xl border border-[var(--color-stone-line)] bg-[var(--color-deepslate)] p-2">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_STATS.map((stat) => (
              <div
                key={stat.value}
                className="slot-recessed capy-card-hover rounded-xl border border-[var(--color-stone-line)] bg-[var(--color-slot)] px-5 py-4"
              >
                <div className="font-mono text-[20px] font-medium leading-tight tabular-nums text-[var(--color-birch)]">
                  {stat.value}
                </div>
                <p className="mt-1.5 text-[13px] leading-[1.45] text-[var(--color-sandstone)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
