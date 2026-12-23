import {
  ArrowRight,
  Bot,
  Boxes,
  Code2,
  Map,
  Smartphone,
} from 'lucide-react';
import { DISCORD_URL, SERVICES } from '../data/capyData.ts';
import { Reveal } from './Reveal.tsx';

function getServiceIcon(id: string) {
  switch (id) {
    case 'custom-plugin':
      return Code2;
    case 'server-setup':
      return Boxes;
    case 'cross-platform':
      return Smartphone;
    case 'build-map':
      return Map;
    default:
      return Bot;
  }
}

export function Services() {
  const [customPlugin, crossPlatform, buildMap, discordBot, serverSetup] = SERVICES;
  const CustomIcon = getServiceIcon(customPlugin.id);
  const CrossIcon = getServiceIcon(crossPlatform.id);
  const MapIcon = getServiceIcon(buildMap.id);
  const BotIcon = getServiceIcon(discordBot.id);
  const SetupIcon = getServiceIcon(serverSetup.id);

  return (
    <section
      id="services"
      className="border-b border-[var(--color-stone-line)] py-16 sm:py-20 lg:py-24"
    >
      <div className="capy-container">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-birch)] sm:text-[36px]">
                Dịch vụ tại Capy Studio
              </h2>
              <p className="mt-2.5 text-[15px] text-[var(--color-sandstone)]">
                Từ ý tưởng sơ khai đến một cụm server vận hành trơn tru.
              </p>
            </div>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="capy-btn-secondary inline-flex h-10 shrink-0 items-center justify-center rounded-lg px-4 text-[14px] font-medium"
            >
              Liên hệ báo giá trên Discord
            </a>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="mt-10 grid gap-4 md:grid-cols-6">
          {/* Primary wide service */}
          <article className="slot-bevel capy-card-hover flex flex-col rounded-2xl border border-[var(--color-amber-border)]/70 bg-[#1f1a15] p-6 sm:p-7 md:col-span-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-amber-border)] bg-[var(--color-amber-soft)] text-[var(--color-amber)]">
              <CustomIcon className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <h3 className="mt-5 text-[21px] font-semibold leading-[1.28] text-[var(--color-birch)]">
              {customPlugin.title}
            </h3>
            <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.65] text-[var(--color-sandstone)]">
              {customPlugin.description}
            </p>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-slate)]">
              {customPlugin.detail}
            </p>

            {/* Minimal workflow strip specific to plugin development */}
            <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-[var(--color-stone-line)] bg-[var(--color-slot)] px-4 py-3 text-[13px] text-[var(--color-sandstone)]">
              <span className="text-[var(--color-birch)]">Ý tưởng / Mod</span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--color-amber)]" strokeWidth={1.75} />
              <span className="font-mono text-[12px] text-[var(--color-birch)]">Paper + Folia</span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--color-amber)]" strokeWidth={1.75} />
              <span>Không cần cài mod phía client</span>
            </div>

            <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
              {customPlugin.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--color-stone-line)] bg-[var(--color-obsidian)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--color-sandstone)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {/* Cross-platform service */}
          <article className="slot-bevel capy-card-hover flex flex-col rounded-2xl border border-[var(--color-stone-line)] bg-[var(--color-deepslate)] p-6 md:col-span-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-stone-line)] bg-[var(--color-spruce)] text-[var(--color-sandstone)]">
              <CrossIcon className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <h3 className="mt-5 text-[18px] font-semibold leading-[1.3] text-[var(--color-birch)]">
              {crossPlatform.title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-sandstone)]">
              {crossPlatform.description}
            </p>
            <p className="mt-2 text-[13px] leading-[1.55] text-[var(--color-slate)]">
              {crossPlatform.detail}
            </p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
              {crossPlatform.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--color-stone-line)] bg-[var(--color-slot)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-sandstone)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {/* Bottom 3 bento cards */}
          <article className="slot-bevel capy-card-hover flex flex-col rounded-2xl border border-[var(--color-stone-line)] bg-[var(--color-deepslate)] p-6 md:col-span-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-stone-line)] bg-[var(--color-spruce)] text-[var(--color-sandstone)]">
              <MapIcon className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <h3 className="mt-5 text-[18px] font-semibold leading-[1.3] text-[var(--color-birch)]">
              {buildMap.title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-sandstone)]">
              {buildMap.description}
            </p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
              {buildMap.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--color-stone-line)] bg-[var(--color-slot)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-sandstone)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          <article className="slot-bevel capy-card-hover flex flex-col rounded-2xl border border-[var(--color-stone-line)] bg-[var(--color-deepslate)] p-6 md:col-span-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-stone-line)] bg-[var(--color-spruce)] text-[var(--color-sandstone)]">
              <BotIcon className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <h3 className="mt-5 text-[18px] font-semibold leading-[1.3] text-[var(--color-birch)]">
              {discordBot.title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-sandstone)]">
              {discordBot.description}
            </p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
              {discordBot.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--color-stone-line)] bg-[var(--color-slot)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-sandstone)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          <article className="slot-bevel capy-card-hover flex flex-col rounded-2xl border border-[var(--color-stone-strong)] bg-[var(--color-spruce)] p-6 md:col-span-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-stone-strong)] bg-[var(--color-deepslate)] text-[var(--color-emerald)]">
              <SetupIcon className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <h3 className="mt-5 text-[18px] font-semibold leading-[1.3] text-[var(--color-birch)]">
              {serverSetup.title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-sandstone)]">
              {serverSetup.description}
            </p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
              {serverSetup.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--color-stone-line)] bg-[var(--color-slot)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-sandstone)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
