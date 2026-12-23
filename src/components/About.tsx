import { ABOUT_VALUES } from '../data/capyData.ts';
import { PixelCapybara } from './MinecraftPixels.tsx';
import { Reveal } from './Reveal.tsx';

const PROFILE_SPECS = [
  { label: 'Xuất phát điểm', value: 'Vận hành Skyblock & Survival thực chiến' },
  { label: 'Nền tảng lõi', value: 'Paper 1.21+ / Folia' },
  { label: 'Đa nền tảng', value: 'Geyser / Floodgate / Cumulus' },
  { label: 'Giao diện & UI', value: '3D ItemDisplay & Adventure MiniMessage' },
  { label: 'Tích hợp quen thuộc', value: 'ItemsAdder / MMOItems / MythicMobs' },
];

export function About() {
  return (
    <section
      id="about"
      className="border-b border-[var(--color-stone-line)] py-16 sm:py-20 lg:py-24"
    >
      <div className="capy-container">
        <Reveal>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Clean technical studio dossier with transparent pixel Item Frame */}
            <div className="lg:col-span-5">
              <div className="slot-bevel rounded-2xl border border-[var(--color-stone-line)] bg-[var(--color-deepslate)] p-6 sm:p-7">
                <div className="flex items-center gap-4 border-b border-[var(--color-stone-line)] pb-5">
                  <div className="slot-recessed flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[var(--color-amber-border)] bg-[var(--color-slot)]">
                    <PixelCapybara size={44} label="Biểu tượng pixel Capybara của Capy Studio" />
                  </div>
                  <div>
                    <div className="font-[var(--font-display)] text-[20px] font-semibold text-[var(--color-birch)]">
                      CappyBooMc
                    </div>
                    <p className="text-[13px] text-[var(--color-sandstone)]">
                      Founder · Capy Studio
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-[var(--color-stone-line)] text-[14px]">
                  {PROFILE_SPECS.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="shrink-0 text-[var(--color-slate)]">
                        {spec.label}
                      </dt>
                      <dd className="font-mono text-[13px] text-[var(--color-birch)] sm:text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-birch)] sm:text-[38px]">
                Về CappyBooMc &amp; Capy Studio
              </h2>
              <p className="mt-5 max-w-4xl text-[15px] leading-[1.72] text-[var(--color-sandstone)] sm:text-[16px]">
                Mình xuất phát từ việc tự vận hành các cụm server Skyblock và Survival thực chiến, nên mình hiểu rõ một chủ server thực sự cần gì: tính năng độc đáo để giữ chân người chơi, tối ưu hiệu năng để không lag, và giao diện đẹp trên cả PC lẫn Mobile (Bedrock).
              </p>
              <p className="mt-4 max-w-4xl text-[15px] leading-[1.72] text-[var(--color-sandstone)] sm:text-[16px]">
                Thay vì chỉ làm ra những đoạn code khô khan, mình tập trung vào tư duy kiến trúc hệ thống (System Architecture), trải nghiệm người dùng (UI/UX) và độ tương thích đa nền tảng. Capy Studio ra đời để đóng gói những kinh nghiệm đó thành các plugin chất lượng cao và dịch vụ setup chuyên nghiệp cho cộng đồng Minecraft.
              </p>

              <dl className="mt-8 divide-y divide-[var(--color-stone-line)] border-t border-[var(--color-stone-line)]">
                {ABOUT_VALUES.map((item) => (
                  <div
                    key={item.title}
                    className="grid gap-1.5 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-[15px] font-medium text-[var(--color-birch)] sm:col-span-5">
                      {item.title}
                    </dt>
                    <dd className="text-[14px] leading-[1.6] text-[var(--color-sandstone)] sm:col-span-7">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
