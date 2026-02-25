import { Component, inject } from '@angular/core';
import { Button } from 'primeng/button';
import { RecipesStore } from '../../data-access/recipes.store';
import { RecipeCreatorService } from '../../services/recipe-creator.service';
import { Recipe } from '../../models/recipe';

@Component({
  selector: 'app-recipes-list-page',
  imports: [Button],
  templateUrl: './recipes-list-page.html',
  styleUrl: './recipes-list-page.css',
})
export class RecipesListPage {
  private readonly recipesStore = inject(RecipesStore);
  private readonly recipeCreatorService = inject(RecipeCreatorService);

  protected recipes = this.recipesStore.recipes;

  addEmptyRecipe(): void {
    this.recipeCreatorService.addEmptyRecipe();
  }

  removeRecipe(recipeId: string): void {
    this.recipesStore.removeRecipe(recipeId);
  }
}
