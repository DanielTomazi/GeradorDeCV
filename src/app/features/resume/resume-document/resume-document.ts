import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { getJobProfile } from '../../../core/data/job-profiles';
import {
  ASIDE_SECTIONS,
  EDUCATION_STATUS,
  LANGUAGE_LEVELS,
  SECTION_TITLES,
  TEMPLATES,
} from '../../../core/data/options';
import { Resume, SectionKey } from '../../../core/models/resume.model';
import { formatPeriod, initials, prettyUrl, toHref } from '../../../core/utils/resume.utils';
import { IconComponent } from '../../../shared/components/icon/icon';
import { IconName } from '../../../shared/components/icon/icons';

interface ContactItem {
  icon: IconName;
  label: string;
  href?: string;
}

/**
 * Renderiza o currículo em uma página A4 em qualquer um dos templates.
 * É um componente "puro": recebe o currículo por input, o que permite usá-lo
 * no editor, nas miniaturas de templates e na landing page.
 */
@Component({
  selector: 'app-resume-document',
  imports: [NgTemplateOutlet, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './resume-document.html',
  styleUrl: './resume-document.scss',
})
export class ResumeDocumentComponent {
  readonly resume = input.required<Resume>();

  protected readonly educationStatus = EDUCATION_STATUS;
  protected readonly languageLevels = LANGUAGE_LEVELS;

  protected readonly p = computed(() => this.resume().pessoal);
  protected readonly config = computed(() => this.resume().config);
  protected readonly template = computed(
    () => TEMPLATES.find((t) => t.id === this.config().template) ?? TEMPLATES[0],
  );
  protected readonly initials = computed(() => initials(this.p().nome));
  protected readonly showPhoto = computed(() => this.template().suportaFoto && this.config().mostrarFoto);

  /** Seções com conteúdo, na ordem definida pelo tipo de vaga. */
  private readonly orderedSections = computed<SectionKey[]>(() => {
    const r = this.resume();
    const hasContent: Record<SectionKey, boolean> = {
      resumo: r.pessoal.resumo.trim().length > 0,
      experiencias: r.experiencias.length > 0,
      formacoes: r.formacoes.length > 0,
      habilidades: r.habilidades.some((s) => s.nome.trim()),
      competencias: r.competencias.length > 0,
      idiomas: r.idiomas.some((l) => l.nome.trim()),
      cursos: r.cursos.some((c) => c.nome.trim()),
      projetos: r.projetos.some((p) => p.nome.trim()),
    };
    return getJobProfile(r.config.tipoVaga).prioridades.filter((key) => hasContent[key]);
  });

  protected readonly allSections = this.orderedSections;
  protected readonly mainSections = computed(() =>
    this.orderedSections().filter((key) => !ASIDE_SECTIONS.includes(key)),
  );
  protected readonly asideSections = computed(() =>
    this.orderedSections().filter((key) => ASIDE_SECTIONS.includes(key)),
  );

  protected readonly contacts = computed<ContactItem[]>(() => {
    const p = this.p();
    const items: ContactItem[] = [];
    if (p.email) items.push({ icon: 'mail', label: p.email, href: `mailto:${p.email}` });
    if (p.telefone) items.push({ icon: 'phone', label: p.telefone, href: `tel:${p.telefone.replace(/[^\d+]/g, '')}` });
    if (p.localizacao) items.push({ icon: 'map-pin', label: p.localizacao });
    if (p.linkedin) items.push({ icon: 'link', label: prettyUrl(p.linkedin), href: toHref(p.linkedin) });
    if (p.site) items.push({ icon: 'globe', label: prettyUrl(p.site), href: toHref(p.site) });
    return items;
  });

  protected sectionTitle(key: SectionKey): string {
    return SECTION_TITLES[key];
  }

  protected period(start: string, end: string, current = false): string {
    return formatPeriod(start, end, current);
  }

  protected prettyUrl(value: string): string {
    return prettyUrl(value);
  }

  protected href(value: string): string {
    return toHref(value);
  }

  /** Divide a descrição em tópicos quando o usuário escreve uma conquista por linha. */
  protected bullets(text: string): string[] {
    return text
      .split('\n')
      .map((line) => line.replace(/^\s*[-•*]\s*/, '').trim())
      .filter(Boolean);
  }
}
