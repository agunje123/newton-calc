import { Component, computed, input } from '@angular/core';

const DATA_BY_SEVERITY: number[][] = [
  [20, 11, 16, 18, 19, 20, 20],
  [25, 10, 13, 15, 16, 20, 25],
  [30, 12, 13, 15, 16, 18, 20],
  [35, 12, 13, 15, 16, 18, 18],
  [40, 12, 13, 15, 16, 16, 17],
];

const W = 280,
  H = 100,
  PAD = 10;
const DAYS = ['1. dan', '2. dan', '3. dan', '4. dan', '5. dan', '6. dan', '7. dan'];

function computeChart(data: number[]) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * W,
    y: PAD + (1 - (v - min) / range) * (H - PAD * 2),
  }));
  return {
    polyline: pts.map((p) => `${p.x},${p.y}`).join(' '),
    area: `M${pts.map((p) => `${p.x},${p.y}`).join(' L')} L${W},${H} L0,${H} Z`,
    dots: pts.map((p, i) => ({ ...p, isLast: i === data.length - 1 })),
    today: data[data.length - 1],
    avg: Math.round(data.reduce((a, b) => a + b, 0) / data.length),
    peak: Math.max(...data),
  };
}

@Component({
  selector: 'app-results',
  imports: [],
  template: `
    <section class="flex flex-col gap-6">
      <h1 class="header-text">Vaša <span class="header-accent">njutnaža</span>.</h1>

      <div class="bg-white rounded-2xl p-5 flex flex-col gap-3">
        <span class="text-sm font-bold text-neutral-700">Njutni kroz tjedan</span>
        <svg viewBox="0 -5 280 115" xmlns="http://www.w3.org/2000/svg" class="w-full">
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#007aff" stop-opacity="0.15" />
              <stop offset="100%" stop-color="#007aff" stop-opacity="0" />
            </linearGradient>
          </defs>

          <line x1="0" y1="10" x2="280" y2="10" stroke="#e4e4e7" stroke-width="1" />
          <line x1="0" y1="55" x2="280" y2="55" stroke="#e4e4e7" stroke-width="1" />
          <line x1="0" y1="100" x2="280" y2="100" stroke="#e4e4e7" stroke-width="1" />

          <path [attr.d]="chart().area" fill="url(#areaGrad)" />

          <polyline
            [attr.points]="chart().polyline"
            fill="none"
            stroke="#007aff"
            stroke-width="2.5"
            stroke-linejoin="round"
            stroke-linecap="round"
          />

          @for (dot of chart().dots; track $index) {
            <circle
              [attr.cx]="dot.x"
              [attr.cy]="dot.y"
              [attr.r]="dot.isLast ? 5 : 3.5"
              [attr.fill]="dot.isLast ? '#007aff' : '#fff'"
              stroke="#007aff"
              stroke-width="2"
            />
          }
        </svg>

        <div class="flex justify-between text-xs text-neutral-400 px-0.5">
          @for (day of days; track day) {
            <span>{{ day }}</span>
          }
        </div>
      </div>

      <div class="bg-neutral-100 rounded-2xl p-5 flex flex-col gap-2">
        <div class="flex items-center gap-2">
          <span class="material-symbols-rounded text-primary-500">lab_research</span>
          <span class="text-sm font-bold text-neutral-800">Klinička procjena</span>
        </div>
        <p class="text-sm text-neutral-500 leading-relaxed">
          S ovakvom njutnažom, vaša šansa za oporavak je
          <strong class="text-neutral-700">{{ severityLabel() }}</strong
          >. Preporučujemo hidrataciju i dolazak na termin.
        </p>
      </div>
    </section>
  `,
})
export class Results {
  readonly severity = input<number>(1);
  readonly days = DAYS;

  readonly chart = computed(() => computeChart(DATA_BY_SEVERITY[this.severity() - 1]));

  readonly severityLabel = computed(
    () => ['', 'odlična', 'u redu', 'umjerena', 'loša', 'katastrofalna'][this.severity()],
  );
}
