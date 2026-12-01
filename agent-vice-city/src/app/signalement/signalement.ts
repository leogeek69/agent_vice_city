import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-signalement',
  standalone: true,
  templateUrl: './signalement.html',
  styleUrl: './signalement.css',
})
export class Signalement implements OnInit {
  signalements = signal<any[]>([]);

  async ngOnInit() {
    const reponse = await fetch('http://127.0.0.1:3000/api/signalements');
    const resultat = await reponse.json();
    this.signalements.set(resultat.donnees);
  }
}
