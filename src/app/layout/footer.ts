import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="border-t border-line px-5 py-8">
      <div
        class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row"
      >
        <p class="m-0 flex items-center gap-2">
          {{ t().footer.text }}
          <span class="text-pop" aria-hidden="true">✦</span>
          &copy; {{ year }}
        </p>
        <a
          [routerLink]="[]"
          fragment="home"
          class="font-mono text-xs tracking-widest text-muted uppercase no-underline hover:text-fg"
        >
          {{ t().footer.top }} ↑
        </a>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly t = inject(I18n).t;
  protected readonly year = new Date().getFullYear();
}
