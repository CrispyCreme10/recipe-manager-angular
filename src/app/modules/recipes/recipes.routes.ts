import { Route } from '@angular/router';

export const recipeRoutes: Route[] = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/recipes-list-page/recipes-list-page').then((m) => m.RecipesListPage),
  },
];
