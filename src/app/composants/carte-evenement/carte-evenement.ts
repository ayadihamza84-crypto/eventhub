import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Evenement } from '../../modeles/evenement';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  evenement = input.required<Evenement>(); // donnée obligatoire venant du parent
}