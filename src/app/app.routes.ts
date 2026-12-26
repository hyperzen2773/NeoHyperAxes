import {Routes} from '@angular/router';
import {DataPage} from './pages/data-page';
import {GithubPage} from './pages/github-page';
import {HistoryPage} from './pages/history-page';
import {HomePage} from './pages/home-page';
import {QuizPage} from './pages/quiz-page';
import {ResultsPage} from './pages/results-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'quiz',
    component: QuizPage,
  },
  {
    path: 'results',
    component: ResultsPage,
  },
  {
    path: 'data',
    component: DataPage,
  },
  {
    path: 'axes',
    redirectTo: 'data',
    pathMatch: 'full',
  },
  {
    path: 'history',
    component: HistoryPage,
  },
  {
    path: 'github',
    component: GithubPage,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
