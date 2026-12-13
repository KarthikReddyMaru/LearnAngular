import { Component, model } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-rect',
  styleUrl: './rect.css',
  templateUrl: './rect.html',
})
export class Rect {

  size = model.required<{ width: string, height: string}>();

  onClick() {
    this.size.set({
      width: '100',
      height: '100'
    })
  }
}
