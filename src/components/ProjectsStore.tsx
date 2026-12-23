import { useState } from 'react';
import { Package, Wrench } from 'lucide-react';
import {
  CAPPY_ECOSYSTEM_PROJECTS,
  DISCORD_URL,
  MOD_PORT_PROJECTS,
  type ProjectItem,
} from '../data/capyData.ts';
import { DiscordIcon } from './DiscordIcon.tsx';
import { Reveal } from './Reveal.tsx';

type StoreTab = 'mod-port' | 'cappy-system';

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="slot-bevel capy-card-hover flex h-full flex-col rounded-2xl border border-[var(--color-stone-line)] bg-[var(--color-deepslate)] p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[17px] font-semibold leading-[1.3] text-[var(--color-birch)]">
          {project.name}
        </h3>
        <span className="shrink-0 rounded-md border border-[var(--color-stone-line)] bg-[var(--color-slot)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-sandstone)]">
          {project.badge}
        </span>
      </div>

      <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--color-sandstone)]">
        {project.description}
      </p>

      <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-[var(--color-slot)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-slate)]"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--color-stone-line)] pt-4">
        <span className="font-mono text-[13px] tabular-nums text-[var(--color-emerald)]">
          {project.priceNote}
        </span>
        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md px-2.5 py-1 text-[13px] font-medium text-[var(--color-birch)] underline decoration-[var(--color-stone-strong)] capy-link transition-colors duration-150 hover:decoration-[var(--color-amber)]"
        >
          {project.isFree ? 'Nhận miễn phí' : 'Hỏi mua'}
        </a>
      </div>
    </article>
  );
}

export function ProjectsStore() {
  const [activeTab, setActiveTab] = useState<StoreTab>('mod-port');
  const projects =
    activeTab === 'mod-port' ? MOD_PORT_PROJECTS : CAPPY_ECOSYSTEM_PROJECTS;
  const [featured, ...others] = projects;

  return (
    <section
      id="projects"
      className="border-b border-[var(--color-stone-line)] py-16 sm:py-20 lg:py-24"
    >
      <div className="capy-container">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-birch)] sm:text-[36px]">
                Sản phẩm &amp; dự án tiêu biểu
              </h2>
              <p className="mt-2.5 max-w-xl text-[15px] text-[var(--color-sandstone)]">
                Chọn danh mục để xem các bản mod-port và công cụ do Capy Studio phát triển.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Lọc danh mục sản phẩm Capy Studio"
              className="slot-recessed relative grid grid-cols-2 rounded-xl border border-[var(--color-stone-line)] bg-[var(--color-slot)] p-1"
            >
              {/* Sliding active background indicator */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-lg bg-[var(--color-spruce)] shadow-[inset_0_1px_0_rgba(242,236,225,0.08)]"
                style={{
                  transform:
                    activeTab === 'mod-port'
                      ? 'translateX(0%)'
                      : 'translateX(100%)',
                  transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />

              <button
                type="button"
                role="tab"
                id="tab-mod-port"
                aria-selected={activeTab === 'mod-port'}
                aria-controls="panel-projects"
                onClick={() => setActiveTab('mod-port')}
                className={`relative z-10 inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-[14px] font-medium transition-colors duration-180 ${
                  activeTab === 'mod-port'
                    ? 'text-[var(--color-birch)]'
                    : 'text-[var(--color-slate)] hover:text-[var(--color-sandstone)]'
                }`}
              >
                <Package className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span className="whitespace-nowrap">Plugin Mod-Port</span>
                <span className="font-mono text-[12px] tabular-nums text-[var(--color-slate)]">
                  {MOD_PORT_PROJECTS.length}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                id="tab-cappy-system"
                aria-selected={activeTab === 'cappy-system'}
                aria-controls="panel-projects"
                onClick={() => setActiveTab('cappy-system')}
                className={`relative z-10 inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-[14px] font-medium transition-colors duration-180 ${
                  activeTab === 'cappy-system'
                    ? 'text-[var(--color-birch)]'
                    : 'text-[var(--color-slate)] hover:text-[var(--color-sandstone)]'
                }`}
              >
                <Wrench className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span className="whitespace-nowrap">Hệ sinh thái Cappy</span>
                <span className="font-mono text-[12px] tabular-nums text-[var(--color-slate)]">
                  {CAPPY_ECOSYSTEM_PROJECTS.length}
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        <div
          key={`note-${activeTab}`}
          className="capy-tab-in mt-6 flex flex-col gap-2 rounded-xl border border-[var(--color-stone-line)] bg-[var(--color-slot)] px-4 py-3 text-[13px] text-[var(--color-sandstone)] sm:flex-row sm:items-center sm:justify-between"
        >
          {activeTab === 'mod-port' ? (
            <>
              <span>
                NirvanaPaper:{' '}
                <strong className="font-mono font-medium text-[var(--color-emerald)]">
                  Miễn phí (Free)
                </strong>{' '}
                • Bảng giá chính thức:{' '}
                <strong className="font-mono font-medium tabular-nums text-[var(--color-birch)]">
                  69.000đ – 350.000đ / plugin
                </strong>
              </span>
              <span className="font-mono text-[12px] text-[var(--color-emerald)]">
                Combo từ 3 plugin giảm 15% – 25%
              </span>
            </>
          ) : (
            <>
              <span>
                Công cụ chuyên biệt chuyển đổi resource pack Java ↔ Bedrock (ItemsAdder, Oraxen, Nexo)
              </span>
              <span className="font-mono text-[12px] text-[var(--color-sandstone)]">
                Hỗ trợ cấu hình &amp; tích hợp riêng theo yêu cầu
              </span>
            </>
          )}
        </div>

        <div
          key={activeTab}
          id="panel-projects"
          role="tabpanel"
          aria-labelledby={
            activeTab === 'mod-port' ? 'tab-mod-port' : 'tab-cappy-system'
          }
          className="capy-tab-in mt-6 space-y-4"
        >
          {/* Spotlight featured item */}
          <article className="slot-bevel capy-card-hover rounded-2xl border border-[var(--color-amber-border)]/75 bg-[#1f1a15] p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[24px] font-semibold leading-[1.2] text-[var(--color-birch)] sm:text-[26px]">
                    {featured.name}
                  </h3>
                  <span className="rounded-md border border-[var(--color-amber-border)] bg-[var(--color-amber-soft)] px-2.5 py-0.5 font-mono text-[12px] text-[var(--color-amber)]">
                    {featured.badge}
                  </span>
                </div>
                <p className="mt-3 text-[15px] leading-[1.65] text-[var(--color-sandstone)]">
                  {featured.description}
                </p>
                {featured.highlight && (
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-slate)]">
                    {featured.highlight}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--color-stone-line)] bg-[var(--color-obsidian)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--color-sandstone)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-3 border-t border-[var(--color-stone-line)] pt-5 lg:items-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div className="font-mono text-[22px] font-medium tabular-nums text-[var(--color-emerald)]">
                  {featured.priceNote}
                </div>
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="capy-btn-primary inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-[14px] font-medium"
                >
                  <DiscordIcon className="h-4 w-4" />
                  <span>
                    {featured.ctaLabel ??
                      (featured.isFree
                        ? 'Nhận miễn phí qua Discord'
                        : 'Hỏi mua qua Discord')}
                  </span>
                </a>
              </div>
            </div>
          </article>

          {/* Remaining shelf */}
          {others.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {others.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
