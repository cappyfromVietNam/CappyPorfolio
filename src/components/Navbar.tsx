import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DISCORD_URL } from '../data/capyData.ts';
import { DiscordIcon } from './DiscordIcon.tsx';
import { PixelCapybara } from './MinecraftPixels.tsx';

const NAV_LINKS = [
  { href: '#about', id: 'about', label: 'Giới thiệu' },
  { href: '#services', id: 'services', label: 'Dịch vụ' },
  { href: '#projects', id: 'projects', label: 'Sản phẩm' },
  { href: '#estimator', id: 'estimator', label: 'Ước lượng giá' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const updateIndicator = useCallback((id: string) => {
    const navEl = navRef.current;
    const linkEl = id ? linkRefs.current[id] : null;
    if (!navEl || !linkEl) {
      setIndicator((prev) => ({ ...prev, visible: false }));
      return;
    }
    setIndicator({
      left: linkEl.offsetLeft + 14,
      width: Math.max(0, linkEl.offsetWidth - 28),
      visible: true,
    });
  }, []);

  useEffect(() => {
    const elements = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleEntries.length > 0) {
          setActiveId(visibleEntries[0].target.id);
        } else if (window.scrollY < 240) {
          setActiveId('');
        }
      },
      {
        rootMargin: '-120px 0px -55% 0px',
        threshold: [0, 0.2],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollTop = () => {
      if (window.scrollY < 240) {
        setActiveId('');
      }
    };
    window.addEventListener('scroll', handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, []);

  useEffect(() => {
    updateIndicator(activeId);

    const handleResize = () => updateIndicator(activeId);
    window.addEventListener('resize', handleResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => updateIndicator(activeId)).catch(() => {});
    }
    return () => window.removeEventListener('resize', handleResize);
  }, [activeId, updateIndicator]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[var(--color-stone-line)] bg-[var(--color-obsidian)]/94 backdrop-blur-md">
      <div className="capy-container flex h-full items-center justify-between">
        <a
          href="#top"
          onClick={() => setActiveId('')}
          className="inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 text-[var(--color-birch)] transition-opacity duration-150 hover:opacity-85"
          aria-label="Trang chủ Capy Studio"
        >
          <span
            aria-hidden="true"
            className="slot-bevel flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-stone-strong)] bg-[var(--color-deepslate)]"
          >
            <PixelCapybara size={24} />
          </span>
          <span className="font-[var(--font-display)] text-[17px] font-semibold tracking-[-0.02em] text-[var(--color-birch)]">
            Capy Studio
          </span>
        </a>

        <nav
          ref={navRef}
          className="relative hidden items-center gap-1 md:flex"
          aria-label="Điều hướng chính"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                onClick={() => setActiveId(link.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`rounded-lg px-3.5 py-2 text-[14px] transition-colors duration-180 ${
                  isActive
                    ? 'text-[var(--color-birch)]'
                    : 'text-[var(--color-sandstone)] hover:bg-[var(--color-spruce)] hover:text-[var(--color-birch)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[11px] left-0 h-[2px] rounded-full bg-[var(--color-amber)]"
            style={{
              width: `${indicator.width}px`,
              opacity: indicator.visible ? 1 : 0,
              transform: `translateX(${indicator.left}px)`,
              transition:
                'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), width 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="capy-btn-secondary hidden h-9 items-center justify-center gap-1.5 rounded-lg px-3.5 text-[14px] font-medium md:inline-flex"
          >
            <DiscordIcon className="h-4 w-4 text-[var(--color-sandstone)]" />
            <span>Discord</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-stone-line)] bg-[var(--color-deepslate)] text-[var(--color-birch)] transition-colors duration-150 hover:bg-[var(--color-spruce)] md:hidden"
          >
            {menuOpen ? (
              <X className="h-4.5 w-4.5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4.5 w-4.5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Điều hướng di động"
          className="capy-tab-in border-b border-[var(--color-stone-line)] bg-[var(--color-obsidian)] px-4 pb-4 pt-2 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.id);
                    setMenuOpen(false);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex h-11 items-center rounded-lg px-3 text-[15px] transition-colors duration-150 ${
                    isActive
                      ? 'bg-[var(--color-spruce)] font-medium text-[var(--color-birch)]'
                      : 'text-[var(--color-sandstone)] hover:bg-[var(--color-spruce)] hover:text-[var(--color-birch)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="capy-btn-primary mt-2 flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-[14px] font-medium"
            >
              <DiscordIcon className="h-4 w-4" />
              <span>Thuê dịch vụ qua Discord</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
