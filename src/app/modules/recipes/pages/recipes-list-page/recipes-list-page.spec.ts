import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecipesListPage } from './recipes-list-page';

describe('RecipesListPage', () => {
  let component: RecipesListPage;
  let fixture: ComponentFixture<RecipesListPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipesListPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecipesListPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
