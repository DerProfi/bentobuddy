import { LandingComponent } from './features/landing/landing.component';
import { RecipesComponent } from './features/recipes/recipes.component';
import { ShoppingListComponent } from './features/shopping-list/shopping-list.component';
import { Routes } from '@angular/router';
import {AccountComponent} from './features/account/account.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'recipes', component: RecipesComponent },
  { path: 'shopping-list', component: ShoppingListComponent },
  { path: 'account', component: AccountComponent },
  { path: '**', redirectTo: '' }
];
