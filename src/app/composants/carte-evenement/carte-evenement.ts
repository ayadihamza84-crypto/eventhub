import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';               // nouveau
import { Evenement, estTermine } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe], // RouterLink ajouté
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  evenement = input.required<Evenement>();   // reçu du parent
  favori = input(false);                     // favori ou non
  basculerFavori = output<number>();         // envoie l'id au parent
  termine = computed(() => estTermine(this.evenement()));
}