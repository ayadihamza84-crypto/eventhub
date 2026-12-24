import { Component, inject, signal } from '@angular/core'; // outils d'Angular
import { RouterOutlet } from '@angular/router';    // emplacement des futures pages
import { Evenements } from './services/evenements';


class app {
 protected readonly service = inject(Evenements);
}

Component({
  selector: 'app-root',           // la balise <app-root> de index.html
  imports: [RouterOutlet],        // ce que le HTML peut utiliser
  templateUrl: './app.html',      // fichier d'affichage
  styleUrl: './app.css',          // fichier de style
})
export class App {                // la classe du composant
  protected readonly title = signal('EventHub'); // boîte contenant le titre
}