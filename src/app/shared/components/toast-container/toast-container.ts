import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-toast-container',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (toast of toastService.toasts(); track toast.id) {
      <div class="toast" [class]="toast.type" role="status">
        <app-icon [name]="toast.type === 'success' ? 'circle-check' : 'info'" [size]="18" />
        <span>{{ toast.message }}</span>
        <button type="button" (click)="toastService.dismiss(toast.id)" aria-label="Fechar">
          <app-icon name="x" [size]="14" />
        </button>
      </div>
    }
  `,
  styles: `
    :host {
      position: fixed;
      right: 20px;
      bottom: 20px;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      gap: 10px;
      pointer-events: none;
    }

    .toast {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 260px;
      max-width: 380px;
      padding: 12px 12px 12px 16px;
      border-radius: 12px;
      background: var(--text);
      color: var(--bg);
      box-shadow: var(--shadow-lg);
      font-size: 0.875rem;
      font-weight: 500;
      pointer-events: auto;
      animation: toast-in 0.25s cubic-bezier(0.2, 0.9, 0.3, 1.2);

      span {
        flex: 1;
      }

      &.success app-icon:first-child {
        color: #4ade80;
      }

      &.error app-icon:first-child {
        color: #f87171;
      }

      &.info app-icon:first-child {
        color: #60a5fa;
      }

      button {
        display: grid;
        place-items: center;
        width: 26px;
        height: 26px;
        border-radius: 8px;
        color: inherit;
        opacity: 0.6;

        &:hover {
          opacity: 1;
          background: color-mix(in srgb, currentColor 12%, transparent);
        }
      }
    }

    @keyframes toast-in {
      from {
        opacity: 0;
        transform: translateY(12px) scale(0.96);
      }
    }

    @media print {
      :host {
        display: none;
      }
    }
  `,
})
export class ToastContainerComponent {
  protected readonly toastService = inject(ToastService);
}
