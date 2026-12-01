import { DestroyRef, Component, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n';
import { Theme } from '../theme/theme';

const SECTIONS = ['home', 'about', 'experience', 'contact'] as const;
type SectionId = (typeof SECTIONS)[number];

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header class="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        [attr.aria-label]="t().header.nav"
        class="mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full border border-line bg-bg/70 py-2 pr-2 pl-5 backdrop-blur-xl"
      >
        <a
          [routerLink]="[]"
          fragment="home"
          class="font-mono text-sm font-bold tracking-tight text-fg no-underline hover:text-ink"
        >
          {{ t().header.logo }}
        </a>

        <ul class="m-0 hidden list-none items-center gap-1 p-0 md:flex">
          @for (link of links(); track link.id) {
            <li>
              <a
                [routerLink]="[]"
                [fragment]="link.id"
                class="block rounded-full px-4 py-2 text-sm font-medium no-underline transition-colors"
                [class]="
                  active() === link.id
                    ? 'bg-accent text-black'
                    : 'text-muted hover:bg-line hover:text-fg'
                "
                [attr.aria-current]="active() === link.id ? 'true' : null"
              >
                {{ link.label }}
              </a>
            </li>
          }
        </ul>

        <div class="flex items-center gap-1">
          <a
            [routerLink]="['/', i18n.otherLang()]"
            preserveFragment
            [attr.aria-label]="t().header.switchLanguage"
            class="grid h-10 min-w-10 place-items-center rounded-full border border-line px-3 font-mono text-xs font-bold text-fg no-underline transition-colors hover:border-fg"
          >
            {{ t().header.otherLang }}
          </a>

          <button
            type="button"
            (click)="theme.toggle()"
            [attr.aria-label]="theme.theme() === 'dark' ? t().header.toLight : t().header.toDark"
            class="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line bg-transparent text-fg transition-colors hover:border-fg"
          >
            @if (theme.theme() === 'dark') {
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            } @else {
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            }
          </button>

          <button
            type="button"
            (click)="menuOpen.set(!menuOpen())"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="mobile-menu"
            [attr.aria-label]="menuOpen() ? t().header.closeMenu : t().header.openMenu"
            class="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-accent text-black md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
              @if (menuOpen()) {
                <path d="M6 6l12 12M18 6L6 18" />
              } @else {
                <path d="M4 8h16M4 16h16" />
              }
            </svg>
          </button>
        </div>
      </nav>

      @if (menuOpen()) {
        <ul
          id="mobile-menu"
          class="mx-auto mt-2 flex max-w-5xl list-none flex-col gap-1 rounded-3xl border border-line bg-bg/90 p-3 backdrop-blur-xl md:hidden"
        >
          @for (link of links(); track link.id) {
            <li>
              <a
                [routerLink]="[]"
                [fragment]="link.id"
                (click)="menuOpen.set(false)"
                class="block rounded-2xl px-4 py-3 text-lg font-semibold no-underline"
                [class]="active() === link.id ? 'bg-accent text-black' : 'text-fg'"
              >
                {{ link.label }}
              </a>
            </li>
          }
        </ul>
      }
    </header>
  `,
})
export class Header {
  protected readonly i18n = inject(I18n);
  protected readonly theme = inject(Theme);
  protected readonly t = this.i18n.t;

  protected readonly menuOpen = signal(false);
  protected readonly active = signal<SectionId>('home');

  protected links() {
    const h = this.t().header;
    return [
      { id: 'home', label: h.home },
      { id: 'about', label: h.about },
      { id: 'experience', label: h.experience },
      { id: 'contact', label: h.contact },
    ] satisfies { id: SectionId; label: string }[];
  }

  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) this.active.set(e.target.id as SectionId);
          }
        },
        { rootMargin: '-40% 0px -55% 0px' },
      );
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el) io.observe(el);
      }
      this.destroyRef.onDestroy(() => io.disconnect());
    });
  }
}
