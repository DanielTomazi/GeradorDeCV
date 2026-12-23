# GeradorCV · Gerador de Currículo Inteligente

[![Angular](https://img.shields.io/badge/Angular-22-dd0031.svg)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6.svg)](https://www.typescriptlang.org)
[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Aplicação web para criar currículos profissionais em minutos. Você preenche os dados, vê o resultado em tempo real, escolhe entre 5 templates e exporta um PDF em A4 pronto para enviar.

Não tem cadastro nem servidor: tudo fica salvo no seu navegador.

## Funcionalidades

- **Visualização em tempo real** numa página A4, com zoom, ajuste automático e marcação de quebra de página.
- **5 templates:** Moderno, Clássico, Criativo, Minimalista e Executivo, com cor de destaque personalizável.
- **Otimização por tipo de vaga:** as seções são reordenadas conforme a área (Tecnologia, Marketing, Vendas, Finanças, RH, Gestão, Design ou Geral), com dicas e palavras-chave para cada uma.
- **Pontuação do currículo:** um checklist mostra o que falta para o currículo ficar completo.
- **Exportação em PDF vetorial:** o texto continua selecionável e pode ser lido por sistemas ATS.
- **Editor guiado em etapas:** dados pessoais com foto, experiências e formações que podem ser reordenadas, habilidades com nível, competências, idiomas, cursos e projetos.
- **Salvamento automático** no `localStorage`, além de **backup e importação** em JSON.
- **Tema claro e escuro**, layout responsivo (desktop, tablet e celular) e atalhos de teclado.

## Atalhos de teclado (no editor)

| Atalho           | Ação                               |
| ---------------- | ---------------------------------- |
| `Ctrl/Cmd + S`   | Salvar manualmente                 |
| `Ctrl/Cmd + P`   | Baixar PDF                         |
| `Alt + 1` a `5`  | Trocar de template                 |

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org) 22.22+, 24.15+ ou 26+.

```bash
npm install
npm start          # servidor de desenvolvimento em http://localhost:4200
npm run build      # build de produção em dist/gerador-de-cv
```

## Como gerar o PDF

Clique em **Baixar PDF** e, na janela de impressão, escolha **Salvar como PDF** como destino. O layout já vem configurado em A4, sem margens e com as cores de fundo. Se as cores não aparecerem, marque a opção **Gráficos de fundo**.

## Estrutura do projeto

```
src/
├── app/
│   ├── core/                     # Regras de negócio, sem interface
│   │   ├── data/                 # Templates, tipos de vaga, opções e currículo de exemplo
│   │   ├── models/               # Tipos do currículo (resume.model.ts)
│   │   ├── services/             # Estado (ResumeStore), tema, notificações e exportação PDF
│   │   └── utils/                # Formatação de datas/URLs, normalização e imagens
│   ├── features/
│   │   ├── home/                 # Landing page
│   │   ├── editor/               # Página do editor
│   │   │   ├── components/       # Painel de visualização, cards de lista, estado vazio
│   │   │   └── sections/         # Uma seção por etapa do editor
│   │   └── resume/               # Renderização do currículo (documento e miniatura)
│   ├── shared/components/        # Ícones, campo de formulário, tags, marca e notificações
│   ├── app.config.ts
│   ├── app.routes.ts             # Rotas "/" (home) e "/editor" com lazy loading
│   └── app.ts
├── styles/                       # Estilos globais: tokens, base, controles, editor e impressão
└── index.html
```

## Tecnologias

- **Angular 22**: componentes standalone, signals, zoneless, controle de fluxo (`@if`, `@for`, `@switch`) e lazy loading.
- **TypeScript** e **SCSS**.
- **[Lucide](https://lucide.dev)** para os ícones.
- **[Fontsource](https://fontsource.org)** para as fontes Inter, Lora e Outfit, servidas localmente sem depender de CDN.

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE).
