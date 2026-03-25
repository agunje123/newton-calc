import { Component, signal } from '@angular/core';
import { Hero } from './components/hero';
import { Results } from './components/results';
import { Diagnosis } from './components/diagnosis';

@Component({
  selector: 'app-root',
  imports: [Hero, Results, Diagnosis],
  template: ` <div class="h-screen flex flex-col overflow-hidden">
    <header
      class="bg-white px-8 py-5 flex items-center justify-between border-b border-neutral-100 shrink-0"
    >
      <div class="flex items-center gap-3">
        <span class="material-symbols-rounded text-2xl text-primary-500">healing</span>
        <span class="text-xl font-bold text-neutral-950">Njutn Kalkulator</span>
      </div>
      <button class="btn-header" (click)="step.set(step() - 1)" [disabled]="step() === 0">
        <span class="material-symbols-rounded">arrow_back</span> Natrag
      </button>
    </header>
    <main
      class="flex-1 flex flex-col justify-center items-center bg-neutral-50 px-[5vw] py-[4vh] overflow-y-auto"
    >
      @if (step() === 0) {
        <app-hero (proceed)="step.set(1)" />
      }
      @if (step() === 1) {
        <app-diagnosis (proceed)="onDiagnosisComplete($event)" />
      }
      @if (step() === 2) {
        <app-results [severity]="severity()" />
      }
    </main>
  </div>`,
})
export class App {
  protected readonly title = signal('Njutn-Kalkulator');

  step = signal(0);
  severity = signal(1);

  onDiagnosisComplete(severity: number) {
    this.severity.set(severity);
    this.step.set(2);
  }
}
