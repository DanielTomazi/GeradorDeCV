import { Resume } from '../models/resume.model';

export function createId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 11);
}

export function createEmptyResume(): Resume {
  return {
    pessoal: {
      nome: '',
      cargo: '',
      email: '',
      telefone: '',
      localizacao: '',
      linkedin: '',
      site: '',
      resumo: '',
      foto: '',
    },
    experiencias: [],
    formacoes: [],
    habilidades: [],
    competencias: [],
    idiomas: [],
    cursos: [],
    projetos: [],
    config: {
      template: 'moderno',
      tipoVaga: 'geral',
      corDestaque: '#4f46e5',
      mostrarFoto: true,
      mostrarNiveis: true,
    },
  };
}

/**
 * Garante que um objeto vindo do localStorage ou de um arquivo importado
 * tenha a estrutura completa esperada, preenchendo o que faltar.
 */
export function normalizeResume(value: unknown): Resume {
  const base = createEmptyResume();
  if (!value || typeof value !== 'object') {
    return base;
  }

  const input = value as Partial<Resume>;
  const list = <T>(items: unknown, fallback: T[]): T[] =>
    Array.isArray(items) ? (items as T[]).map((item) => withId(item)) : fallback;

  return {
    pessoal: { ...base.pessoal, ...(input.pessoal ?? {}) },
    experiencias: list(input.experiencias, base.experiencias),
    formacoes: list(input.formacoes, base.formacoes),
    habilidades: list(input.habilidades, base.habilidades),
    competencias: Array.isArray(input.competencias)
      ? input.competencias.filter((item): item is string => typeof item === 'string')
      : base.competencias,
    idiomas: list(input.idiomas, base.idiomas),
    cursos: list(input.cursos, base.cursos),
    projetos: list(input.projetos, base.projetos),
    config: { ...base.config, ...(input.config ?? {}) },
  };
}

function withId<T>(item: T): T {
  if (item && typeof item === 'object' && !('id' in item && (item as { id: unknown }).id)) {
    return { ...item, id: createId() };
  }
  return item;
}

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** Converte "2023-05" em "mai 2023". */
export function formatMonth(value: string): string {
  if (!value) {
    return '';
  }
  const [year, month] = value.split('-');
  const index = Number(month) - 1;
  return MONTHS[index] ? `${MONTHS[index]} ${year}` : year;
}

export function formatPeriod(start: string, end: string, current = false): string {
  const from = formatMonth(start);
  const to = current ? 'Atual' : formatMonth(end);
  if (from && to) {
    return `${from} — ${to}`;
  }
  return from || to;
}

/** Remove protocolo e barra final para exibir URLs de forma limpa. */
export function prettyUrl(value: string): string {
  return value.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
}

export function toHref(value: string): string {
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return 'CV';
  }
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

/** Redimensiona uma imagem enviada pelo usuário para não pesar no localStorage. */
export function resizeImage(file: File, size = 320): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error('Imagem inválida'));
      image.onload = () => {
        const canvas = document.createElement('canvas');
        const side = Math.min(image.width, image.height);
        canvas.width = size;
        canvas.height = size;
        const context = canvas.getContext('2d');
        if (!context) {
          reject(new Error('Canvas indisponível'));
          return;
        }
        context.drawImage(
          image,
          (image.width - side) / 2,
          (image.height - side) / 2,
          side,
          side,
          0,
          0,
          size,
          size,
        );
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      image.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
