import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private session = inject(Session);
  private evenements = inject(Evenements);
  private _reservations = signal<Reservation[]>([]);

  // seulement celles de l'utilisateur connecté
  readonly mesReservations = computed(() =>
    this._reservations().filter((r) => r.email === this.session.utilisateur()?.email),
  );

  estReserve(evenementId: number): boolean {
    return this.mesReservations().some((r) => r.evenementId === evenementId);
  }

  reserver(evenementId: number, nbPlaces: number, telephone: string) {
    const nouvelle: Reservation = {
      id: Date.now(), evenementId, nbPlaces, telephone,
      email: this.session.utilisateur()?.email ?? '',
      dateReservation: new Date(),
    };
    this._reservations.update((l) => [...l, nouvelle]);
    this.evenements.modifierPlaces(evenementId, nbPlaces);
  }
    // nombre de réservations, pour l'en-tête
    readonly nombre = computed(() => this.mesReservations().length);

    annuler(id: number) {
        const r = this.mesReservations().find((x) => x.id === id);
        if (!r) return;                                       // rien à annuler
        this._reservations.update((l) => l.filter((x) => x.id !== id));
        this.evenements.modifierPlaces(r.evenementId, -r.nbPlaces); // libère les places
    }
}