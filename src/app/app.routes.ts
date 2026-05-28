import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent),
    title: 'A Square Design Studio | Premium Brutalist Architecture & Interior Design'
  },
  {
    path: 'services',
    loadComponent: () => import('./pages/services/services').then(m => m.ServicesComponent),
    title: 'A Square Design Studio | Services & Spatial Disciplines'
  },
  {
    path: 'gallery',
    loadComponent: () => import('./pages/gallery/gallery').then(m => m.GalleryComponent),
    title: 'A Square Design Studio | Portfolio Gallery'
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then(m => m.ContactComponent),
    title: 'A Square Design Studio | Contact coordinates'
  },
  {
    path: '**',
    redirectTo: ''
  }
];

