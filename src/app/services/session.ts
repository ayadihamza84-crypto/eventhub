import { Injectable, computed, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

const COMPTES = [   // comptes de démonstration du cahier des charges
  { email: 'etudiant@iset.tn', motDePasse: 'etudiant123', nom: 'Sami Ben Ali', role: 'etudiant' as const },
  { email: 'club@iset.tn', motDePasse: 'club123', nom: 'Club Informatique', role: 'organisateur' as const },
];

@Injectable({ providedIn: 'root' })
export class Session {
  private _utilisateur = signal<Utilisateur | null>(null); // null = personne
  readonly utilisateur = this._utilisateur.asReadonly();
  readonly connecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role);

  connecter(email: string, motDePasse: string): boolean {
    const c = COMPTES.find((x) => x.email === email && x.motDePasse === motDePasse);
    if (!c) return false;                                   // identifiants faux
    this._utilisateur.set({ email: c.email, nom: c.nom, role: c.role });
    return true;
  }

  deconnecter() {
    this._utilisateur.set(null);
  }
}