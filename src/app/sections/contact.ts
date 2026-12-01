import { Component, inject } from '@angular/core';
import { LINKS } from '../data/stack';
import { I18n } from '../i18n/i18n';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-contact',
  imports: [Reveal],
  template: `
    <section id="contact" class="scroll-mt-24 px-5 py-24 md:py-32">
      <div class="mx-auto max-w-6xl">
        <div
          appReveal
          class="relative isolate overflow-hidden rounded-[2rem] bg-accent p-8 text-black md:rounded-[3rem] md:p-16"
        >
          <span
            class="animate-spin-slow absolute -top-10 -right-6 -z-10 text-[16rem] leading-none text-pop md:text-[22rem]"
            aria-hidden="true"
            >✦</span
          >

          <p class="eyebrow mb-6 !text-black/70">
            <span class="text-black">03</span> / {{ t().contact.label }}
          </p>

          <h2
            class="m-0 max-w-3xl font-display text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.92] font-extrabold tracking-tighter"
          >
            {{ t().contact.title }}
          </h2>

          <p class="mt-8 mb-0 max-w-xl text-lg leading-relaxed md:text-xl">{{ t().contact.text }}</p>
          <p class="mt-3 mb-0 max-w-xl text-lg font-semibold md:text-xl">{{ t().contact.textSub }}</p>

          <div class="mt-10 flex flex-wrap gap-3">
            <a [href]="links.email" class="btn bg-black text-accent hover:bg-pop hover:text-black">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757Zm3.436-.586L16 11.801V4.697l-5.803 3.546Z" />
              </svg>
              {{ t().contact.email }}
            </a>
            <a
              [href]="links.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="btn bg-black text-accent hover:bg-pop hover:text-black"
            >
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
              </svg>
              {{ t().contact.linkedin }}
              <span class="sr-only"> (nova aba)</span>
            </a>
            <a
              [href]="links.github"
              target="_blank"
              rel="noopener noreferrer"
              class="btn bg-black text-accent hover:bg-pop hover:text-black"
            >
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              {{ t().contact.github }}
              <span class="sr-only"> (nova aba)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  protected readonly t = inject(I18n).t;
  protected readonly links = LINKS;
}
