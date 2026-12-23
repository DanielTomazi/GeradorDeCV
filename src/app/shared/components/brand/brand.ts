import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-brand',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" width="32" height="32">
        <rect width="32" height="32" rx="9" fill="url(#brand-gradient)" />
        <rect x="9" y="8" width="14" height="16" rx="2.5" fill="#fff" opacity="0.95" />
        <rect x="12" y="12" width="8" height="1.8" rx="0.9" fill="#6366f1" />
        <rect x="12" y="15.5" width="6" height="1.8" rx="0.9" fill="#a5b4fc" />
        <rect x="12" y="19" width="7" height="1.8" rx="0.9" fill="#a5b4fc" />
        <defs>
          <linearGradient id="brand-gradient" x1="0" y1="0" x2="32" y2="32">
            <stop stop-color="#6366f1" />
            <stop offset="1" stop-color="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
    </span>
    <span class="name">Gerador<strong>CV</strong></span>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }

    .mark {
      display: flex;
      filter: drop-shadow(0 4px 10px rgb(99 102 241 / 0.35));
    }

    @media (max-width: 560px) {
      :host(.collapsible) .name {
        display: none;
      }
    }

    .name {
      font-family: 'Outfit Variable', sans-serif;
      font-size: 1.2rem;
      font-weight: 600;
      letter-spacing: -0.02em;
      color: var(--text);

      strong {
        font-weight: 800;
        background: linear-gradient(135deg, #6366f1, #a855f7);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
    }
  `,
})
export class BrandComponent {}
