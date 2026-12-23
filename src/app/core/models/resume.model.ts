export type TemplateId = 'moderno' | 'classico' | 'criativo' | 'minimalista' | 'executivo';

export type JobType =
  | 'geral'
  | 'tecnologia'
  | 'marketing'
  | 'vendas'
  | 'financas'
  | 'rh'
  | 'gerencial'
  | 'criativo';

export type EducationStatus = 'concluido' | 'cursando' | 'trancado';

export type LanguageLevel = 'basico' | 'intermediario' | 'avancado' | 'fluente' | 'nativo';

/** Seções que podem aparecer no currículo, usadas para ordenar conforme o tipo de vaga. */
export type SectionKey =
  | 'resumo'
  | 'experiencias'
  | 'formacoes'
  | 'habilidades'
  | 'competencias'
  | 'idiomas'
  | 'cursos'
  | 'projetos';

export interface PersonalInfo {
  nome: string;
  cargo: string;
  email: string;
  telefone: string;
  localizacao: string;
  linkedin: string;
  site: string;
  resumo: string;
  foto: string;
}

export interface Experience {
  id: string;
  cargo: string;
  empresa: string;
  local: string;
  inicio: string;
  fim: string;
  atual: boolean;
  descricao: string;
}

export interface Education {
  id: string;
  curso: string;
  instituicao: string;
  inicio: string;
  fim: string;
  status: EducationStatus;
}

export interface Skill {
  id: string;
  nome: string;
  /** Nível de 1 a 5. */
  nivel: number;
}

export interface Language {
  id: string;
  nome: string;
  nivel: LanguageLevel;
}

export interface Course {
  id: string;
  nome: string;
  instituicao: string;
  ano: string;
}

export interface Project {
  id: string;
  nome: string;
  link: string;
  descricao: string;
}

export interface ResumeSettings {
  template: TemplateId;
  tipoVaga: JobType;
  corDestaque: string;
  mostrarFoto: boolean;
  mostrarNiveis: boolean;
}

export interface Resume {
  pessoal: PersonalInfo;
  experiencias: Experience[];
  formacoes: Education[];
  habilidades: Skill[];
  competencias: string[];
  idiomas: Language[];
  cursos: Course[];
  projetos: Project[];
  config: ResumeSettings;
}

/** Listas do currículo que possuem itens com `id`. */
export type ResumeListKey = 'experiencias' | 'formacoes' | 'habilidades' | 'idiomas' | 'cursos' | 'projetos';

export type ResumeListItem<K extends ResumeListKey> = Resume[K][number];
