import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {EmblemSpec} from '../data/emblems';

@Component({
  selector: 'app-emblem-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'inline-flex items-center justify-center shrink-0',
    '[attr.title]': 'titleText() || emblem().title + " (" + emblem().origin + ")"',
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
  },
  template: `
    <div
      class="relative flex items-center justify-center overflow-hidden rounded-full shrink-0 select-none"
      [style.width.px]="size()"
      [style.height.px]="size()"
      [class.shadow-2xs]="size() >= 24"
    >
      <img
        [src]="emblem().src"
        [alt]="ariaLabel() || emblem().title"
        referrerpolicy="no-referrer"
        class="block pointer-events-none w-full h-full object-cover"
      />
    </div>
  `,
})
export class EmblemIcon {
  readonly emblem = input.required<EmblemSpec>();
  readonly size = input<number>(18);
  readonly titleText = input<string>('');
  readonly ariaLabel = input<string>('');
}
