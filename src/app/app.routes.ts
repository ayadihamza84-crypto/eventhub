import { Routes } from '@angular/router';
import { Liste } from './pages/liste/liste';

export const routes: Routes = [
  { path: '', redirectTo: 'evenements', pathMatch: 'full' }, // accueil → liste
  { path: 'evenements', component: Liste },
];