import { DOCUMENT } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type ThemeName = 'dark' | 'light';

/**
 * O tema escuro é o padrão (:root). O tema claro é a classe `light` no <html>.
 * O script inline do index.html aplica a classe antes da primeira pintura,
 * então aqui só lemos o estado já aplicado e alternamos.
 */
@Injectable({ providedIn: 'root' })
export class Theme {
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly theme = signal<ThemeName>(
    this.doc.documentElement.classList.contains('light') ? 'light' : 'dark',
  );

  toggle(): void {
    const next: ThemeName = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.doc.documentElement.classList.toggle('light', next === 'light');
    if (this.isBrowser) {
      try {
        localStorage.setItem('theme', next);
      } catch {
        /* armazenamento indisponível: ignora */
      }
    }
  }
}
