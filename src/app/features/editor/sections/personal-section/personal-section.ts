import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { PersonalInfo } from '../../../../core/models/resume.model';
import { ResumeStore } from '../../../../core/services/resume-store.service';
import { ToastService } from '../../../../core/services/toast.service';
import { initials, resizeImage } from '../../../../core/utils/resume.utils';
import { FieldComponent } from '../../../../shared/components/field/field';
import { IconComponent } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-personal-section',
  imports: [FieldComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './personal-section.html',
  styleUrl: './personal-section.scss',
})
export class PersonalSectionComponent {
  private readonly store = inject(ResumeStore);
  private readonly toast = inject(ToastService);

  protected readonly p = this.store.pessoal;
  protected readonly initials = computed(() => initials(this.p().nome));

  protected readonly emailError = computed(() => {
    const email = this.p().email;
    return email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Informe um e-mail válido.' : '';
  });

  protected readonly phoneError = computed(() => {
    const phone = this.p().telefone;
    return phone && !/^[\d\s()+-]{8,}$/.test(phone) ? 'Use apenas números, espaços, parênteses e traços.' : '';
  });

  protected set<K extends keyof PersonalInfo>(key: K, value: PersonalInfo[K]): void {
    this.store.patchPessoal({ [key]: value });
  }

  protected async onPhotoSelected(event: Event): Promise<void> {
    const inputElement = event.target as HTMLInputElement;
    const file = inputElement.files?.[0];
    inputElement.value = '';
    if (!file) {
      return;
    }
    if (!file.type.startsWith('image/')) {
      this.toast.error('Selecione um arquivo de imagem.');
      return;
    }
    try {
      this.set('foto', await resizeImage(file));
      this.toast.success('Foto adicionada!');
    } catch {
      this.toast.error('Não foi possível carregar a imagem.');
    }
  }
}
