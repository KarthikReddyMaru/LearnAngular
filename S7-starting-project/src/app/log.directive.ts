import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[appLog]',
  standalone: true
})
export class LogDirective {

  private el = inject(ElementRef);

  constructor() { }

  @HostListener('click') onClick() {
    console.log(this.el.nativeElement);
  }

}
