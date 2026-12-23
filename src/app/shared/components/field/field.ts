import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { IconComponent } from '../icon/icon';
import { IconName } from '../icon/icons';

let nextId = 0;

/** Campo de formulário padronizado (input ou textarea) com rótulo, ícone, dica e contador. */
@Component({
  selector: 'app-field',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './field.html',
  styleUrl: './field.scss',
  host: { '[class.wide]': 'wide()' },
})
export class FieldComponent {
  readonly label = input.required<string>();
  readonly value = model('');
  readonly type = input<'text' | 'email' | 'tel' | 'url' | 'month' | 'textarea'>('text');
  readonly placeholder = input('');
  readonly icon = input<IconName | null>(null);
  readonly hint = input('');
  readonly error = input('');
  readonly rows = input(4);
  readonly maxLength = input<number | null>(null);
  readonly disabled = input(false);
  readonly wide = input(false);

  protected readonly id = `field-${++nextId}`;
  protected readonly count = computed(() => this.value().length);

  protected onInput(event: Event): void {
    this.value.set((event.target as HTMLInputElement | HTMLTextAreaElement).value);
  }
}
