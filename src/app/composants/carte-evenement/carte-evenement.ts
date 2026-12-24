import { DatePipe } from '@angular/common';
import { Component, input, computed } from '@angular/core';
import { Evenement, estTermine } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, BadgeCategorie],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  evenement = input.required<Evenement>();

  termine = computed(() => estTermine(this.evenement()));
}