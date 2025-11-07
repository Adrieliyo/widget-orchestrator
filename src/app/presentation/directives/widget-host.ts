import { Directive, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appWidgetHost]',
})
export class WidgetHost {
  constructor(public viewContainerRef: ViewContainerRef) {}
}
