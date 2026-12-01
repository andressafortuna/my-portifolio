import { Component } from '@angular/core';
import { ALL_TECH } from '../data/stack';

/** Duas faixas inclinadas que se cruzam, com as tecnologias passando em loop. */
@Component({
  selector: 'app-marquee',
  template: `
    <div class="relative my-4 h-44 overflow-hidden md:h-56" aria-hidden="true">
      <div
        class="absolute top-1/2 -left-[5%] w-[110%] -translate-y-1/2 -rotate-3 overflow-hidden border-y-2 border-black bg-pop py-3 text-black"
      >
        <div class="animate-marquee-reverse flex w-max">
          @for (n of loop; track $index) {
            <span class="flex items-center gap-6 pr-6 font-display text-2xl font-extrabold tracking-tight whitespace-nowrap uppercase md:text-4xl">
              {{ n }} <span class="text-lg">✦</span>
            </span>
          }
        </div>
      </div>

      <div
        class="absolute top-1/2 -left-[5%] w-[110%] -translate-y-1/2 rotate-2 overflow-hidden border-y-2 border-black bg-accent py-3 text-black"
      >
        <div class="animate-marquee flex w-max">
          @for (n of loop; track $index) {
            <span class="flex items-center gap-6 pr-6 font-mono text-lg font-bold whitespace-nowrap uppercase md:text-2xl">
              {{ n }} <span class="text-base">✦</span>
            </span>
          }
        </div>
      </div>
    </div>
  `,
})
export class Marquee {
  /** A lista duas vezes: o loop anda -50% e recomeça sem pulo. */
  protected readonly loop = [...ALL_TECH, ...ALL_TECH];
}
