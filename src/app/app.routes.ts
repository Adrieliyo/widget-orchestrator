import { Routes } from '@angular/router';
import { Dashboard } from './presentation/pages/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,
    title: 'Widget orchestrator',
  },
];
