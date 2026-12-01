import { Component, inject } from '@angular/core';
import { STACK_GROUPS } from '../data/stack';
import { I18n } from '../i18n/i18n';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-experience',
  imports: [Reveal],
  template: `
    <section id="experience" class="scroll-mt-24 px-5 py-24 md:py-32">
      <div class="mx-auto max-w-6xl">
        <p appReveal class="eyebrow mb-6">
          <span class="text-pop">02</span> / {{ t().experience.label }}
        </p>

        <div class="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <h2
            appReveal
            [revealDelay]="80"
            class="m-0 font-display text-[clamp(3rem,9vw,7rem)] leading-[0.92] font-extrabold tracking-tighter"
          >
            {{ t().experience.title }}<span class="text-pop">.</span>
          </h2>
          <p appReveal [revealDelay]="160" class="m-0 text-lg leading-relaxed text-muted md:text-xl">
            {{ t().experience.text }}
          </p>
        </div>

        <div appReveal class="mt-20 mb-8 max-w-2xl">
          <h3 class="m-0 font-display text-3xl font-bold tracking-tight md:text-4xl">
            {{ t().experience.subtitle }}
          </h3>
          <p class="mt-3 mb-0 text-muted">{{ t().experience.description }}</p>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          @for (group of groups; track group.key; let i = $index) {
            <div
              appReveal
              [revealDelay]="i * 90"
              [class]="'rounded-3xl border border-line bg-surface p-6 md:p-8' + (group.key === 'data' ? ' md:col-span-2' : '')"
            >
              <p class="eyebrow m-0 mb-5 flex items-center gap-2">
                <span class="text-pop" aria-hidden="true">✦</span>
                {{ groupLabel(group.key) }}
              </p>
              <ul class="m-0 flex list-none flex-wrap gap-2 p-0">
                @for (item of group.items; track item) {
                  <li
                    class="cursor-default rounded-full border border-line px-4 py-2 font-mono text-sm text-fg transition duration-200 hover:-translate-y-1 hover:border-transparent hover:bg-accent hover:text-black"
                  >
                    {{ item }}
                  </li>
                }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Experience {
  protected readonly t = inject(I18n).t;
  protected readonly groups = STACK_GROUPS;

  protected groupLabel(key: (typeof STACK_GROUPS)[number]['key']): string {
    return this.t().experience.groups[key];
  }
}
