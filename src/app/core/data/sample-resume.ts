import { Resume } from '../models/resume.model';
import { createId } from '../utils/resume.utils';

/** Currículo fictício usado como exemplo na landing page e no botão "Carregar exemplo". */
export function createSampleResume(): Resume {
  return {
    pessoal: {
      nome: 'Mariana Costa',
      cargo: 'Desenvolvedora Front-end Sênior',
      email: 'mariana.costa@email.com',
      telefone: '(11) 98765-4321',
      localizacao: 'São Paulo, SP',
      linkedin: 'linkedin.com/in/marianacosta',
      site: 'marianacosta.dev',
      resumo:
        'Desenvolvedora front-end com 7 anos de experiência criando aplicações web escaláveis e acessíveis. ' +
        'Especialista em Angular e TypeScript, com foco em performance, design systems e experiência do usuário. ' +
        'Experiência liderando squads e mentorando desenvolvedores.',
      foto: '',
    },
    experiencias: [
      {
        id: createId(),
        cargo: 'Desenvolvedora Front-end Sênior',
        empresa: 'Nimbus Tecnologia',
        local: 'São Paulo, SP',
        inicio: '2022-03',
        fim: '',
        atual: true,
        descricao:
          'Liderei a migração do portal de clientes para Angular, reduzindo o tempo de carregamento em 45%.\n' +
          'Criei o design system da empresa, adotado por 6 squads.\n' +
          'Mentorei 4 desenvolvedores júnior e conduzi code reviews semanais.',
      },
      {
        id: createId(),
        cargo: 'Desenvolvedora Front-end',
        empresa: 'Lumen Pagamentos',
        local: 'Remoto',
        inicio: '2019-01',
        fim: '2022-02',
        atual: false,
        descricao:
          'Desenvolvi o checkout web usado por mais de 2 milhões de usuários por mês.\n' +
          'Implementei testes automatizados que elevaram a cobertura de 30% para 85%.',
      },
      {
        id: createId(),
        cargo: 'Estagiária de Desenvolvimento',
        empresa: 'Agência Pixel',
        local: 'Campinas, SP',
        inicio: '2017-06',
        fim: '2018-12',
        atual: false,
        descricao: 'Construí sites institucionais responsivos para mais de 20 clientes.',
      },
    ],
    formacoes: [
      {
        id: createId(),
        curso: 'Bacharelado em Ciência da Computação',
        instituicao: 'Universidade Estadual de Campinas',
        inicio: '2014-02',
        fim: '2018-12',
        status: 'concluido',
      },
      {
        id: createId(),
        curso: 'MBA em Arquitetura de Software',
        instituicao: 'FIAP',
        inicio: '2023-03',
        fim: '2025-06',
        status: 'cursando',
      },
    ],
    habilidades: [
      { id: createId(), nome: 'Angular', nivel: 5 },
      { id: createId(), nome: 'TypeScript', nivel: 5 },
      { id: createId(), nome: 'RxJS', nivel: 4 },
      { id: createId(), nome: 'HTML & CSS', nivel: 5 },
      { id: createId(), nome: 'Node.js', nivel: 3 },
      { id: createId(), nome: 'Testes (Jest/Cypress)', nivel: 4 },
    ],
    competencias: ['Liderança', 'Comunicação', 'Pensamento crítico', 'Mentoria', 'Resolução de problemas'],
    idiomas: [
      { id: createId(), nome: 'Português', nivel: 'nativo' },
      { id: createId(), nome: 'Inglês', nivel: 'fluente' },
      { id: createId(), nome: 'Espanhol', nivel: 'intermediario' },
    ],
    cursos: [
      { id: createId(), nome: 'AWS Certified Cloud Practitioner', instituicao: 'Amazon Web Services', ano: '2023' },
      { id: createId(), nome: 'Web Accessibility (WCAG 2.2)', instituicao: 'W3C', ano: '2022' },
    ],
    projetos: [
      {
        id: createId(),
        nome: 'ng-charts-kit',
        link: 'github.com/marianacosta/ng-charts-kit',
        descricao: 'Biblioteca open source de gráficos para Angular com mais de 1.200 estrelas.',
      },
    ],
    config: {
      template: 'moderno',
      tipoVaga: 'tecnologia',
      corDestaque: '#4f46e5',
      mostrarFoto: true,
      mostrarNiveis: true,
    },
  };
}
