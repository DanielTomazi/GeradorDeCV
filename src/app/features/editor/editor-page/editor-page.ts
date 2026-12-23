import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TEMPLATES } from '../../../core/data/options';
import { PdfExportService } from '../../../core/services/pdf-export.service';
import { ResumeStore } from '../../../core/services/resume-store.service';
import { ThemeService } from '../../../core/services/theme.service';
import { ToastService } from '../../../core/services/toast.service';
import { IconComponent } from '../../../shared/components/icon/icon';
import { IconName } from '../../../shared/components/icon/icons';
import { BrandComponent } from '../../../shared/components/brand/brand';
import { PreviewPanelComponent } from '../components/preview-panel/preview-panel';
import { DesignSectionComponent } from '../sections/design-section/design-section';
import { EducationSectionComponent } from '../sections/education-section/education-section';
import { ExperienceSectionComponent } from '../sections/experience-section/experience-section';
import { ExtrasSectionComponent } from '../sections/extras-section/extras-section';
import { PersonalSectionComponent } from '../sections/personal-section/personal-section';
import { SkillsSectionComponent } from '../sections/skills-section/skills-section';

type StepId = 'pessoal' | 'experiencia' | 'formacao' | 'habilidades' | 'extras' | 'design';

interface Step {
  id: StepId;
  label: string;
  icon: IconName;
}

const STEPS: Step[] = [
  { id: 'pessoal', label: 'Pessoal', icon: 'user' },
  { id: 'experiencia', label: 'Experiência', icon: 'briefcase' },
  { id: 'formacao', label: 'Formação', icon: 'graduation' },
  { id: 'habilidades', label: 'Habilidades', icon: 'wrench' },
  { id: 'extras', label: 'Extras', icon: 'award' },
  { id: 'design', label: 'Design', icon: 'palette' },
];

@Component({
  selector: 'app-editor-page',
  imports: [
    DatePipe,
    RouterLink,
    IconComponent,
    BrandComponent,
    PreviewPanelComponent,
    PersonalSectionComponent,
    ExperienceSectionComponent,
    EducationSectionComponent,
    SkillsSectionComponent,
    ExtrasSectionComponent,
    DesignSectionComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './editor-page.html',
  styleUrl: './editor-page.scss',
  host: { '(document:keydown)': 'onKeydown($event)' },
})
export class EditorPageComponent {
  protected readonly store = inject(ResumeStore);
  protected readonly theme = inject(ThemeService);
  private readonly toast = inject(ToastService);
  private readonly pdf = inject(PdfExportService);

  private readonly confirmDialog = viewChild.required<ElementRef<HTMLDialogElement>>('confirmDialog');
  private readonly scrollArea = viewChild.required<ElementRef<HTMLElement>>('scrollArea');

  protected readonly steps = STEPS;
  protected readonly step = signal<StepId>('pessoal');
  protected readonly stepIndex = computed(() => STEPS.findIndex((s) => s.id === this.step()));
  protected readonly mobileView = signal<'editar' | 'visualizar'>('editar');
  protected readonly checklistOpen = signal(false);

  protected readonly pendingItems = computed(() => this.store.checklist().filter((item) => !item.done));
  protected readonly scoreLabel = computed(() => {
    const score = this.store.completeness();
    if (score >= 90) return 'Excelente';
    if (score >= 70) return 'Muito bom';
    if (score >= 40) return 'Em progresso';
    return 'Começando';
  });

  protected goTo(step: StepId): void {
    this.step.set(step);
    this.scrollArea().nativeElement.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected next(): void {
    const next = STEPS[this.stepIndex() + 1];
    if (next) this.goTo(next.id);
  }

  protected previous(): void {
    const previous = STEPS[this.stepIndex() - 1];
    if (previous) this.goTo(previous.id);
  }

  protected downloadPdf(): void {
    const nome = this.store.pessoal().nome.trim();
    if (!nome) {
      this.toast.info('Preencha pelo menos o seu nome antes de baixar.');
      this.goTo('pessoal');
      this.mobileView.set('editar');
      return;
    }
    this.toast.info('Na janela de impressão, escolha "Salvar como PDF".');
    setTimeout(() => this.pdf.export(`Currículo - ${nome}`), 150);
  }

  protected loadSample(): void {
    this.store.loadSample();
    this.toast.success('Exemplo carregado! Edite à vontade.');
  }

  protected exportJson(): void {
    this.store.exportJson();
    this.toast.success('Backup dos dados exportado.');
  }

  protected async importJson(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    try {
      await this.store.importJson(file);
      this.toast.success('Dados importados com sucesso!');
    } catch {
      this.toast.error('Arquivo inválido. Use um backup exportado por este app.');
    }
  }

  protected askReset(): void {
    this.confirmDialog().nativeElement.showModal();
  }

  protected confirmReset(): void {
    this.store.reset();
    this.confirmDialog().nativeElement.close();
    this.goTo('pessoal');
    this.toast.success('Currículo limpo. Comece do zero!');
  }

  protected closeDialog(): void {
    this.confirmDialog().nativeElement.close();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const mod = event.ctrlKey || event.metaKey;
    const key = event.key.toLowerCase();

    if (mod && key === 's') {
      event.preventDefault();
      this.store.saveNow();
      this.toast.success('Tudo salvo neste navegador.');
    } else if (mod && key === 'p') {
      event.preventDefault();
      this.downloadPdf();
    } else if (event.altKey && /^[1-5]$/.test(event.key)) {
      event.preventDefault();
      const template = TEMPLATES[Number(event.key) - 1];
      this.store.patchConfig({ template: template.id });
      this.toast.info(`Template: ${template.nome}`);
    }
  }
}
