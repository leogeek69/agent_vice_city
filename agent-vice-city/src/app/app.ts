import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthentificationService } from './authentification';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('agent-vice-city');
  
  public auth = inject(AuthentificationService);
  private router = inject(Router);

  seDeconnecter() {
    this.auth.deconnecter();
    this.router.navigate(['/accueil']);
  }
}
