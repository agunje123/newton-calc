import { Component, computed, EventEmitter, Output, signal } from '@angular/core';

const PARTS = [
  { id: 'head', label: 'Glava', icon: 'psychology' },
  { id: 'back', label: 'Leđa', icon: 'accessibility_new' },
  { id: 'knee', label: 'Koljeno', icon: 'directions_walk' },
  { id: 'soul', label: 'Duša', icon: 'auto_awesome' },
];

const SEVERITY_LABELS = [
  '',
  'Spreman za hidru.',
  'Samo mi treba za alibi.',
  'Ne igram obranu.',
  'Ne mogu bačvu pogoditi!',
  'Piši minus.',
];

const SEVERITY_EMOJIS = ['', '⚡', '🩹', '🧊', '🧱', '💀'];

@Component({
  selector: 'app-diagnosis',
  imports: [],
  template: `
    <section class="flex flex-col gap-10">
      <h1 class="header-text">
        Što je
        <span class="header-accent">izvor</span> boli?
      </h1>
      <section class="grid grid-cols-2 gap-3">
        @for (part of parts; track part.id) {
          <button
            (click)="selectedPart.set(part.id)"
            class="rounded-2xl p-5 flex flex-col items-center gap-3 transition-colors cursor-pointer"
            [class.bg-primary-500]="selectedPart() === part.id"
            [class.text-white]="selectedPart() === part.id"
            [class.bg-white]="selectedPart() !== part.id"
            [class.text-neutral-700]="selectedPart() !== part.id"
          >
            <div
              class="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
              [class.bg-white/20]="selectedPart() === part.id"
              [class.bg-neutral-100]="selectedPart() !== part.id"
            >
              <span
                class="material-symbols-rounded text-2xl"
                [class.text-white]="selectedPart() === part.id"
                [class.text-neutral-500]="selectedPart() !== part.id"
                >{{ part.icon }}</span
              >
            </div>
            <span class="text-sm font-semibold">{{ part.label }}</span>
          </button>
        }
      </section>

      <section class="bg-neutral-100 rounded-2xl p-5 flex flex-col gap-4">
        <div class="flex items-start justify-between">
          <div>
            <h3 class="font-bold text-neutral-950">Mjerilo boli</h3>
            <p class="text-xs text-neutral-400 italic mt-1">
              Za točan izračun, budite što iskreniji.
            </p>
          </div>
          <span class="text-5xl font-black text-primary-500 leading-none">{{ severity() }}</span>
        </div>
        <input
          type="range"
          min="1"
          max="5"
          [value]="severity()"
          (input)="onSeverityChange($event)"
          class="w-full accent-primary-500 cursor-pointer"
        />
        <div class="flex justify-between text-xs text-neutral-400 -mt-2 px-0.5">
          @for (n of scale; track n) {
            <span>{{ n }}</span>
          }
        </div>
        <div class="bg-white rounded-xl px-4 py-3 flex items-center justify-between">
          <div>
            <p class="text-xs font-bold text-primary-500 uppercase tracking-widest">Razina:</p>
            <p class="text-secondary-500 font-bold mt-0.5">{{ severityLabel() }}</p>
          </div>
          <span class="text-2xl">{{ severityEmoji() }}</span>
        </div>
      </section>
      <button class="btn" (click)="proceed.emit(severity())">
        Izračunaj Njutnažu
        <span class="material-symbols-rounded">bar_chart</span>
      </button>
    </section>
  `,
})
export class Diagnosis {
  @Output() proceed = new EventEmitter<number>();

  readonly parts = PARTS;
  readonly scale = [1, 2, 3, 4, 5];

  selectedPart = signal('back');
  severity = signal(1);

  readonly severityLabel = computed(() => SEVERITY_LABELS[this.severity()]);
  readonly severityEmoji = computed(() => SEVERITY_EMOJIS[this.severity()]);

  onSeverityChange(event: Event) {
    this.severity.set(+(event.target as HTMLInputElement).value);
  }
}
