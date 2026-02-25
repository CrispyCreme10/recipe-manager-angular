import { inject, Injectable } from '@angular/core';
import { RecipesStore } from '../data-access/recipes.store';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class RecipeCreatorService {
  recipesStore = inject(RecipesStore);

  addEmptyRecipe(): void {
    this.recipesStore.addRecipe({
      id: uuidv4(),
      name: 'New Recipe',
      description: '',
      text: '',
    });
  }
}
