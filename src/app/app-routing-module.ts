import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Portfolio } from './pages/portfolio/portfolio';
import { About } from './pages/about/about';
import { Item } from './pages/item/item';
import { Search } from './pages/search/search';

const routes: Routes = [
  { path: 'home', component:Portfolio },
  { path: 'about', component:About},
  { path: 'search/:termino', component:Search},
  { path: 'item/:id', component:Item},
  { path: '**', pathMatch: 'full', redirectTo: 'home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
