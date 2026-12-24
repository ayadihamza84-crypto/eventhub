import { Injectable, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })   // une seule copie pour toute l'application
export class Evenements {
  // boîte privée : seul le service peut la modifier
  private _evenements = signal<Evenement[]>(EVENEMENTS);

  // version en lecture seule pour les composants
  readonly evenements = this._evenements.asReadonly();

  // cherche un événement par son numéro
  trouver(id: number): Evenement | undefined {
    return this._evenements().find((e) => e.id === id);
  }
  modifierPlaces(id: number, difference: number) {
  this._evenements.update((liste) =>   // nouveau tableau, sans push
    liste.map((e) => e.id === id ? { ...e, placesReservees: e.placesReservees + difference } : e),
  );
  }
  ajouter(donnees: Omit<Evenement, 'id' | 'placesReservees'>): number {
    const id = Math.max(0, ...this._evenements().map((e) => e.id)) + 1; // nouvel id
    this._evenements.update((l) => [...l, { ...donnees, id, placesReservees: 0 }]);
    return id;                                     // pour ouvrir son détail
  }
}