import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { IconComponent } from '../../../../shared/components/icon/icon';

/** Card recolhível para itens de lista, com ações de mover e remover. */
@Component({
  selector: 'app-item-card',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="head" [class.open]="open()">
      <button type="button" class="toggle" (click)="open.set(!open())" [attr.aria-expanded]="open()">
        <span class="index">{{ index() + 1 }}</span>
        <span class="text">
          <strong>{{ title() || placeholder() }}</strong>
          @if (subtitle()) {
            <small>{{ subtitle() }}</small>
          }
        </span>
        <app-icon class="chevron" name="chevron-down" [size]="18" />
      </button>
      <div class="actions">
        <button type="button" class="icon-btn" (click)="moveUp.emit()" [disabled]="first()" title="Mover para cima">
          <app-icon name="chevron-up" [size]="16" />
        </button>
        <button type="button" class="icon-btn" (click)="moveDown.emit()" [disabled]="last()" title="Mover para baixo">
          <app-icon name="chevron-down" [size]="16" />
        </button>
        <button type="button" class="icon-btn danger" (click)="remove.emit()" title="Remover">
          <app-icon name="trash" [size]="16" />
        </button>
      </div>
    </header>
    @if (open()) {
      <div class="body">
        <ng-content />
      </div>
    }
  `,
  styles: `
    :host {
      display: block;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--surface);
      transition: border-color 0.15s, box-shadow 0.15s;
      animation: card-in 0.25s ease;
    }

    :host:hover {
      border-color: var(--border-strong);
    }

    .head {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 10px 10px 12px;
    }

    .toggle {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
      text-align: left;
    }

    .index {
      display: grid;
      place-items: center;
      width: 28px;
      height: 28px;
      flex-shrink: 0;
      border-radius: 8px;
      background: var(--primary-soft);
      color: var(--primary-strong);
      font-size: 0.8rem;
      font-weight: 700;
    }

    .text {
      display: flex;
      flex-direction: column;
      min-width: 0;

      strong,
      small {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      strong {
        font-size: 0.92rem;
        font-weight: 600;
      }

      small {
        font-size: 0.78rem;
        color: var(--text-subtle);
      }
    }

    .chevron {
      margin-left: auto;
      color: var(--text-subtle);
      transition: transform 0.2s;
    }

    .open .chevron {
      transform: rotate(180deg);
    }

    .actions {
      display: flex;
      gap: 2px;
    }

    .body {
      padding: 4px 16px 18px;
      border-top: 1px dashed var(--border);
      padding-top: 16px;
    }

    @keyframes card-in {
      from {
        opacity: 0;
        transform: translateY(6px);
      }
    }
  `,
})
export class ItemCardComponent {
  readonly title = input('');
  readonly subtitle = input('');
  readonly placeholder = input('Novo item');
  readonly index = input(0);
  readonly first = input(false);
  readonly last = input(false);
  readonly open = model(true);

  readonly moveUp = output<void>();
  readonly moveDown = output<void>();
  readonly remove = output<void>();
}
