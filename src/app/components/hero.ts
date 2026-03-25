import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  template: `
    <section class="flex flex-col gap-[4vh]">
      <h1 class="header-text">
        Muče vas njutni?<br />
        Saznaj koliko ih imaš <span class="header-accent">točno.</span>
      </h1>
      <div
        class="border border-amber-300 flex items-center gap-2 self-start bg-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full"
      >
        <span class="material-symbols-rounded">verified</span>
        Odobreno od strane Franka!
      </div>
      <div class="flex items-center justify-center gap-6">
        <button class="btn" (click)="proceed.emit()">Izmjeri njutnažu</button>
        <div class="flex flex-col">
          <span class="text-xs font-semibold uppercase tracking-widest text-neutral-400"
            >Prosječno čekanje:</span
          >
          <span class="text-secondary-500 font-bold text-sm">Nikakvo</span>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  @Output() proceed = new EventEmitter<void>();
}
