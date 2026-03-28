import { Directive, ElementRef, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appDisableAfterClick]',
})
export class DisableAfterClick {
  constructor(
    private element: ElementRef,
    private renderer: Renderer2,
  ) {}

  @HostListener('click')
  onMouseClick() {
    this.renderer.setProperty(this.element.nativeElement, 'disabled', true);

    setTimeout(() => {
      this.renderer.setProperty(this.element.nativeElement, 'disabled', false);
    }, 3000);
  }
}
