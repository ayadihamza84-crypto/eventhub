import { Component, inject, signal} from '@angular/core';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  protected readonly service = inject(Evenements);
  protected readonly favoris = signal<number[]>([]); // liste des id favoris

  basculer(id: number) {
    this.favoris.update((liste) =>
      liste.includes(id)
        ? liste.filter((x) => x !== id) // déjà favori : on le retire
        : [...liste, id],               // sinon : nouveau tableau avec l'id
    );
}
}