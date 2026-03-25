import { Component, signal } from '@angular/core';
import { Layout } from "./components/layout";

@Component({
  selector: 'app-root',
  imports: [Layout],
  template: `
  <app-layout>


  </app-layout>`,
  styles: ''
})
export class App {
  protected readonly title = signal('newton-calc');
}
