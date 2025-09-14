import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'movie-form',
    loadComponent: () => import('./movie-form/movie-form.component').then((m) => m.MovieFormComponent),
  },
  {
    path: 'movie-form/:id',
    loadComponent: () => import('./movie-form/movie-form.component').then((m) => m.MovieFormComponent),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];