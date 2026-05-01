import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { ExerciseService } from '../../services/exercise.service';
import { Exercise, JourSemaine, JOURS_SEMAINE } from '../../models/exercise.model';
import { ExerciseFormComponent } from '../exercise-form/exercise-form.component';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-exercise-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ExerciseFormComponent, ConfirmDialogComponent],
  templateUrl: './exercise-list.component.html',
  styleUrls: ['./exercise-list.component.css']
})
export class ExerciseListComponent implements OnInit {
  private exerciseService = inject(ExerciseService);

  exercises$!: Observable<Exercise[]>;
  jours = JOURS_SEMAINE;

  // UI state
  showForm = false;
  exerciseToDelete: Exercise | null = null;
  editingId: string | null = null;
  editData: Partial<Exercise> = {};
  filterJour: string = 'Tous';
  filterTermine: string = 'Tous';

  ngOnInit(): void {
    this.exercises$ = this.exerciseService.getExercises();
  }

  // ── Filtrage ─────────────────────────────────────────────────────────────

  filterExercises(exercises: Exercise[]): Exercise[] {
    return exercises.filter(ex => {
      const matchJour = this.filterJour === 'Tous' || ex.jour === this.filterJour;
      const matchTermine =
        this.filterTermine === 'Tous' ||
        (this.filterTermine === 'Terminé' && ex.termine) ||
        (this.filterTermine === 'En cours' && !ex.termine);
      return matchJour && matchTermine;
    });
  }

  // ── Actions CRUD ──────────────────────────────────────────────────────────

  async toggleTermine(exercise: Exercise): Promise<void> {
    await this.exerciseService.toggleTermine(exercise);
  }

  async toggleFavori(exercise: Exercise): Promise<void> {
    await this.exerciseService.toggleFavori(exercise);
  }

  confirmDelete(exercise: Exercise): void {
    this.exerciseToDelete = exercise;
  }

  async onDeleteConfirmed(): Promise<void> {
    if (this.exerciseToDelete?.id) {
      await this.exerciseService.deleteExercise(this.exerciseToDelete.id);
    }
    this.exerciseToDelete = null;
  }

  // ── Mode Édition (optionnel) ──────────────────────────────────────────────

  startEdit(exercise: Exercise): void {
    this.editingId = exercise.id!;
    this.editData = { ...exercise };
  }

  async saveEdit(): Promise<void> {
    if (this.editingId) {
      await this.exerciseService.updateExercise(this.editingId, this.editData);
    }
    this.editingId = null;
    this.editData = {};
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editData = {};
  }

  // ── Stats ─────────────────────────────────────────────────────────────────

  getStats(exercises: Exercise[]) {
    const total = exercises.length;
    const termines = exercises.filter(e => e.termine).length;
    const favoris = exercises.filter(e => e.favori).length;
    return { total, termines, favoris };
  }

  trackById(_: number, ex: Exercise): string {
    return ex.id ?? '';
  }
}
