import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'GeradorCV · Crie seu currículo profissional',
    loadComponent: () => import('./features/home/home-page/home-page').then((m) => m.HomePageComponent),
  },
  {
    path: 'editor',
    title: 'Editor · GeradorCV',
    loadComponent: () => import('./features/editor/editor-page/editor-page').then((m) => m.EditorPageComponent),
  },
  { path: '**', redirectTo: '' },
];
