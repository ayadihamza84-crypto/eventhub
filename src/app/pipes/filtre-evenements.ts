import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenementsPipe implements PipeTransform {
  transform(liste: Evenement[], recherche: string, categorie: string): Evenement[] {
    const q = recherche.trim().toLowerCase();          // ignore majuscules et espaces
    return liste.filter((e) =>
      (categorie === 'toutes' || e.categorie === categorie) &&  // bonne catégorie ET
      (e.titre.toLowerCase().includes(q) || e.club.toLowerCase().includes(q)), // texte trouvé
    );
  }
}