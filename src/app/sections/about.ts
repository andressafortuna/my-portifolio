import { Component, inject } from '@angular/core';
import { I18n } from '../i18n/i18n';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  template: `
    <section id="about" class="scroll-mt-24 px-5 py-24 md:py-32">
      <div class="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <p appReveal class="eyebrow mb-6">
            <span class="text-pop">01</span> / {{ t().about.label }}
          </p>
          <p
            appReveal
            [revealDelay]="100"
            class="m-0 font-display text-[clamp(1.75rem,4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-fg"
          >
            {{ t().about.text }}
          </p>
        </div>

        <dl class="m-0 grid content-start gap-4">
          <div
            appReveal
            [revealDelay]="120"
            class="group rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-transparent hover:bg-accent hover:text-black"
          >
            <dt class="eyebrow transition-colors group-hover:text-black/70">{{ t().about.yearsLabel }}</dt>
            <dd class="m-0 mt-2 font-display text-6xl font-extrabold tracking-tighter text-ink group-hover:text-black">
              {{ t().about.years }}
            </dd>
          </div>

          <div
            appReveal
            [revealDelay]="200"
            class="group rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-transparent hover:bg-pop hover:text-black"
          >
            <dt class="eyebrow transition-colors group-hover:text-black/70">{{ t().about.cloudLabel }}</dt>
            <dd class="m-0 mt-2 font-display text-6xl font-extrabold tracking-tighter text-ink group-hover:text-black">
              {{ t().about.cloud }}
            </dd>
          </div>

          <div
            appReveal
            [revealDelay]="280"
            class="group rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-transparent hover:bg-accent hover:text-black"
          >
            <dt class="eyebrow transition-colors group-hover:text-black/70">{{ t().about.fullstackLabel }}</dt>
            <dd class="m-0 mt-2 font-display text-5xl font-extrabold tracking-tighter text-ink group-hover:text-black">
              {{ t().about.fullstack }}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  `,
})
export class About {
  protected readonly t = inject(I18n).t;
}
