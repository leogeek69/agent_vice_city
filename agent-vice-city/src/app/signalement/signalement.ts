import { Component, OnInit, inject, signal } from '@angular/core';
import { AuthentificationService } from '../authentification';

@Component({
  selector: 'app-signalement',
  standalone: true,
  templateUrl: './signalement.html',
  styleUrl: './signalement.css',
})
export class Signalement implements OnInit {
  private auth = inject(AuthentificationService);
  signalements = signal<any[]>([]);

  async ngOnInit() {
    const pages = Array.of(1, 2, 3);
    const jeton = this.auth.getjeton();

    // Ajoute le jeton JWT dans la requête si l'agent est connecté
    const headers: Record<string, string> = {};
    if (jeton) {
      headers['Authorization'] = `Bearer ${jeton}`;
    }

    const reponses = await Promise.all(
      pages.map((page: number) =>
        fetch(`http://127.0.0.1:3000/api/signalements?page=${page}`, { headers })
          .then(res => res.json())
      )
    );

    // Le "|| []" évite une erreur si le tri réduit le résultat à 1 seule page
    this.signalements.set(reponses.flatMap((resultat: any) => resultat.donnees || []));
  }
}
