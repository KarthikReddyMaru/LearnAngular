import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Rect } from './rect/rect';

@Component({
  imports: [FormsModule, Rect],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('custom-two-way-binding');

  size = signal<{ "width": string, "height": string }>({ width: '100', height: '100' });

  onWidthChange(width: string) {
    this.size.update((s) => ({ ...s, width: width }));
  }

}
