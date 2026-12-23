import { JobType, SectionKey } from '../models/resume.model';

export interface JobProfile {
  id: JobType;
  nome: string;
  /** Ordem em que as seções aparecem no currículo para esse tipo de vaga. */
  prioridades: SectionKey[];
  dicas: string[];
  palavrasChave: string[];
}

export const JOB_PROFILES: JobProfile[] = [
  {
    id: 'geral',
    nome: 'Geral',
    prioridades: ['resumo', 'experiencias', 'formacoes', 'habilidades', 'competencias', 'projetos', 'cursos', 'idiomas'],
    dicas: [
      'Mantenha um formato equilibrado entre experiência e formação.',
      'Destaque sua versatilidade e capacidade de adaptação.',
      'Inclua conquistas concretas, de preferência com números.',
    ],
    palavrasChave: ['proatividade', 'resultados', 'organização', 'trabalho em equipe'],
  },
  {
    id: 'tecnologia',
    nome: 'Tecnologia / TI',
    prioridades: ['resumo', 'habilidades', 'experiencias', 'projetos', 'formacoes', 'cursos', 'competencias', 'idiomas'],
    dicas: [
      'Liste linguagens, frameworks e ferramentas que você domina de verdade.',
      'Adicione projetos com link para GitHub ou demonstração.',
      'Mencione metodologias ágeis (Scrum, Kanban) e boas práticas.',
      'Quantifique impacto: performance, usuários, redução de custos.',
    ],
    palavrasChave: ['desenvolvimento', 'APIs', 'cloud', 'testes automatizados', 'CI/CD', 'Scrum'],
  },
  {
    id: 'marketing',
    nome: 'Marketing / Comunicação',
    prioridades: ['resumo', 'experiencias', 'projetos', 'competencias', 'habilidades', 'formacoes', 'cursos', 'idiomas'],
    dicas: [
      'Quantifique resultados de campanhas (alcance, conversão, ROI).',
      'Destaque domínio de ferramentas digitais (Google Ads, Meta Ads, Analytics).',
      'Inclua cases de sucesso ou um portfólio.',
    ],
    palavrasChave: ['branding', 'performance', 'SEO', 'growth', 'conteúdo', 'funil de vendas'],
  },
  {
    id: 'vendas',
    nome: 'Vendas / Comercial',
    prioridades: ['resumo', 'experiencias', 'competencias', 'habilidades', 'formacoes', 'cursos', 'idiomas', 'projetos'],
    dicas: [
      'Mostre metas batidas e volume de vendas (ex.: 120% da meta anual).',
      'Destaque habilidades de negociação e relacionamento.',
      'Mencione experiência com CRM (Salesforce, HubSpot, Pipedrive).',
    ],
    palavrasChave: ['negociação', 'prospecção', 'CRM', 'metas', 'carteira de clientes', 'B2B'],
  },
  {
    id: 'financas',
    nome: 'Finanças / Contabilidade',
    prioridades: ['resumo', 'experiencias', 'formacoes', 'cursos', 'habilidades', 'competencias', 'idiomas', 'projetos'],
    dicas: [
      'Destaque certificações (CPA-20, CFA, CRC) logo após a formação.',
      'Cite softwares e ERPs que você domina (SAP, TOTVS, Excel avançado).',
      'Mencione experiência com compliance, auditoria e fechamento contábil.',
    ],
    palavrasChave: ['análise financeira', 'orçamento', 'fluxo de caixa', 'compliance', 'auditoria', 'IFRS'],
  },
  {
    id: 'rh',
    nome: 'Recursos Humanos',
    prioridades: ['resumo', 'experiencias', 'competencias', 'formacoes', 'cursos', 'habilidades', 'idiomas', 'projetos'],
    dicas: [
      'Destaque habilidades interpessoais e de comunicação.',
      'Inclua processos que você conduziu: R&S, onboarding, avaliação de desempenho.',
      'Mencione conhecimento em legislação trabalhista e indicadores de RH.',
    ],
    palavrasChave: ['recrutamento', 'clima organizacional', 'T&D', 'people analytics', 'endomarketing'],
  },
  {
    id: 'gerencial',
    nome: 'Gestão / Liderança',
    prioridades: ['resumo', 'experiencias', 'competencias', 'formacoes', 'habilidades', 'cursos', 'idiomas', 'projetos'],
    dicas: [
      'Informe o tamanho das equipes que você liderou.',
      'Apresente resultados de negócio: crescimento, economia, eficiência.',
      'Cite metodologias de gestão (OKR, Lean, Six Sigma, PMBOK).',
    ],
    palavrasChave: ['liderança', 'estratégia', 'gestão de pessoas', 'OKRs', 'planejamento', 'KPIs'],
  },
  {
    id: 'criativo',
    nome: 'Design / Criativo',
    prioridades: ['resumo', 'projetos', 'experiencias', 'habilidades', 'competencias', 'formacoes', 'cursos', 'idiomas'],
    dicas: [
      'Portfólio é essencial: inclua o link no cabeçalho e nos projetos.',
      'Destaque softwares de design dominados (Figma, Adobe CC).',
      'Inclua prêmios, publicações ou reconhecimentos.',
    ],
    palavrasChave: ['UX/UI', 'design system', 'prototipação', 'identidade visual', 'pesquisa com usuários'],
  },
];

export function getJobProfile(id: JobType): JobProfile {
  return JOB_PROFILES.find((profile) => profile.id === id) ?? JOB_PROFILES[0];
}
