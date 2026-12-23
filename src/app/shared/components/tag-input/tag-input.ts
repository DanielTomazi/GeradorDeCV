import { ChangeDetectionStrategy, Component, input, model, signal } from '@angular/core';
import { IconComponent } from '../icon/icon';

/** Entrada de tags: digite e pressione Enter ou vírgula para adicionar. */
@Component({
  selector: 'app-tag-input',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="box" (click)="input.focus()">
      @for (tag of tags(); track tag) {
        <span class="tag">
          {{ tag }}
          <button type="button" (click)="remove(tag)" [attr.aria-label]="'Remover ' + tag">
            <app-icon name="x" [size]="12" [strokeWidth]="2.5" />
          </button>
        </span>
      }
      <input
        #input
        [value]="draft()"
        [placeholder]="tags().length ? '' : placeholder()"
        (input)="draft.set(input.value)"
        (keydown)="onKeydown($event)"
        (blur)="commit()"
      />
    </div>
    @if (suggestions().length) {
      <div class="suggestions">
        <span class="suggestions-label">Sugestões:</span>
        @for (suggestion of suggestions(); track suggestion) {
          @if (!tags().includes(suggestion)) {
            <button type="button" class="suggestion" (click)="add(suggestion)">
              <app-icon name="plus" [size]="12" /> {{ suggestion }}
            </button>
          }
        }
      </div>
    }
  `,
  styleUrl: './tag-input.scss',
})
export class TagInputComponent {
  readonly tags = model<string[]>([]);
  readonly placeholder = input('Digite e pressione Enter');
  readonly suggestions = input<string[]>([]);

  protected readonly draft = signal('');

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      this.commit();
    } else if (event.key === 'Backspace' && !this.draft() && this.tags().length) {
      this.tags.update((tags) => tags.slice(0, -1));
    }
  }

  protected commit(): void {
    this.add(this.draft());
    this.draft.set('');
  }

  protected add(value: string): void {
    const tag = value.trim().replace(/,$/, '');
    if (tag && !this.tags().some((t) => t.toLowerCase() === tag.toLowerCase())) {
      this.tags.update((tags) => [...tags, tag]);
    }
  }

  protected remove(tag: string): void {
    this.tags.update((tags) => tags.filter((t) => t !== tag));
  }
}
