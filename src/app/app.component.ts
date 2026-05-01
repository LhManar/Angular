import { Component } from '@angular/core';
import { ExerciseListComponent } from './components/exercise-list/exercise-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ExerciseListComponent],
  template: `<app-exercise-list></app-exercise-list>`,
  styles: [`
    :host { display: block; }
  `]
})
export class AppComponent {}
