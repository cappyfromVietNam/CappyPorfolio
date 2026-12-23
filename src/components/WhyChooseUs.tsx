import { ShieldCheck, Smartphone, Sparkles, Zap } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/capyData.ts';
import { Reveal } from './Reveal.tsx';

function getWhyIcon(id: string) {
  switch (id) {
    case 'ui-ux':
      return Sparkles;
    case 'stability':
      return Zap;
    case 'cross-platform':
      return Smartphone;
    default:
      return ShieldCheck;
  }
}

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="border-b border-[var(--color-stone-line)] py-16 sm:py-20 lg:py-24"
    >
      <div className="capy-container">
        <Reveal>
          <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-birch)] sm:text-[36px]">
            Tại sao các chủ server chọn Capy Studio?
          </h2>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--color-stone-line)] bg-[var(--color-deepslate)]">
            <div className="grid divide-y divide-[var(--color-stone-line)] sm:grid-cols-2 sm:divide-y-0">
              {WHY_CHOOSE_US.map((item, idx) => {
                const Icon = getWhyIcon(item.id);
                const borderClasses =
                  idx === 0
                    ? 'sm:border-b sm:border-r sm:border-[var(--color-stone-line)]'
                    : idx === 1
                      ? 'sm:border-b sm:border-[var(--color-stone-line)]'
                      : idx === 2
                        ? 'sm:border-r sm:border-[var(--color-stone-line)]'
                        : '';
                return (
                  <article
                    key={item.id}
                    className={`p-7 transition-colors duration-200 hover:bg-[var(--color-spruce)]/45 sm:p-10 ${borderClasses}`}
                  >
                    <Icon
                      className="h-5 w-5 text-[var(--color-amber)]"
                      strokeWidth={1.5}
                    />
                    <h3 className="mt-4 text-[18px] font-semibold text-[var(--color-birch)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-[14px] leading-[1.65] text-[var(--color-sandstone)]">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
