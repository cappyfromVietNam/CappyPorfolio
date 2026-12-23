import { useMemo, useState } from 'react';
import { ArrowRight, Check, Copy, RotateCcw, X } from 'lucide-react';
import {
  CORE_OPTIONS,
  DISCORD_URL,
  ESTIMATE_PRESETS,
  MODULE_GROUPS,
  type CoreOption,
} from '../data/capyData.ts';
import {
  buildDiscordSummaryText,
  calculateEstimate,
  formatVnd,
} from '../utils/pricing.ts';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber.ts';
import { PixelItem, type PixelItemName } from './MinecraftPixels.tsx';
import { Reveal } from './Reveal.tsx';

const MODULE_ICON_MAP: Record<string, PixelItemName> = {
  gui: 'chest',
  'item-display-3d': 'cube3d',
  'bedrock-geyser': 'phone',
  'commands-cooldown': 'command',
  'custom-items-skills': 'sword',
  'gameplay-minigame': 'fishing_rod',
  'economy-hooks': 'coin',
  'local-storage': 'book',
  'mysql-sync': 'database',
  'anti-dupe': 'shield',
};

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy copy method
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function PricingCalculator() {
  const [coreId, setCoreId] = useState<CoreOption['id']>('basic');
  const [selectedModuleIds, setSelectedModuleIds] = useState<string[]>([
    'gui',
    'commands-cooldown',
    'local-storage',
  ]);
  const [exclusive, setExclusive] = useState(false);
  const [sourceCode, setSourceCode] = useState(false);
  const [note, setNote] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const estimate = useMemo(
    () =>
      calculateEstimate(coreId, selectedModuleIds, {
        exclusive,
        sourceCode,
      }),
    [coreId, selectedModuleIds, exclusive, sourceCode]
  );

  const animatedTotal = useAnimatedNumber(estimate.grandTotal, 260);

  const toggleModule = (id: string) => {
    setSelectedModuleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setCopyStatus('idle');
  };

  const applyPreset = (presetId: string) => {
    const preset = ESTIMATE_PRESETS.find((item) => item.id === presetId);
    if (!preset) return;
    setCoreId(preset.coreId);
    setSelectedModuleIds([...preset.moduleIds]);
    setExclusive(preset.exclusive);
    setSourceCode(preset.sourceCode);
    setCopyStatus('idle');
  };

  const resetAll = () => {
    setCoreId('basic');
    setSelectedModuleIds([]);
    setExclusive(false);
    setSourceCode(false);
    setNote('');
    setCopyStatus('idle');
  };

  const handleCopyOnly = async () => {
    const summary = buildDiscordSummaryText(estimate, note);
    const ok = await copyTextToClipboard(summary);
    setCopyStatus(ok ? 'copied' : 'error');
    if (ok) {
      window.setTimeout(() => setCopyStatus('idle'), 3500);
    }
  };

  const handleCopyAndOpenDiscord = async () => {
    const summary = buildDiscordSummaryText(estimate, note);
    const ok = await copyTextToClipboard(summary);
    setCopyStatus(ok ? 'copied' : 'error');
    window.open(DISCORD_URL, '_blank', 'noopener,noreferrer');
    if (ok) {
      window.setTimeout(() => setCopyStatus('idle'), 4500);
    }
  };

  return (
    <section
      id="estimator"
      className="relative border-b border-[var(--color-stone-line)] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="voxel-grid-bg pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="capy-container relative">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-birch)] sm:text-[36px]">
              Bàn chế tạo ước lượng giá plugin
            </h2>
            <p className="mt-2.5 max-w-2xl text-[15px] text-[var(--color-sandstone)]">
              Chọn 1 khung lõi (Core) và tích các module bạn cần. Hệ thống cộng dồn chi phí theo thời gian thực để bạn sao chép dán thẳng vào ticket Discord.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {ESTIMATE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className="capy-btn-secondary inline-flex h-9 items-center gap-2 rounded-lg px-3 text-[13px] font-medium"
                title={preset.subtitle}
              >
                <span>{preset.label}</span>
                <span className="font-mono text-[12px] tabular-nums text-[var(--color-emerald)]">
                  {formatVnd(preset.expectedTotal)}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--color-stone-line)] px-3 text-[13px] text-[var(--color-sandstone)] transition-colors duration-150 hover:bg-[var(--color-spruce)] hover:text-[var(--color-birch)]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Đặt lại</span>
            </button>
          </div>
        </div>
        </Reveal>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Core */}
            <fieldset>
              <legend className="text-[16px] font-semibold text-[var(--color-birch)]">
                Bước 1 — Chọn phần lõi (Core, bắt buộc chọn 1)
              </legend>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {CORE_OPTIONS.map((option) => {
                  const selected = coreId === option.id;
                  return (
                    <label
                      key={option.id}
                      className={`slot-bevel flex cursor-pointer flex-col rounded-xl border p-4 transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--color-amber)] ${
                        selected
                          ? 'border-[var(--color-emerald-border)] bg-[var(--color-emerald-soft)]'
                          : 'border-[var(--color-stone-line)] bg-[var(--color-deepslate)] hover:border-[var(--color-stone-strong)]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="plugin-core"
                        value={option.id}
                        checked={selected}
                        onChange={() => {
                          setCoreId(option.id);
                          setCopyStatus('idle');
                        }}
                        className="sr-only"
                      />
                      <div className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-[var(--color-emerald)] bg-[var(--color-emerald)]'
                              : 'border-[var(--color-stone-strong)] bg-[var(--color-slot)]'
                          }`}
                        >
                          {selected && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0b1911]" />
                          )}
                        </span>
                        <span className="text-[14px] font-medium text-[var(--color-birch)]">
                          {option.name}
                        </span>
                      </div>
                      <p className="mt-2 pl-7 text-[13px] leading-[1.55] text-[var(--color-sandstone)]">
                        {option.description}
                      </p>
                      <div className="mt-auto pl-7 pt-3 font-mono text-[14px] font-medium tabular-nums text-[var(--color-emerald)]">
                        {formatVnd(option.price)}
                      </div>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2: Modules */}
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--color-birch)]">
                Bước 2 — Tích chọn tính năng gộp (Multi-Select)
              </h3>

              <div className="mt-4 space-y-6">
                {MODULE_GROUPS.map((group) => (
                  <fieldset key={group.id}>
                    <legend className="mb-2.5 text-[13px] font-medium text-[var(--color-sandstone)]">
                      {group.title}
                    </legend>
                    <div className="space-y-2">
                      {group.items.map((mod) => {
                        const checked = selectedModuleIds.includes(mod.id);
                        return (
                          <label
                            key={mod.id}
                            className={`flex min-h-[58px] cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-3 transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--color-amber)] ${
                              checked
                                ? 'slot-bevel border-[var(--color-emerald-border)] bg-[var(--color-emerald-soft)]'
                                : 'slot-recessed border-[var(--color-stone-line)] bg-[var(--color-slot)] hover:border-[var(--color-stone-strong)]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleModule(mod.id)}
                              className="sr-only"
                            />
                            <div className="flex items-start gap-3">
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-150 ${
                                  checked
                                    ? 'border-[var(--color-emerald)] bg-[var(--color-emerald)] text-[#0b1911]'
                                    : 'border-[var(--color-stone-strong)] bg-[var(--color-deepslate)] text-transparent'
                                }`}
                              >
                                <Check className="h-3 w-3" strokeWidth={2.5} />
                              </span>
                              <div>
                                <div className="text-[14px] font-medium text-[var(--color-birch)]">
                                  {mod.name}
                                </div>
                                <div className="mt-0.5 text-[13px] leading-[1.45] text-[var(--color-sandstone)]">
                                  {mod.description}
                                </div>
                              </div>
                            </div>
                            <span
                              className={`shrink-0 font-mono text-[13px] font-medium tabular-nums ${
                                checked
                                  ? 'text-[var(--color-emerald)]'
                                  : 'text-[var(--color-sandstone)]'
                              }`}
                            >
                              +{formatVnd(mod.price)}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}
              </div>
            </div>

            {/* Step 3: Delivery options */}
            <fieldset>
              <legend className="text-[16px] font-semibold text-[var(--color-birch)]">
                Bước 3 — Tùy chọn bàn giao
              </legend>

              <div className="mt-4 space-y-2">
                <div className="slot-recessed flex items-center justify-between gap-4 rounded-xl border border-[var(--color-stone-line)] bg-[var(--color-slot)] px-4 py-3">
                  <div>
                    <div className="text-[14px] font-medium text-[var(--color-birch)]">
                      Bản .jar tiêu chuẩn
                    </div>
                    <div className="mt-0.5 text-[13px] text-[var(--color-sandstone)]">
                      Mặc định cho 1 server hoặc mạng lưới máy chủ của khách.
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--color-slate)]">
                    +0đ
                  </span>
                </div>

                <label
                  className={`flex min-h-[58px] cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-3 transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--color-amber)] ${
                    exclusive
                      ? 'slot-bevel border-[var(--color-amber-border)] bg-[var(--color-amber-soft)]'
                      : 'slot-recessed border-[var(--color-stone-line)] bg-[var(--color-slot)] hover:border-[var(--color-stone-strong)]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={exclusive}
                    onChange={() => {
                      setExclusive((prev) => !prev);
                      setCopyStatus('idle');
                    }}
                    className="sr-only"
                  />
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-150 ${
                        exclusive
                          ? 'border-[var(--color-amber)] bg-[var(--color-amber)] text-[#1a130b]'
                          : 'border-[var(--color-stone-strong)] bg-[var(--color-deepslate)] text-transparent'
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <div>
                      <div className="text-[14px] font-medium text-[var(--color-birch)]">
                        Độc quyền ý tưởng
                      </div>
                      <div className="mt-0.5 text-[13px] text-[var(--color-sandstone)]">
                        Không bán lại hoặc mở bán công khai cho bên khác.
                      </div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[13px] font-medium tabular-nums ${
                      exclusive
                        ? 'text-[var(--color-amber)]'
                        : 'text-[var(--color-sandstone)]'
                    }`}
                  >
                    +70%
                  </span>
                </label>

                <label
                  className={`flex min-h-[58px] cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-3 transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--color-amber)] ${
                    sourceCode
                      ? 'slot-bevel border-[var(--color-amber-border)] bg-[var(--color-amber-soft)]'
                      : 'slot-recessed border-[var(--color-stone-line)] bg-[var(--color-slot)] hover:border-[var(--color-stone-strong)]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={sourceCode}
                    onChange={() => {
                      setSourceCode((prev) => !prev);
                      setCopyStatus('idle');
                    }}
                    className="sr-only"
                  />
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-150 ${
                        sourceCode
                          ? 'border-[var(--color-amber)] bg-[var(--color-amber)] text-[#1a130b]'
                          : 'border-[var(--color-stone-strong)] bg-[var(--color-deepslate)] text-transparent'
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <div>
                      <div className="text-[14px] font-medium text-[var(--color-birch)]">
                        Kèm Source Code
                      </div>
                      <div className="mt-0.5 text-[13px] text-[var(--color-sandstone)]">
                        Bàn giao toàn bộ mã nguồn để bạn tự bảo trì và mở rộng.
                      </div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[13px] font-medium tabular-nums ${
                      sourceCode
                        ? 'text-[var(--color-amber)]'
                        : 'text-[var(--color-sandstone)]'
                    }`}
                  >
                    +100%
                  </span>
                </label>
              </div>
            </fieldset>
          </div>

          {/* Sticky summary & crafting mascot */}
          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="slot-bevel overflow-hidden rounded-2xl border border-[var(--color-stone-strong)] bg-[var(--color-deepslate)]">
              <div className="border-b border-[var(--color-stone-line)] bg-[#1d1a17] p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[16px] font-semibold text-[var(--color-birch)]">
                    Bàn chế tạo bản nháp
                  </h3>
                  <span className="font-mono text-[12px] tabular-nums text-[var(--color-sandstone)]">
                    {estimate.selectedModules.length} module đã ghép
                  </span>
                </div>

                {/* Live 3x3 Minecraft Crafting Grid mapping selected Core + Modules -> .jar */}
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div
                    className="grid grid-cols-3 gap-1.5"
                    aria-label="Lưới chế tạo plugin 3x3 theo module đang chọn"
                  >
                    {Array.from({ length: 9 }).map((_, idx) => {
                      const isCoreSlot = idx === 0;
                      const mod =
                        idx > 0 ? estimate.selectedModules[idx - 1] : undefined;
                      const iconName: PixelItemName | null = isCoreSlot
                        ? 'emerald'
                        : mod
                          ? MODULE_ICON_MAP[mod.id] ?? 'command'
                          : null;
                      const label = isCoreSlot
                        ? estimate.core.name
                        : mod?.name ?? 'Ô trống';

                      return (
                        <div
                          key={idx}
                          title={label}
                          className={`slot-recessed flex h-11 w-11 items-center justify-center rounded-lg border transition-colors duration-150 ${
                            iconName
                              ? isCoreSlot
                                ? 'border-[var(--color-emerald-border)] bg-[var(--color-emerald-soft)]'
                                : 'border-[var(--color-stone-strong)] bg-[var(--color-spruce)]'
                              : 'border-[var(--color-stone-line)] bg-[var(--color-slot)]'
                          }`}
                        >
                          {iconName && (
                            <PixelItem
                              name={iconName}
                              size={24}
                              className="capy-item-in"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-[var(--color-amber)]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />

                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      title={`Plugin đầu ra: ${formatVnd(estimate.grandTotal)}`}
                      className={`slot-bevel flex h-16 w-16 items-center justify-center rounded-xl border transition-colors duration-200 ${
                        exclusive || sourceCode
                          ? 'border-[var(--color-amber)] bg-[var(--color-amber-soft)]'
                          : 'border-[var(--color-emerald-border)] bg-[var(--color-emerald-soft)]'
                      }`}
                    >
                      <PixelItem name="jar" size={38} />
                    </div>
                    <span className="font-mono text-[11px] text-[var(--color-slate)]">
                      {estimate.selectedModules.length > 9
                        ? `.jar (+${estimate.selectedModules.length - 8})`
                        : 'plugin.jar'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-5">
                <div>
                  <div className="text-[12px] text-[var(--color-slate)]">Phần lõi</div>
                  <div className="mt-1.5 flex items-center justify-between gap-3 rounded-lg bg-[var(--color-slot)] px-3 py-2">
                    <span className="text-[13px] text-[var(--color-birch)]">
                      {estimate.core.name}
                    </span>
                    <span className="shrink-0 font-mono text-[13px] tabular-nums text-[var(--color-sandstone)]">
                      {formatVnd(estimate.corePrice)}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="text-[12px] text-[var(--color-slate)]">
                    Module đã chọn
                  </div>
                  {estimate.selectedModules.length === 0 ? (
                    <p className="mt-1.5 rounded-lg border border-dashed border-[var(--color-stone-strong)] px-3 py-3 text-[13px] text-[var(--color-slate)]">
                      Chưa chọn module tính năng nào. Tích chọn ở Bước 2 hoặc bấm nhanh 2 cấu hình mẫu phía trên.
                    </p>
                  ) : (
                    <ul className="mt-1.5 space-y-1.5">
                      {estimate.selectedModules.map((mod) => (
                        <li
                          key={mod.id}
                          className="capy-item-in flex items-center justify-between gap-2 rounded-lg bg-[var(--color-slot)] py-1.5 pl-3 pr-1.5"
                        >
                          <span className="truncate text-[13px] text-[var(--color-sandstone)]">
                            {mod.name}
                          </span>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <span className="font-mono text-[12px] tabular-nums text-[var(--color-birch)]">
                              +{formatVnd(mod.price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleModule(mod.id)}
                              aria-label={`Bỏ chọn ${mod.name}`}
                              className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--color-slate)] transition-colors duration-150 hover:bg-[var(--color-spruce)] hover:text-[var(--color-birch)]"
                            >
                              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="estimator-note"
                    className="block text-[12px] text-[var(--color-slate)]"
                  >
                    Ghi chú tên server / ý tưởng (tùy chọn)
                  </label>
                  <textarea
                    id="estimator-note"
                    rows={2}
                    value={note}
                    onChange={(event) => {
                      setNote(event.target.value);
                      setCopyStatus('idle');
                    }}
                    placeholder="Ví dụ: Server Skyblock 1.21.4, muốn menu giống màu vàng ấm..."
                    className="slot-recessed mt-1.5 w-full resize-none rounded-lg border border-[var(--color-stone-line)] bg-[var(--color-slot)] px-3 py-2 text-[13px] text-[var(--color-birch)] placeholder:text-[var(--color-slate)]/75 focus:border-[var(--color-amber-border)] focus:outline-none"
                  />
                </div>

                <div className="space-y-2 border-t border-[var(--color-stone-line)] pt-4 text-[13px]">
                  <div className="flex items-center justify-between text-[var(--color-sandstone)]">
                    <span>Tạm tính (Lõi + Module)</span>
                    <span className="font-mono tabular-nums text-[var(--color-birch)]">
                      {formatVnd(estimate.baseSubtotal)}
                    </span>
                  </div>
                  {exclusive && (
                    <div className="flex items-center justify-between text-[var(--color-sandstone)]">
                      <span>Độc quyền ý tưởng (+70%)</span>
                      <span className="font-mono tabular-nums text-[var(--color-amber)]">
                        +{formatVnd(estimate.exclusiveFee)}
                      </span>
                    </div>
                  )}
                  {sourceCode && (
                    <div className="flex items-center justify-between text-[var(--color-sandstone)]">
                      <span>Kèm Source Code (+100%)</span>
                      <span className="font-mono tabular-nums text-[var(--color-amber)]">
                        +{formatVnd(estimate.sourceCodeFee)}
                      </span>
                    </div>
                  )}
                </div>

                <div
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  className="border-t border-[var(--color-stone-line)] pt-4"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[14px] text-[var(--color-sandstone)]">
                      Tổng chi phí ước lượng
                    </span>
                    <span
                      aria-label={formatVnd(estimate.grandTotal)}
                      className="font-mono text-[28px] font-medium leading-none tabular-nums text-[var(--color-emerald)] sm:text-[32px]"
                    >
                      {formatVnd(animatedTotal)}
                    </span>
                  </div>
                  <p className="mt-2 text-[12px] leading-[1.5] text-[var(--color-slate)]">
                    Giá tạm tính để tham khảo. Chi phí thực tế sẽ được chốt trong ticket Discord theo yêu cầu chi tiết và độ phức tạp tích hợp.
                  </p>
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyAndOpenDiscord}
                    className="capy-btn-emerald flex h-12 w-full items-center justify-center rounded-lg px-4 text-[14px] font-medium"
                  >
                    Sao chép yêu cầu &amp; Liên hệ Discord
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyOnly}
                    className="capy-btn-secondary flex h-10 w-full items-center justify-center gap-2 rounded-lg px-4 text-[13px] font-medium"
                  >
                    {copyStatus === 'copied' ? (
                      <>
                        <Check className="h-4 w-4 text-[var(--color-emerald)]" strokeWidth={1.75} />
                        <span>Đã sao chép yêu cầu vào clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[var(--color-slate)]" strokeWidth={1.5} />
                        <span>Chỉ sao chép danh sách module</span>
                      </>
                    )}
                  </button>

                  {copyStatus === 'error' && (
                    <p role="alert" className="text-center text-[12px] text-[#f28482]">
                      Trình duyệt chưa cấp quyền clipboard. Vui lòng thử lại hoặc gửi yêu cầu trực tiếp qua Discord.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
