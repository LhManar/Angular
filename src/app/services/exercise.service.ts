import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Exercise } from '../models/exercise.model';

@Injectable({
  providedIn: 'root'
})
export class ExerciseService {
  private firestore = inject(Firestore);
  private readonly COLLECTION = 'exercices';

  /**
   * READ – Récupère tous les exercices en temps réel (stream Firestore)
   */
  getExercises(): Observable<Exercise[]> {
    const ref = collection(this.firestore, this.COLLECTION);
    const q = query(ref, orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Exercise[]>;
  }

  /**
   * CREATE – Ajoute un nouvel exercice dans Firestore
   */
  async addExercise(exercise: Omit<Exercise, 'id' | 'createdAt'>): Promise<void> {
    const ref = collection(this.firestore, this.COLLECTION);
    await addDoc(ref, {
      ...exercise,
      termine: false,
      favori: false,
      createdAt: serverTimestamp()
    });
  }

  /**
   * UPDATE – Met à jour un champ ou tout l'exercice
   */
  async updateExercise(id: string, data: Partial<Exercise>): Promise<void> {
    const ref = doc(this.firestore, this.COLLECTION, id);
    await updateDoc(ref, data);
  }

  /**
   * UPDATE – Bascule le statut "terminé"
   */
  async toggleTermine(exercise: Exercise): Promise<void> {
    if (!exercise.id) return;
    await this.updateExercise(exercise.id, { termine: !exercise.termine });
  }

  /**
   * UPDATE – Bascule le statut "favori"
   */
  async toggleFavori(exercise: Exercise): Promise<void> {
    if (!exercise.id) return;
    await this.updateExercise(exercise.id, { favori: !exercise.favori });
  }

  /**
   * DELETE – Supprime un exercice par ID
   */
  async deleteExercise(id: string): Promise<void> {
    const ref = doc(this.firestore, this.COLLECTION, id);
    await deleteDoc(ref);
  }
}
