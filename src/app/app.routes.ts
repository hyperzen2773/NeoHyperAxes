import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home-page').then((m) => m.HomePage),
  },
  {
    path: 'quiz',
    loadComponent: () => import('./pages/quiz-page').then((m) => m.QuizPage),
  },
  {
    path: 'results',
    loadComponent: () => import('./pages/results-page').then((m) => m.ResultsPage),
  },
  {
    path: 'data',
    loadComponent: () => import('./pages/data-page').then((m) => m.DataPage),
  },
  {
    path: 'axes',
    redirectTo: 'data',
    pathMatch: 'full',
  },
  {
    path: 'history',
    loadComponent: () => import('./pages/history-page').then((m) => m.HistoryPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
