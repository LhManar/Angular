import { Timestamp } from '@angular/fire/firestore';

export interface Exercise {
  id?: string;
  nom: string;               // Nom de l'exercice
  series: number;            // Nombre de séries
  repetitions: number;       // Répétitions
  poids: number;             // Poids utilisé (kg)
  jour: JourSemaine;         // Jour de la semaine
  termine: boolean;          // Statut terminé
  favori: boolean;           // Favori
  createdAt?: Timestamp | any;
}

export type JourSemaine =
  | 'Lundi'
  | 'Mardi'
  | 'Mercredi'
  | 'Jeudi'
  | 'Vendredi'
  | 'Samedi'
  | 'Dimanche';

export const JOURS_SEMAINE: JourSemaine[] = [
  'Lundi', 'Mardi', 'Mercredi', 'Jeudi',
  'Vendredi', 'Samedi', 'Dimanche'
];
