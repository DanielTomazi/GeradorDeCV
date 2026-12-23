import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Experience } from '../../../../core/models/resume.model';
import { ResumeStore } from '../../../../core/services/resume-store.service';
import { formatPeriod } from '../../../../core/utils/resume.utils';
import { FieldComponent } from '../../../../shared/components/field/field';
import { IconComponent } from '../../../../shared/components/icon/icon';
import { EmptyListComponent } from '../../components/empty-list/empty-list';
import { ItemCardComponent } from '../../components/item-card/item-card';

@Component({
  selector: 'app-experience-section',
  imports: [FieldComponent, IconComponent, ItemCardComponent, EmptyListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience-section.html',
})
export class ExperienceSectionComponent {
  protected readonly store = inject(ResumeStore);
  protected readonly items = computed(() => this.store.resume().experiencias);

  protected add(): void {
    this.store.addItem('experiencias');
  }

  protected update(id: string, patch: Partial<Experience>): void {
    this.store.updateItem('experiencias', id, patch);
  }

  protected subtitle(exp: Experience): string {
    return [exp.empresa, formatPeriod(exp.inicio, exp.fim, exp.atual)].filter(Boolean).join(' · ');
  }
}
