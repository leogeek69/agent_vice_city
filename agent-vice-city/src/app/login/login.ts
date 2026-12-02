import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthentificationService } from '../authentification';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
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
    this.erreur = false;
    this.auth.verifier(this.email, this.motDePasse).subscribe({
      next: (reponse) => {
        console.log('Token enregistré :', this.auth.getInfosjeton());
        this.router.navigate(['/signalement']);
      },
      error: (err) => {
        console.error('Erreur API :', err);
        this.erreur = true;
      }
    });
  }
}
