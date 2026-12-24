import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { estTermine } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';   // nouveau

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  private service = inject(Evenements);
  protected reservations = inject(Reservations);   // utilisé par le HTML

  id = input.required<string>();                   // vient de l'URL
  evenement = computed(() => this.service.trouver(Number(this.id())));

  reservable = computed(() => {                    // existe, pas terminé, pas complet
    const e = this.evenement();
    return !!e && !estTermine(e) && e.placesReservees < e.capacite;
  });
}