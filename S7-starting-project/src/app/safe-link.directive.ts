import { Directive, HostListener, Input } from '@angular/core';

@Directive({
  selector: 'a[appSafeLink]',
  standalone: true
})
export class SafeLinkDirective {

  @Input({
    alias: 'appSafeLink', transform: (value: string) => {
      return value || 'myApp';
    }
  }) source: string = "myApp";

  constructor() {
    console.log('SafeLink');
  }

  @HostListener('click', ['$event']) onClick(event: MouseEvent) {
    const leaveConfirmation = window.confirm('Do you want to leave the app?');
    if (leaveConfirmation) {
      const address = (event.target as HTMLAnchorElement).href;
      (event.target as HTMLAnchorElement).href = address + '?source=' + this.source;
      return;
    }
    event.preventDefault();
  }

}
