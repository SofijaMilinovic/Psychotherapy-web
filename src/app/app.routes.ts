import { Routes } from '@angular/router';

export const routes: Routes = [

     {
    path: '',
    title: 'Početna',
    loadComponent: () => import('./pages/home/home').then(m => m.Home),
  },
  {
    path: 'zakazivanje',
    title: 'Zakazivanje termina',
    loadComponent: () => import('./pages/booking/booking').then(m => m.Booking),
  },
  {
    path: 'blog',
    title: 'Blog',
    loadComponent: () => import('./pages/blog-list/blog-list').then(m => m.BlogList),
  },
  {
    path: 'blog/:slug',
    title: 'Članak',
    loadComponent: () => import('./pages/blog-post/blog-post').then(m => m.BlogPost),
  },
  {
    path: '**',
    title: 'Stranica nije pronađena',
    loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFound),
  },
];
