import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'triEvenements' })
export class TriEvenementsPipe implements PipeTransform {
  transform(liste: Evenement[], tri: string): Evenement[] {
    return [...liste].sort((a, b) => {   // [...] = copie, car sort modifie le tableau
      if (tri === 'places') {
        return (b.capacite - b.placesReservees) - (a.capacite - a.placesReservees);
      }
      const ecart = a.date.getTime() - b.date.getTime();
      return tri === 'date-desc' ? -ecart : ecart;
    });
  }
}