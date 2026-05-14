import { Routes } from '@angular/router';
import { FilmesComponent } from './components/galeria/galeria.component';
import { DetalhesComponent } from './components/detalhes/detalhes.component';

export const routes: Routes = [
  { path: 'home', title: 'Principal Filmes', component: FilmesComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'detalhes/:id', component: DetalhesComponent },
];
