import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { JOB_PROFILES } from '../../../../core/data/job-profiles';
import { ACCENT_COLORS, TEMPLATES } from '../../../../core/data/options';
import { JobType, Resume, TemplateId } from '../../../../core/models/resume.model';
import { ResumeStore } from '../../../../core/services/resume-store.service';
import { IconComponent } from '../../../../shared/components/icon/icon';
import { IconName } from '../../../../shared/components/icon/icons';
import { ResumeThumbnailComponent } from '../../../resume/resume-thumbnail/resume-thumbnail';

const JOB_ICONS: Record<JobType, IconName> = {
  geral: 'target',
  tecnologia: 'code',
  marketing: 'sparkles',
  vendas: 'gauge',
  financas: 'list-checks',
  rh: 'user',
  gerencial: 'briefcase',
  criativo: 'palette',
};

@Component({
  selector: 'app-design-section',
  imports: [IconComponent, ResumeThumbnailComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './design-section.html',
  styleUrl: './design-section.scss',
})
export class DesignSectionComponent {
  protected readonly store = inject(ResumeStore);
  protected readonly config = this.store.config;
  protected readonly profiles = JOB_PROFILES;
  protected readonly jobIcons = JOB_ICONS;
  protected readonly templates = TEMPLATES;
  protected readonly colors = ACCENT_COLORS;

  /** Uma versão do currículo para cada template, usada nas miniaturas. */
  protected readonly previews = computed(() => {
    const resume = this.store.resume();
    return Object.fromEntries(
      TEMPLATES.map((t) => [t.id, { ...resume, config: { ...resume.config, template: t.id } }]),
    ) as Record<TemplateId, Resume>;
  });

  protected readonly currentTemplate = computed(
    () => TEMPLATES.find((t) => t.id === this.config().template) ?? TEMPLATES[0],
  );

  protected setTemplate(template: TemplateId): void {
    this.store.patchConfig({ template });
  }

  protected setJobType(tipoVaga: JobType): void {
    this.store.patchConfig({ tipoVaga });
  }

  protected setColor(corDestaque: string): void {
    this.store.patchConfig({ corDestaque });
  }
}
