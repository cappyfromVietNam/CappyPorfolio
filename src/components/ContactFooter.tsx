import { Github } from 'lucide-react';
import { DISCORD_URL, GITHUB_URL } from '../data/capyData.ts';
import { DiscordIcon } from './DiscordIcon.tsx';
import { PixelCapybara, PixelLantern } from './MinecraftPixels.tsx';
import { Reveal } from './Reveal.tsx';

export function ContactFooter() {
  return (
    <footer id="contact" className="bg-[#0d0b09]">
      <div className="capy-container py-16 sm:py-20">
        <Reveal>
          <div className="slot-bevel rounded-2xl border border-[var(--color-stone-strong)] bg-[var(--color-deepslate)] p-6 sm:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-end gap-2.5" aria-hidden="true">
                  <PixelCapybara size={52} />
                  <PixelLantern size={28} className="mb-0.5" />
                </div>
                <h2 className="mt-4 text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-birch)] sm:text-[40px]">
                  Sẵn sàng nâng cấp server của bạn?
                </h2>
                <p className="mt-3 text-[15px] leading-[1.68] text-[var(--color-sandstone)] sm:text-[16px]">
                  Nhắn tin trực tiếp cho đội ngũ Capy Studio để nhận tư vấn miễn phí về ý tưởng, báo giá plugin hoặc đặt lịch setup server trọn gói.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="capy-btn-primary inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-[14px] font-medium"
                >
                  <DiscordIcon className="h-4.5 w-4.5" />
                  <span>Discord Capy Studio</span>
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="capy-btn-secondary inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-[14px] font-medium"
                >
                  <Github className="h-4 w-4 text-[var(--color-sandstone)]" strokeWidth={1.5} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--color-stone-line)] pt-6 text-[13px] text-[var(--color-slate)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CappyBooMc • Capy Studio. Built with passion for Minecraft communities.</p>
          <div className="flex flex-wrap items-center gap-5 font-mono text-[12px]">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[var(--color-birch)]"
            >
              discord.gg/NwcQzxxPhp
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[var(--color-birch)]"
            >
              @cappyfromVietNam
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
