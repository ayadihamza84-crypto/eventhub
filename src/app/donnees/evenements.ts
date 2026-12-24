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
    lieu: 'Parking ISET', capacite: 35, placesReservees: 30, gratuit: false }, 
      { id: 5, titre: 'Atelier Git', description: 'Les bases de Git en équipe.',
    categorie: 'atelier', club: 'Club Informatique', date: new Date(2027, 0, 23, 9, 0),
    lieu: 'Salle Info 3', capacite: 25, placesReservees: 21, gratuit: true },
  { id: 6, titre: 'Business model', description: 'Construire son modèle économique.',
    categorie: 'conference', club: 'Club Entrepreneuriat', date: new Date(2027, 1, 3, 14, 0),
    lieu: 'Amphi B', capacite: 80, placesReservees: 10, gratuit: true },
  { id: 7, titre: 'Hackathon', description: 'Créer une application en 24 heures.',
    categorie: 'competition', club: 'Club Informatique', date: new Date(2027, 1, 6, 9, 0),
    lieu: 'Salle polyvalente', capacite: 40, placesReservees: 18, gratuit: false },
  { id: 8, titre: 'Randonnée à Zaghouan', description: 'Une journée en nature.',
    categorie: 'sortie', club: 'Club Sport', date: new Date(2027, 1, 13, 7, 30),
    lieu: 'Parking ISET', capacite: 30, placesReservees: 12, gratuit: false },
];
export function estTermine(e: Evenement): boolean {
  return e.date.getTime() < Date.now(); // date avant maintenant ?
}