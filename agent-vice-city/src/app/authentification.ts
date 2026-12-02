import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthentificationService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/connexion';

  // Signal réactif : permet au header et aux pages de savoir en temps réel si l'agent est connecté
  estConnecte = signal<boolean>(!!localStorage.getItem('jeton'));

  verifier(email: string, motDePasse: string) {
    return this.http.post<any>(this.apiUrl, { email, motDePasse }).pipe(
      tap((reponse) => {
        // Sauvegarde automatique du jeton JWT dès la réponse de l'API
        // (gère reponse.jeton ou reponse.accessjeton selon votre backend)
        const jeton = reponse.jeton || reponse.accessjeton;
        if (jeton) {
          localStorage.setItem('jeton', jeton);
          this.estConnecte.set(true);
        }
      })
    );
  }

  // Récupérer le jeton brut pour l'envoyer dans les headers API
  getjeton(): string | null {
    return localStorage.getItem('jeton');
  }

  // Décoder le contenu du JWT (ex: service, catégorie, rôle de l'agent)
  getInfosjeton(): any {
    const jeton = this.getjeton();
    if (!jeton) return null;
    try {
      const payload = jeton.split('.')[1];
      return JSON.parse(atob(payload));
    } catch {
      return null;
    }
  }

  // Supprimer le jeton lors de la déconnexion
  deconnecter() {
    localStorage.removeItem('jeton');
    this.estConnecte.set(false);
  }
}
