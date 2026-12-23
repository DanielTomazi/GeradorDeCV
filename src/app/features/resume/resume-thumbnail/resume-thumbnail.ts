import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Resume } from '../../../core/models/resume.model';
import { ResumeDocumentComponent } from '../resume-document/resume-document';

const PAGE_WIDTH = 794;
const PAGE_HEIGHT = 1123;

/** Miniatura estática de um currículo (primeira página), na largura desejada. */
@Component({
  selector: 'app-resume-thumbnail',
  imports: [ResumeDocumentComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="frame" [style.width.px]="width()" [style.height.px]="height()">
      <app-resume-document class="doc" [resume]="resume()" [style.transform]="'scale(' + scale() + ')'" />
    </div>
  `,
  styles: `
    :host {
      display: block;
    }

    .frame {
      position: relative;
      overflow: hidden;
      background: #fff;
      pointer-events: none;
      user-select: none;
    }

    .doc {
      position: absolute;
      top: 0;
      left: 0;
      transform-origin: top left;
    }
  `,
})
export class ResumeThumbnailComponent {
  readonly resume = input.required<Resume>();
  readonly width = input(220);

  protected readonly scale = computed(() => this.width() / PAGE_WIDTH);
  protected readonly height = computed(() => Math.round(PAGE_HEIGHT * this.scale()));
}
