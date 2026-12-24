import { Evenement } from '../modeles/evenement'; // ../ = remonter d'un dossier

export const EVENEMENTS: Evenement[] = [          // [] = une liste
  { id: 1, titre: 'Initiation à Arduino', description: 'Découvrir les capteurs et les LED.',
    categorie: 'atelier', club: 'Club Robotique', date: new Date(2027, 0, 16, 14, 0),
    lieu: 'Labo B12', capacite: 20, placesReservees: 8, gratuit: true },

  { id: 2, titre: 'IA en entreprise', description: "Conférence sur les usages de l'IA.",
    categorie: 'conference', club: 'Club Informatique', date: new Date(2027, 0, 20, 10, 0),
    lieu: 'Amphi A', capacite: 100, placesReservees: 100, gratuit: true }, // complet

  { id: 3, titre: 'Pitch ton projet', description: 'Présenter son idée devant un jury.',
    categorie: 'competition', club: 'Club Entrepreneuriat', date: new Date(2027, 0, 27, 15, 0),
    lieu: 'Salle 4', capacite: 15, placesReservees: 14, gratuit: true },   // 1 place

  { id: 4, titre: 'Visite du Bardo', description: 'Visite guidée du musée.',
    categorie: 'sortie', club: 'Club Culture', date: new Date(2026, 9, 24, 9, 0),
    lieu: 'Parking ISET', capacite: 35, placesReservees: 30, gratuit: false }, // passé
];