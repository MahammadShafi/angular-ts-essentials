import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'components',
    loadComponent: () =>
      import('./lessons/components-lesson/components-lesson.component').then(
        (m) => m.ComponentsLessonComponent
      ),
  },
  {
    path: 'templates',
    loadComponent: () =>
      import('./lessons/templates-lesson/templates-lesson.component').then(
        (m) => m.TemplatesLessonComponent
      ),
  },
  {
    path: 'directives',
    loadComponent: () =>
      import('./lessons/directives-lesson/directives-lesson.component').then(
        (m) => m.DirectivesLessonComponent
      ),
  },
  {
    path: 'services',
    loadComponent: () =>
      import('./lessons/services-lesson/services-lesson.component').then(
        (m) => m.ServicesLessonComponent
      ),
  },
  {
    path: 'forms',
    loadComponent: () =>
      import('./lessons/forms-lesson/forms-lesson.component').then(
        (m) => m.FormsLessonComponent
      ),
  },
  {
    path: 'pipes',
    loadComponent: () =>
      import('./lessons/pipes-lesson/pipes-lesson.component').then(
        (m) => m.PipesLessonComponent
      ),
  },
  {
    path: 'lifecycle',
    loadComponent: () =>
      import('./lessons/lifecycle-lesson/lifecycle-lesson.component').then(
        (m) => m.LifecycleLessonComponent
      ),
  },
  {
    path: 'signals',
    loadComponent: () =>
      import('./lessons/signals-lesson/signals-lesson.component').then(
        (m) => m.SignalsLessonComponent
      ),
  },
  { path: '**', redirectTo: '' },
];
