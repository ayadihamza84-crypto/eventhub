import { Component, inject, signal} from '@angular/core';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenements } from '../../services/evenements';
import { FormsModule } from '@angular/forms';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements';
import { TriEvenementsPipe } from '../../pipes/tri-evenements';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement, FormsModule, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  protected readonly service = inject(Evenements);
  protected readonly favoris = signal<number[]>([]); // liste des id favoris
  protected readonly recherche = signal('');
  protected readonly categorie = signal('toutes');
  protected readonly tri = signal('date-asc');

  basculer(id: number) {
    this.favoris.update((liste) =>
      liste.includes(id)
        ? liste.filter((x) => x !== id) // déjà favori : on le retire
        : [...liste, id],               // sinon : nouveau tableau avec l'id
    );
}
}