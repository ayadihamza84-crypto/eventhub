import { DatePipe } from '@angular/common';
import { Component, input, computed, output } from '@angular/core';
import { Evenement, estTermine } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-carte-evenement',
   imports: [DatePipe, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  evenement = input.required<Evenement>();
  termine = computed(() => estTermine(this.evenement()));
  favori = input(false);                  // cet événement est-il favori ?
  basculerFavori = output<number>();
}