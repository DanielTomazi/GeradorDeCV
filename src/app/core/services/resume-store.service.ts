import { Injectable, computed, effect, signal } from '@angular/core';
import { getJobProfile } from '../data/job-profiles';
import { createSampleResume } from '../data/sample-resume';
import {
  PersonalInfo,
  Resume,
  ResumeListItem,
  ResumeListKey,
  ResumeSettings,
} from '../models/resume.model';
import { createEmptyResume, createId, normalizeResume, slugify } from '../utils/resume.utils';

const STORAGE_KEY = 'gerador-cv:resume:v2';
const SAVE_DELAY_MS = 600;

export interface CompletenessItem {
  label: string;
  done: boolean;
  weight: number;
}

/** Fonte única de verdade do currículo, com persistência automática no localStorage. */
@Injectable({ providedIn: 'root' })
export class ResumeStore {
  private readonly state = signal<Resume>(this.load());

  readonly resume = this.state.asReadonly();
  readonly pessoal = computed(() => this.state().pessoal);
  readonly config = computed(() => this.state().config);
  readonly jobProfile = computed(() => getJobProfile(this.state().config.tipoVaga));
  readonly lastSavedAt = signal<Date | null>(null);

  readonly checklist = computed<CompletenessItem[]>(() => {
    const r = this.state();
    const p = r.pessoal;
    return [
      { label: 'Nome completo', done: p.nome.trim().length >= 3, weight: 10 },
      { label: 'E-mail de contato', done: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email), weight: 10 },
      { label: 'Telefone', done: p.telefone.trim().length >= 8, weight: 5 },
      { label: 'Cargo ou título profissional', done: p.cargo.trim().length > 0, weight: 5 },
      { label: 'Resumo com pelo menos 120 caracteres', done: p.resumo.trim().length >= 120, weight: 15 },
      { label: 'Pelo menos uma experiência', done: r.experiencias.length > 0, weight: 15 },
      {
        label: 'Experiências com descrição das conquistas',
        done: r.experiencias.length > 0 && r.experiencias.every((e) => e.descricao.trim().length > 20),
        weight: 10,
      },
      { label: 'Formação acadêmica', done: r.formacoes.length > 0, weight: 10 },
      { label: 'Pelo menos 4 habilidades técnicas', done: r.habilidades.length >= 4, weight: 10 },
      { label: 'Idiomas', done: r.idiomas.length > 0, weight: 5 },
      { label: 'LinkedIn ou site pessoal', done: !!(p.linkedin.trim() || p.site.trim()), weight: 5 },
    ];
  });

  readonly completeness = computed(() =>
    this.checklist().reduce((total, item) => total + (item.done ? item.weight : 0), 0),
  );

  readonly hasContent = computed(() => {
    const r = this.state();
    return !!(r.pessoal.nome || r.pessoal.email || r.experiencias.length || r.formacoes.length);
  });

  constructor() {
    effect((onCleanup) => {
      const snapshot = this.state();
      const timer = setTimeout(() => this.persist(snapshot), SAVE_DELAY_MS);
      onCleanup(() => clearTimeout(timer));
    });
  }

  // ---------- Dados pessoais e configurações ----------

  patchPessoal(patch: Partial<PersonalInfo>): void {
    this.state.update((r) => ({ ...r, pessoal: { ...r.pessoal, ...patch } }));
  }

  patchConfig(patch: Partial<ResumeSettings>): void {
    this.state.update((r) => ({ ...r, config: { ...r.config, ...patch } }));
  }

  setCompetencias(competencias: string[]): void {
    this.state.update((r) => ({ ...r, competencias }));
  }

  // ---------- Listas (experiências, formações, etc.) ----------

  addItem<K extends ResumeListKey>(key: K, item?: Partial<ResumeListItem<K>>): string {
    const created = { ...this.createItem(key), ...(item ?? {}) } as ResumeListItem<K>;
    this.state.update((r) => ({ ...r, [key]: [...r[key], created] }));
    return created.id;
  }

  updateItem<K extends ResumeListKey>(key: K, id: string, patch: Partial<ResumeListItem<K>>): void {
    this.state.update((r) => ({
      ...r,
      [key]: (r[key] as ResumeListItem<K>[]).map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }

  removeItem(key: ResumeListKey, id: string): void {
    this.state.update((r) => ({
      ...r,
      [key]: (r[key] as { id: string }[]).filter((item) => item.id !== id),
    }));
  }

  moveItem(key: ResumeListKey, id: string, direction: -1 | 1): void {
    this.state.update((r) => {
      const list = [...(r[key] as { id: string }[])];
      const from = list.findIndex((item) => item.id === id);
      const to = from + direction;
      if (from < 0 || to < 0 || to >= list.length) {
        return r;
      }
      [list[from], list[to]] = [list[to], list[from]];
      return { ...r, [key]: list };
    });
  }

  // ---------- Ações globais ----------

  loadSample(): void {
    const sample = createSampleResume();
    this.state.update((r) => ({ ...sample, config: { ...sample.config, template: r.config.template } }));
  }

  reset(): void {
    this.state.update((r) => ({ ...createEmptyResume(), config: r.config }));
  }

  replace(resume: Resume): void {
    this.state.set(normalizeResume(resume));
  }

  saveNow(): void {
    this.persist(this.state());
  }

  exportJson(): void {
    const json = JSON.stringify(this.state(), null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const name = slugify(this.state().pessoal.nome) || 'meu';
    link.href = url;
    link.download = `curriculo-${name}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async importJson(file: File): Promise<void> {
    const text = await file.text();
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || !('pessoal' in parsed)) {
      throw new Error('Arquivo não reconhecido');
    }
    this.replace(parsed as Resume);
  }

  // ---------- Internos ----------

  private createItem<K extends ResumeListKey>(key: K): ResumeListItem<K> {
    const id = createId();
    const factories: { [P in ResumeListKey]: () => ResumeListItem<P> } = {
      experiencias: () => ({ id, cargo: '', empresa: '', local: '', inicio: '', fim: '', atual: false, descricao: '' }),
      formacoes: () => ({ id, curso: '', instituicao: '', inicio: '', fim: '', status: 'concluido' }),
      habilidades: () => ({ id, nome: '', nivel: 3 }),
      idiomas: () => ({ id, nome: '', nivel: 'intermediario' }),
      cursos: () => ({ id, nome: '', instituicao: '', ano: '' }),
      projetos: () => ({ id, nome: '', link: '', descricao: '' }),
    };
    return factories[key]() as ResumeListItem<K>;
  }

  private load(): Resume {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? normalizeResume(JSON.parse(raw)) : createEmptyResume();
    } catch {
      return createEmptyResume();
    }
  }

  private persist(resume: Resume): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
      this.lastSavedAt.set(new Date());
    } catch {
      // Armazenamento cheio ou bloqueado: o app continua funcionando sem persistência.
    }
  }
}
