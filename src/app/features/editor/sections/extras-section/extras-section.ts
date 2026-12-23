import { KeyValuePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LANGUAGE_LEVELS } from '../../../../core/data/options';
import { Course, Language, Project } from '../../../../core/models/resume.model';
import { ResumeStore } from '../../../../core/services/resume-store.service';
import { FieldComponent } from '../../../../shared/components/field/field';
import { IconComponent } from '../../../../shared/components/icon/icon';
import { ItemCardComponent } from '../../components/item-card/item-card';

@Component({
  selector: 'app-extras-section',
  imports: [FieldComponent, IconComponent, ItemCardComponent, KeyValuePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './extras-section.html',
  styleUrl: './extras-section.scss',
})
export class ExtrasSectionComponent {
  protected readonly store = inject(ResumeStore);
  protected readonly idiomas = computed(() => this.store.resume().idiomas);
  protected readonly cursos = computed(() => this.store.resume().cursos);
  protected readonly projetos = computed(() => this.store.resume().projetos);
  protected readonly languageLevels = LANGUAGE_LEVELS;
  protected readonly byValue = (
    a: { value: { value: number } },
    b: { value: { value: number } },
  ) => a.value.value - b.value.value;

  protected updateLanguage(id: string, patch: Partial<Language>): void {
    this.store.updateItem('idiomas', id, patch);
  }

  protected updateCourse(id: string, patch: Partial<Course>): void {
    this.store.updateItem('cursos', id, patch);
  }

  protected updateProject(id: string, patch: Partial<Project>): void {
    this.store.updateItem('projetos', id, patch);
  }
}
