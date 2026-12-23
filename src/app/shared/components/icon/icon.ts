import { ChangeDetectionStrategy, Component, ElementRef, effect, inject, input } from '@angular/core';
import { IconName, ICONS } from './icons';

const SVG_NS = 'http://www.w3.org/2000/svg';

@Component({
  selector: 'app-icon',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  styles: `
    :host {
      display: inline-flex;
      flex-shrink: 0;
      line-height: 0;
    }
  `,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input(18);
  readonly strokeWidth = input(2);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    effect(() => this.render());
  }

  private render(): void {
    const svg = document.createElementNS(SVG_NS, 'svg');
    const size = String(this.size());
    const attrs: Record<string, string> = {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': String(this.strokeWidth()),
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    };
    Object.entries(attrs).forEach(([key, value]) => svg.setAttribute(key, value));

    for (const [tag, nodeAttrs] of ICONS[this.name()]) {
      const child = document.createElementNS(SVG_NS, tag);
      Object.entries(nodeAttrs).forEach(([key, value]) => child.setAttribute(key, String(value)));
      svg.appendChild(child);
    }

    this.host.nativeElement.replaceChildren(svg);
  }
}
