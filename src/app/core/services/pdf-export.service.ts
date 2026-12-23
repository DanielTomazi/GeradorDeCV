import { Injectable } from '@angular/core';

/**
 * Exporta o currículo usando o mecanismo de impressão do navegador.
 * O resultado é um PDF vetorial em A4, com texto selecionável e legível por sistemas ATS,
 * bem superior a gerar uma imagem da página.
 */
@Injectable({ providedIn: 'root' })
export class PdfExportService {
  export(fileName: string): void {
    const previousTitle = document.title;
    document.title = fileName;

    const restore = () => {
      document.title = previousTitle;
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);

    window.print();
  }
}
