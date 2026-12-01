import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Lang, dictionaries } from './locales';

const SITE = 'https://andressa-dev.vercel.app';

@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly lang = signal<Lang>('pt');
  readonly t = computed(() => dictionaries[this.lang()]);
  readonly otherLang = computed<Lang>(() => (this.lang() === 'pt' ? 'en' : 'pt'));

  use(lang: Lang): void {
    this.lang.set(lang);
    const t = dictionaries[lang];

    this.doc.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    this.title.setTitle(t.meta.title);
    this.meta.updateTag({ name: 'description', content: t.meta.description });
    this.meta.updateTag({ property: 'og:title', content: t.meta.title });
    this.meta.updateTag({ property: 'og:description', content: t.meta.description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: `${SITE}/${lang}` });
    this.meta.updateTag({
      property: 'og:locale',
      content: lang === 'pt' ? 'pt_BR' : 'en_US',
    });

    this.setLink('canonical', `${SITE}/${lang}`);
    this.setLink('alternate', `${SITE}/pt`, 'pt-BR');
    this.setLink('alternate', `${SITE}/en`, 'en');
  }

  /** Cria ou atualiza <link rel="canonical|alternate"> no <head>. */
  private setLink(rel: string, href: string, hreflang?: string): void {
    const selector = hreflang
      ? `link[rel="${rel}"][hreflang="${hreflang}"]`
      : `link[rel="${rel}"]:not([hreflang])`;
    let el = this.doc.head.querySelector<HTMLLinkElement>(selector);
    if (!el) {
      el = this.doc.createElement('link');
      el.setAttribute('rel', rel);
      if (hreflang) el.setAttribute('hreflang', hreflang);
      this.doc.head.appendChild(el);
    }
    el.setAttribute('href', href);
  }
}
