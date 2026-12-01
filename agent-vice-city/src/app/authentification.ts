import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthentificationService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/connexion'

  verifier(email: string, motDePasse: string) {
    return this.http.post<any>(this.apiUrl, { email, motDePasse });
  }
}
