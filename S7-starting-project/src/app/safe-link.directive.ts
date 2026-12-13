import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: 'a[appSafeLink]',
  standalone: true
})
export class SafeLinkDirective {

  constructor() { 
    console.log('SafeLink');
  }

  @HostListener('click', ['$event']) onClick(event: MouseEvent) {
    const leaveConfirmation = window.confirm('Do you want to leave the app?');
    if (leaveConfirmation) return;
    event.preventDefault();
  }

}
