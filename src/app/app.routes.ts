import { Routes } from '@angular/router';
import { RecipesStore } from './modules/recipes';
import { RecipeCreatorService } from './modules/recipes/services/recipe-creator.service';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'recipes',
  },
  {
    path: 'recipes',
    loadChildren: () => import('./modules/recipes').then((m) => m.recipeRoutes),
    providers: [RecipesStore, RecipeCreatorService],
  },
];
