import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { Signalement } from './signalement/signalement';
import { Accueil } from './accueil/accueil';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'signalement', component: Signalement },
  { path: 'accueil', component: Accueil}
];
