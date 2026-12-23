import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { SKILL_LEVELS } from '../../../../core/data/options';
import { ResumeStore } from '../../../../core/services/resume-store.service';
import { IconComponent } from '../../../../shared/components/icon/icon';
import { TagInputComponent } from '../../../../shared/components/tag-input/tag-input';

const SOFT_SKILL_SUGGESTIONS = [
  'Comunicação',
  'Liderança',
  'Trabalho em equipe',
  'Resolução de problemas',
  'Organização',
  'Proatividade',
  'Pensamento crítico',
  'Adaptabilidade',
  'Negociação',
  'Criatividade',
];

@Component({
  selector: 'app-skills-section',
  imports: [IconComponent, TagInputComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills-section.html',
  styleUrl: './skills-section.scss',
})
export class SkillsSectionComponent {
  protected readonly store = inject(ResumeStore);
  protected readonly skills = computed(() => this.store.resume().habilidades);
  protected readonly competencias = computed(() => this.store.resume().competencias);
  protected readonly levels = SKILL_LEVELS;
  protected readonly softSuggestions = SOFT_SKILL_SUGGESTIONS;
  protected readonly draft = signal('');

  protected addSkill(): void {
    const names = this.draft()
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean);
    const existing = new Set(this.skills().map((s) => s.nome.toLowerCase()));
    names
      .filter((name) => !existing.has(name.toLowerCase()))
      .forEach((nome) => this.store.addItem('habilidades', { nome }));
    this.draft.set('');
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.addSkill();
    }
  }

  protected setLevel(id: string, nivel: number): void {
    this.store.updateItem('habilidades', id, { nivel });
  }

  protected rename(id: string, nome: string): void {
    this.store.updateItem('habilidades', id, { nome });
  }
}
