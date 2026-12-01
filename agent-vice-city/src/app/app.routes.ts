import { Routes } from '@angular/router';
import { LoginComponent } from './login/login'; // Vérifiez si le fichier s'appelle login.ts ou login.component.ts
import { Signalement } from './signalement/signalement';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'signalement', component: Signalement }
];

