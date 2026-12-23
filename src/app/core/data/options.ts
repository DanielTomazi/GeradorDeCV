import { EducationStatus, LanguageLevel, SectionKey, TemplateId } from '../models/resume.model';

export const LANGUAGE_LEVELS: Record<LanguageLevel, { label: string; value: number }> = {
  basico: { label: 'Básico', value: 1 },
  intermediario: { label: 'Intermediário', value: 2 },
  avancado: { label: 'Avançado', value: 3 },
  fluente: { label: 'Fluente', value: 4 },
  nativo: { label: 'Nativo', value: 5 },
};

export const EDUCATION_STATUS: Record<EducationStatus, string> = {
  concluido: 'Concluído',
  cursando: 'Cursando',
  trancado: 'Trancado',
};

export const SKILL_LEVELS = ['Iniciante', 'Básico', 'Intermediário', 'Avançado', 'Especialista'];

export const SECTION_TITLES: Record<SectionKey, string> = {
  resumo: 'Perfil Profissional',
  experiencias: 'Experiência Profissional',
  formacoes: 'Formação Acadêmica',
  habilidades: 'Habilidades Técnicas',
  competencias: 'Competências',
  idiomas: 'Idiomas',
  cursos: 'Cursos e Certificações',
  projetos: 'Projetos',
};

export interface TemplateOption {
  id: TemplateId;
  nome: string;
  descricao: string;
  /** Templates com coluna lateral distribuem as seções entre duas colunas. */
  duasColunas: boolean;
  suportaFoto: boolean;
}

export const TEMPLATES: TemplateOption[] = [
  {
    id: 'moderno',
    nome: 'Moderno',
    descricao: 'Barra lateral colorida com foto e destaque para competências.',
    duasColunas: true,
    suportaFoto: true,
  },
  {
    id: 'classico',
    nome: 'Clássico',
    descricao: 'Tipografia serifada e layout tradicional, ideal para áreas formais.',
    duasColunas: false,
    suportaFoto: false,
  },
  {
    id: 'criativo',
    nome: 'Criativo',
    descricao: 'Cabeçalho marcante e visual ousado para perfis criativos.',
    duasColunas: true,
    suportaFoto: true,
  },
  {
    id: 'minimalista',
    nome: 'Minimalista',
    descricao: 'Muito espaço em branco e leitura limpa. Ótimo para sistemas ATS.',
    duasColunas: false,
    suportaFoto: false,
  },
  {
    id: 'executivo',
    nome: 'Executivo',
    descricao: 'Sóbrio e elegante, pensado para cargos de liderança.',
    duasColunas: true,
    suportaFoto: true,
  },
];

export const ACCENT_COLORS = [
  '#4f46e5',
  '#2563eb',
  '#0891b2',
  '#059669',
  '#ca8a04',
  '#ea580c',
  '#e11d48',
  '#9333ea',
  '#334155',
  '#0f172a',
];

/** Seções exibidas na coluna lateral dos templates de duas colunas. */
export const ASIDE_SECTIONS: SectionKey[] = ['habilidades', 'competencias', 'idiomas', 'cursos'];
