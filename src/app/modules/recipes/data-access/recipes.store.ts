import { computed, effect, Injectable, signal } from '@angular/core';
import { Recipe } from '../models/recipe';

export interface RecipesState {
  loadingRecipes: boolean;
  recipes: Recipe[];
}

@Injectable()
export class RecipesStore {
  private RECIPES_STORAGE_KEY = 'recipes';
  private readonly _state = signal<RecipesState>({
    loadingRecipes: false,
    recipes: [],
  });

  state = this._state.asReadonly();

  recipes = computed(() => this.state().recipes);

  constructor() {
    this.loadRecipesFromStorage();

    effect(() => {
      const state = this._state();
      console.log('state changed:', state);
      this.saveRecipesToStorage(state.recipes);
    });
  }

  private loadRecipesFromStorage(): void {
    const recipesStr = localStorage.getItem(this.RECIPES_STORAGE_KEY);
    if (!recipesStr) return;
    const recipes: Recipe[] = JSON.parse(recipesStr);
    this.setRecipes(recipes);
  }

  private saveRecipesToStorage(recipes: Recipe[]): void {
    localStorage.setItem(this.RECIPES_STORAGE_KEY, JSON.stringify(recipes));
  }

  private setState(newState: RecipesState): void {
    this._state.set(newState);
  }

  private patchState(newState: Partial<RecipesState>): void {
    this._state.set({
      ...this._state(),
      ...newState,
    });
  }

  setLoadingRecipes(loadingRecipes: boolean): void {
    this.patchState({
      loadingRecipes,
    });
  }

  setRecipes(recipes: Recipe[]): void {
    this.patchState({ recipes });
  }

  addRecipe(recipe: Recipe): void {
    this.patchState({
      recipes: [...this.snapshot.recipes, recipe],
    });
  }

  removeRecipe(recipeId: string): void {
    this.patchState({
      recipes: this.snapshot.recipes.filter((recipe) => recipe.id !== recipeId),
    });
  }

  get snapshot(): RecipesState {
    return this._state();
  }
}
