import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { createSampleResume } from '../../../core/data/sample-resume';
import { TEMPLATES, TemplateOption } from '../../../core/data/options';
import { Resume, TemplateId } from '../../../core/models/resume.model';
import { ResumeStore } from '../../../core/services/resume-store.service';
import { ThemeService } from '../../../core/services/theme.service';
import { BrandComponent } from '../../../shared/components/brand/brand';
import { IconComponent } from '../../../shared/components/icon/icon';
import { IconName } from '../../../shared/components/icon/icons';
import { ResumeThumbnailComponent } from '../../resume/resume-thumbnail/resume-thumbnail';

interface Feature {
  icon: IconName;
  title: string;
  text: string;
}

const SHOWCASE_COLORS: Record<TemplateId, string> = {
  moderno: '#4f46e5',
  classico: '#334155',
  criativo: '#e11d48',
  minimalista: '#0891b2',
  executivo: '#059669',
};

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, IconComponent, BrandComponent, ResumeThumbnailComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePageComponent {
  protected readonly theme = inject(ThemeService);
  private readonly store = inject(ResumeStore);
  private readonly router = inject(Router);

  protected readonly year = new Date().getFullYear();
  protected readonly templates = TEMPLATES;

  private readonly sample = createSampleResume();

  protected readonly showcase: Record<TemplateId, Resume> = Object.fromEntries(
    TEMPLATES.map((t) => [
      t.id,
      { ...this.sample, config: { ...this.sample.config, template: t.id, corDestaque: SHOWCASE_COLORS[t.id] } },
    ]),
  ) as Record<TemplateId, Resume>;

  protected readonly features: Feature[] = [
    {
      icon: 'eye',
      title: 'Visualização em tempo real',
      text: 'Cada letra digitada aparece instantaneamente no currículo, do jeito que vai ser impresso.',
    },
    {
      icon: 'target',
      title: 'Otimizado por tipo de vaga',
      text: 'Escolha a área e as seções são reorganizadas automaticamente, com dicas específicas.',
    },
    {
      icon: 'layout',
      title: '5 templates profissionais',
      text: 'Moderno, Clássico, Criativo, Minimalista e Executivo, com cores personalizáveis.',
    },
    {
      icon: 'file-down',
      title: 'PDF de alta qualidade',
      text: 'Exportação vetorial em A4 com texto selecionável, compatível com sistemas ATS.',
    },
    {
      icon: 'gauge',
      title: 'Pontuação do currículo',
      text: 'Um checklist inteligente mostra o que falta para o seu currículo ficar completo.',
    },
    {
      icon: 'shield',
      title: 'Privado de verdade',
      text: 'Sem cadastro e sem servidor: seus dados ficam salvos apenas no seu navegador.',
    },
  ];

  protected readonly steps = [
    { title: 'Preencha seus dados', text: 'Um passo a passo guiado, com exemplos e dicas em cada campo.' },
    { title: 'Escolha o visual', text: 'Selecione o template, a cor e o tipo de vaga que você procura.' },
    { title: 'Baixe e candidate-se', text: 'Exporte em PDF e envie para recrutadores com confiança.' },
  ];

  protected useTemplate(template: TemplateOption): void {
    this.store.patchConfig({ template: template.id });
    this.router.navigate(['/editor']);
  }

  protected startWithSample(): void {
    this.store.loadSample();
    this.router.navigate(['/editor']);
  }
}
