import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthentificationService } from '../authentification';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  private auth = inject(AuthentificationService);
  private router = inject(Router);

  email = '';
  motDePasse = '';
  erreur = false;

  seConnecter() {
  console.log('1. Clic détecté !');
  this.auth.verifier(this.email, this.motDePasse).subscribe({
    next: (reponse) => {
      console.log('2. API OK :', reponse);
      this.router.navigate(['/signalement']);
    },
    error: (err) => {
      console.error('2. Erreur API :', err);
    }
  });
}

}
