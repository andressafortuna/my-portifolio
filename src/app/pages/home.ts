import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n';
import { Footer } from '../layout/footer';
import { Header } from '../layout/header';
import { About } from '../sections/about';
import { Contact } from '../sections/contact';
import { Experience } from '../sections/experience';
import { Hero } from '../sections/hero';
import { Marquee } from '../sections/marquee';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Header, Hero, Marquee, About, Experience, Contact, Footer],
  template: `
    <a class="skip-link" [routerLink]="[]" fragment="main">{{ t().header.skip }}</a>
    <app-header />
    <main id="main" tabindex="-1" class="outline-none">
      <app-hero />
      <app-marquee />
      <app-about />
      <app-experience />
      <app-contact />
    </main>
    <app-footer />
  `,
})
export class Home {
  protected readonly t = inject(I18n).t;
}
