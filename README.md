# EventHub

Application Angular 22 de gestion et de réservation des événements des clubs étudiants.

## Lancement

```bash
npm install
ng serve --open
ng build
```

## Comptes de démonstration

| Rôle | E-mail | Mot de passe |
|---|---|---|
| Étudiant | etudiant@iset.tn | etudiant123 |
| Organisateur | club@iset.tn | club123 |

## Exigences réalisées

| Exigence | Description | État |
|---|---|---|
| EF-01 | Structure générale | Fait |
| EF-02 | Liste des événements | Fait |
| EF-03 | Recherche, filtres et tri | Fait |
| EF-04 | Détail d'un événement | Fait |
| EF-05 | Connexion et guards | Fait |
| EF-06 | Réservation de places | Fait |
| EF-07 | Mes réservations | Fait |
| EF-08 | Création d'un événement | Fait |
| EF-09 | Page introuvable | Fait |

## Bonus

- Liste responsive (grille CSS)

## Captures d'écran

- [Liste](docs/liste.png)
- [Détail](docs/detail.png)
- [Réservation](docs/reservation.png)
- [Création](docs/creation.png)

## Difficultés rencontrées

- Les fichiers des pipes ont été générés avec le suffixe `-pipe`, puis renommés.
- Une erreur d'accolades entre deux méthodes d'un service.

## Limites

- L'authentification est simulée côté client : ce n'est pas une sécurité réelle.
- Les données sont en mémoire : elles sont perdues au rechargement de la page.
