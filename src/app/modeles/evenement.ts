// Les seules catégories autorisées
export type Categorie = 'atelier' | 'conference' | 'competition' | 'sortie';

export interface Evenement {
  id: number;              // numéro unique
  titre: string;
  description: string;
  categorie: Categorie;
  club: string;
  date: Date;              // jour et heure
  lieu: string;
  capacite: number;        // places au total
  placesReservees: number; // places déjà prises
  gratuit: boolean;        // true ou false
}
export function estTermine(e: Evenement): boolean {
  return e.date.getTime() < Date.now();
}