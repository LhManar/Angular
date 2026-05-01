import { Component, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { ExerciseService } from '../../services/exercise.service';
import { JOURS_SEMAINE } from '../../models/exercise.model';

@Component({
  selector: 'app-exercise-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './exercise-form.component.html',
  styleUrls: ['./exercise-form.component.css']
})
export class ExerciseFormComponent {
  @Output() formClosed = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  private exerciseService = inject(ExerciseService);

  jours = JOURS_SEMAINE;
  isSubmitting = false;
  errorMessage = '';

  form: FormGroup = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(2)]],
    series: [3, [Validators.required, Validators.min(1), Validators.max(20)]],
    repetitions: [10, [Validators.required, Validators.min(1), Validators.max(100)]],
    poids: [0, [Validators.required, Validators.min(0)]],
    jour: ['Lundi', Validators.required]
  });

  get nom() { return this.form.get('nom')!; }
  get series() { return this.form.get('series')!; }
  get repetitions() { return this.form.get('repetitions')!; }
  get poids() { return this.form.get('poids')!; }
  get jour() { return this.form.get('jour')!; }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    this.errorMessage = '';
    try {
      await this.exerciseService.addExercise(this.form.value);
      this.form.reset({ series: 3, repetitions: 10, poids: 0, jour: 'Lundi' });
      this.formClosed.emit();
    } catch (err) {
      this.errorMessage = 'Erreur lors de l\'ajout. Veuillez réessayer.';
    } finally {
      this.isSubmitting = false;
    }
  }

  onCancel(): void {
    this.formClosed.emit();
  }
}
