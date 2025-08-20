import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { CatListComponent } from './components/cat-list/cat-list.component';
import { CatFormComponent } from './components/cat-form/cat-form.component';
import { NotFoundComponent } from './components/not-found/not-found.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'cats', component: CatListComponent },
  { path: 'cats/new', component: CatFormComponent },
  { path: 'cats/edit/:id', component: CatFormComponent },
  { path: '**', component: NotFoundComponent }
];