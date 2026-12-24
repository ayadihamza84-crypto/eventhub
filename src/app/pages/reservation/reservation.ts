import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { estTermine } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation implements OnInit {
  private evenements = inject(Evenements);
  private session = inject(Session);
  protected reservations = inject(Reservations);

  id = input.required<string>();
  evenement = computed(() => this.evenements.trouver(Number(this.id())));
  confirmation = signal(false);

  form = new FormGroup({
    nom: new FormControl('', [Validators.required, nomComplet]),
    telephone: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]),
    nbPlaces: new FormControl(1, [Validators.required, Validators.min(1), Validators.max(4),
      Validators.pattern(/^[0-9]+$/)]),   // refuse 1.5
    reglement: new FormControl(false, [Validators.requiredTrue]),
  });

  ngOnInit() {   // exécuté au démarrage de la page
    this.form.patchValue({ nom: this.session.utilisateur()?.nom });
    const e = this.evenement();
    if (e) {
      this.form.controls.nbPlaces.addValidators(placesDisponibles(e.capacite - e.placesReservees));
      this.form.controls.nbPlaces.updateValueAndValidity(); // revérifie
    }
  }

  reservable() {
    const e = this.evenement();
    return !!e && !estTermine(e) && e.placesReservees < e.capacite;
  }

  envoyer() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.reservations.reserver(Number(this.id()), Number(v.nbPlaces), v.telephone ?? '');
    this.confirmation.set(true);
  }
}