import {
  CORE_OPTIONS,
  DISCORD_URL,
  MODULE_GROUPS,
  type CoreOption,
  type ModuleOption,
} from '../data/capyData.ts';

export interface DeliveryOptions {
  exclusive: boolean;
  sourceCode: boolean;
}

export interface EstimateResult {
  core: CoreOption;
  selectedModules: ModuleOption[];
  corePrice: number;
  modulesPrice: number;
  baseSubtotal: number;
  exclusiveFee: number;
  sourceCodeFee: number;
  multiplierPercent: number;
  grandTotal: number;
  options: DeliveryOptions;
}

const ALL_MODULES: ModuleOption[] = MODULE_GROUPS.flatMap((group) => group.items);

export function formatVnd(amount: number): string {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${formatted}đ`;
}

export function calculateEstimate(
  coreId: CoreOption['id'],
  selectedModuleIds: string[],
  options: DeliveryOptions
): EstimateResult {
  const core = CORE_OPTIONS.find((item) => item.id === coreId) ?? CORE_OPTIONS[0];
  const selectedSet = new Set(selectedModuleIds);
  const selectedModules = ALL_MODULES.filter((mod) => selectedSet.has(mod.id));

  const corePrice = core.price;
  const modulesPrice = selectedModules.reduce((sum, mod) => sum + mod.price, 0);
  const baseSubtotal = corePrice + modulesPrice;

  const exclusiveFee = options.exclusive ? Math.round(baseSubtotal * 0.7) : 0;
  const sourceCodeFee = options.sourceCode ? Math.round(baseSubtotal * 1.0) : 0;
  const multiplierPercent =
    (options.exclusive ? 70 : 0) + (options.sourceCode ? 100 : 0);
  const grandTotal = baseSubtotal + exclusiveFee + sourceCodeFee;

  return {
    core,
    selectedModules,
    corePrice,
    modulesPrice,
    baseSubtotal,
    exclusiveFee,
    sourceCodeFee,
    multiplierPercent,
    grandTotal,
    options,
  };
}

export function buildDiscordSummaryText(
  estimate: EstimateResult,
  note?: string
): string {
  const cleanNote = note?.trim();
  const lines: string[] = [
    'YÊU CẦU ĐẶT CODE PLUGIN — CAPY STUDIO',
    '----------------------------------------',
  ];

  if (cleanNote) {
    lines.push(`Ghi chú server / ý tưởng: ${cleanNote}`);
    lines.push('');
  }

  lines.push(`1. Phần lõi: ${estimate.core.name} (${formatVnd(estimate.corePrice)})`);
  lines.push('');
  lines.push('2. Các module tính năng:');

  if (estimate.selectedModules.length === 0) {
    lines.push('- (Chưa chọn thêm module — chỉ lấy khung Core)');
  } else {
    for (const mod of estimate.selectedModules) {
      lines.push(`- ${mod.name}: +${formatVnd(mod.price)}`);
    }
  }

  lines.push('');
  lines.push('3. Tùy chọn bàn giao:');
  lines.push('- Bản .jar tiêu chuẩn: +0đ (mặc định)');
  if (estimate.options.exclusive) {
    lines.push(
      `- Độc quyền ý tưởng (+70% tổng giá module): +${formatVnd(estimate.exclusiveFee)}`
    );
  }
  if (estimate.options.sourceCode) {
    lines.push(
      `- Kèm Source Code (+100% tổng giá module): +${formatVnd(estimate.sourceCodeFee)}`
    );
  }

  lines.push('');
  lines.push(`Tạm tính (Lõi + Module): ${formatVnd(estimate.baseSubtotal)}`);
  if (estimate.multiplierPercent > 0) {
    lines.push(
      `Phụ phí bàn giao (+${estimate.multiplierPercent}%): +${formatVnd(
        estimate.exclusiveFee + estimate.sourceCodeFee
      )}`
    );
  }
  lines.push(`TỔNG ƯỚC LƯỢNG: ${formatVnd(estimate.grandTotal)}`);
  lines.push('----------------------------------------');
  lines.push(`Gửi vào ticket Discord Capy Studio: ${DISCORD_URL}`);

  return lines.join('\n');
}
