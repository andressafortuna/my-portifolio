import { DestroyRef, Component, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, Reveal],
  template: `
    <section id="home" class="relative isolate overflow-hidden px-5 pt-36 pb-24 md:pt-44 md:pb-32">
      <!-- fundo: grade de pontos + manchas de cor -->
      <div class="dot-grid absolute inset-0 -z-10" aria-hidden="true"></div>
      <div
        class="animate-float absolute -top-24 -right-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/25 blur-3xl"
        aria-hidden="true"
      ></div>
      <div
        class="animate-float absolute bottom-0 -left-32 -z-10 h-[22rem] w-[22rem] rounded-full bg-pop/20 blur-3xl [animation-delay:-4s]"
        aria-hidden="true"
      ></div>

      <div class="mx-auto max-w-6xl">
        <p appReveal class="eyebrow mb-8 flex items-center gap-3">
          <span class="text-pop" aria-hidden="true">✦</span>
          {{ t().hero.eyebrow }}
        </p>

        <h1
          class="m-0 font-display text-[clamp(2.75rem,8.5vw,6.75rem)] leading-[0.95] font-extrabold tracking-tighter"
        >
          <span appReveal [revealDelay]="80" class="block">{{ t().hero.line1 }}</span>
          <span appReveal [revealDelay]="160" class="block text-fg/40">{{ t().hero.line2 }}</span>
          <span appReveal [revealDelay]="240" class="relative mt-3 block">
            <span
              class="inline-block -rotate-2 rounded-[0.18em] bg-accent px-[0.16em] pb-[0.06em] text-black"
            >
              {{ t().hero.highlight }}<span class="animate-caret text-pop">_</span>
            </span>
            <span
              class="animate-spin-slow absolute -top-[0.1em] ml-3 inline-block text-[0.5em] text-pop"
              aria-hidden="true"
              >✦</span
            >
          </span>
        </h1>

        <div class="mt-14 grid items-end gap-10 md:grid-cols-[1fr_auto]">
          <div appReveal [revealDelay]="340">
            <p class="m-0 max-w-xl text-xl leading-snug text-fg md:text-2xl">
              {{ t().hero.tagline }}
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <a [routerLink]="[]" fragment="contact" class="btn btn-pop">
                {{ t().hero.ctaContact }}
                <span aria-hidden="true">↗</span>
              </a>
              <a [routerLink]="[]" fragment="experience" class="btn btn-ghost">
                {{ t().hero.ctaExperience }}
              </a>
            </div>
          </div>

          <p appReveal [revealDelay]="420" class="eyebrow m-0 md:text-right">
            {{ t().hero.clock }} · <span class="tabular-nums text-fg">{{ time() }}</span>
          </p>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly t = inject(I18n).t;
  protected readonly time = signal('--:--');

  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const fmt = new Intl.DateTimeFormat('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'America/Sao_Paulo',
      });
      const tick = () => this.time.set(fmt.format(new Date()));
      tick();
      const id = setInterval(tick, 10_000);
      this.destroyRef.onDestroy(() => clearInterval(id));
    });
  }
}
