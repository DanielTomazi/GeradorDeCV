import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { TEMPLATES } from '../../../../core/data/options';
import { TemplateId } from '../../../../core/models/resume.model';
import { ResumeStore } from '../../../../core/services/resume-store.service';
import { IconComponent } from '../../../../shared/components/icon/icon';
import { ResumeDocumentComponent } from '../../../resume/resume-document/resume-document';

const PAGE_WIDTH = 794;
const PAGE_HEIGHT = 1123;
const ZOOM_STEPS = [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.15, 1.3, 1.5];

@Component({
  selector: 'app-preview-panel',
  imports: [ResumeDocumentComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './preview-panel.html',
  styleUrl: './preview-panel.scss',
})
export class PreviewPanelComponent {
  protected readonly store = inject(ResumeStore);
  protected readonly templates = TEMPLATES;

  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('viewport');
  private readonly page = viewChild.required<ElementRef<HTMLElement>>('page');

  private readonly fitScale = signal(0.7);
  /** `null` significa "ajustar à largura". */
  protected readonly zoom = signal<number | null>(null);
  protected readonly scale = computed(() => this.zoom() ?? this.fitScale());
  protected readonly zoomLabel = computed(() => `${Math.round(this.scale() * 100)}%`);

  private readonly docHeight = signal(PAGE_HEIGHT);
  protected readonly pageCount = computed(() => Math.max(1, Math.ceil((this.docHeight() - 4) / PAGE_HEIGHT)));
  protected readonly pageBreaks = computed(() =>
    Array.from({ length: this.pageCount() - 1 }, (_, i) => (i + 1) * PAGE_HEIGHT),
  );

  protected readonly stageWidth = computed(() => PAGE_WIDTH * this.scale());
  protected readonly stageHeight = computed(() => this.pageCount() * PAGE_HEIGHT * this.scale());

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const viewportObserver = new ResizeObserver(([entry]) => {
        const available = entry.contentRect.width - 48;
        this.fitScale.set(Math.max(0.3, Math.min(1.1, available / PAGE_WIDTH)));
      });
      const pageObserver = new ResizeObserver(([entry]) => {
        this.docHeight.set((entry.target as HTMLElement).offsetHeight);
      });

      viewportObserver.observe(this.viewport().nativeElement);
      pageObserver.observe(this.page().nativeElement);

      destroyRef.onDestroy(() => {
        viewportObserver.disconnect();
        pageObserver.disconnect();
      });
    });
  }

  protected zoomIn(): void {
    const current = this.scale();
    this.zoom.set(ZOOM_STEPS.find((step) => step > current + 0.01) ?? ZOOM_STEPS.at(-1)!);
  }

  protected zoomOut(): void {
    const current = this.scale();
    this.zoom.set([...ZOOM_STEPS].reverse().find((step) => step < current - 0.01) ?? ZOOM_STEPS[0]);
  }

  protected fit(): void {
    this.zoom.set(null);
  }

  protected setTemplate(template: string): void {
    this.store.patchConfig({ template: template as TemplateId });
  }
}
