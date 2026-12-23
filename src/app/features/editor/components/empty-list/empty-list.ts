import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IconComponent } from '../../../../shared/components/icon/icon';
import { IconName } from '../../../../shared/components/icon/icons';

/** Estado vazio de uma lista com botão de adicionar. */
@Component({
  selector: 'app-empty-list',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" class="empty" (click)="add.emit()">
      <span class="icon"><app-icon [name]="icon()" [size]="22" /></span>
      <strong>{{ title() }}</strong>
      <small>{{ description() }}</small>
    </button>
  `,
  styles: `
    .empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      width: 100%;
      padding: 28px 20px;
      border: 1.5px dashed var(--border-strong);
      border-radius: var(--radius);
      color: var(--text-muted);
      text-align: center;
      transition: all 0.15s;

      &:hover {
        border-color: var(--primary);
        background: var(--primary-soft);
        color: var(--primary-strong);
      }
    }

    .icon {
      display: grid;
      place-items: center;
      width: 46px;
      height: 46px;
      margin-bottom: 4px;
      border-radius: 14px;
      background: var(--surface-2);
      color: var(--primary);
    }

    strong {
      font-size: 0.95rem;
    }

    small {
      font-size: 0.8rem;
      color: var(--text-subtle);
    }
  `,
})
export class EmptyListComponent {
  readonly icon = input<IconName>('plus');
  readonly title = input.required<string>();
  readonly description = input('');
  readonly add = output<void>();
}
