import { KeyValuePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { EDUCATION_STATUS } from '../../../../core/data/options';
import { Education, EducationStatus } from '../../../../core/models/resume.model';
import { ResumeStore } from '../../../../core/services/resume-store.service';
import { formatPeriod } from '../../../../core/utils/resume.utils';
import { FieldComponent } from '../../../../shared/components/field/field';
import { IconComponent } from '../../../../shared/components/icon/icon';
import { EmptyListComponent } from '../../components/empty-list/empty-list';
import { ItemCardComponent } from '../../components/item-card/item-card';

@Component({
  selector: 'app-education-section',
  imports: [FieldComponent, IconComponent, ItemCardComponent, EmptyListComponent, KeyValuePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="section-head">
      <h2>Formação acadêmica</h2>
      <p>Graduação, pós, técnico ou ensino médio. Liste da mais recente para a mais antiga.</p>
    </div>

    <div class="list">
      @for (edu of items(); track edu.id; let i = $index, first = $first, last = $last) {
        <app-item-card
          placeholder="Nova formação"
          [title]="edu.curso"
          [subtitle]="subtitle(edu)"
          [index]="i"
          [first]="first"
          [last]="last"
          (moveUp)="store.moveItem('formacoes', edu.id, -1)"
          (moveDown)="store.moveItem('formacoes', edu.id, 1)"
          (remove)="store.removeItem('formacoes', edu.id)"
        >
          <div class="grid-2">
            <app-field label="Curso" placeholder="Ex.: Administração" [value]="edu.curso" (valueChange)="update(edu.id, { curso: $event })" />
            <app-field label="Instituição" placeholder="Ex.: Universidade de São Paulo" [value]="edu.instituicao" (valueChange)="update(edu.id, { instituicao: $event })" />
            <app-field label="Início" type="month" [value]="edu.inicio" (valueChange)="update(edu.id, { inicio: $event })" />
            <app-field label="Conclusão (ou previsão)" type="month" [value]="edu.fim" (valueChange)="update(edu.id, { fim: $event })" />
            <label class="select-field">
              <span>Situação</span>
              <select [value]="edu.status" (change)="update(edu.id, { status: $any($event.target).value })">
                @for (status of statusOptions | keyvalue: keepOrder; track status.key) {
                  <option [value]="status.key" [selected]="status.key === edu.status">{{ status.value }}</option>
                }
              </select>
            </label>
          </div>
        </app-item-card>
      } @empty {
        <app-empty-list
          icon="graduation"
          title="Adicione sua formação"
          description="Cursos de graduação, pós-graduação, técnicos ou ensino médio."
          (add)="add()"
        />
      }
    </div>

    @if (items().length) {
      <button type="button" class="add-btn" (click)="add()">
        <app-icon name="plus" [size]="16" /> Adicionar formação
      </button>
    }
  `,
})
export class EducationSectionComponent {
  protected readonly store = inject(ResumeStore);
  protected readonly items = computed(() => this.store.resume().formacoes);
  protected readonly statusOptions: Record<EducationStatus, string> = EDUCATION_STATUS;
  protected readonly keepOrder = () => 0;

  protected add(): void {
    this.store.addItem('formacoes');
  }

  protected update(id: string, patch: Partial<Education>): void {
    this.store.updateItem('formacoes', id, patch);
  }

  protected subtitle(edu: Education): string {
    return [edu.instituicao, formatPeriod(edu.inicio, edu.fim)].filter(Boolean).join(' · ');
  }
}
