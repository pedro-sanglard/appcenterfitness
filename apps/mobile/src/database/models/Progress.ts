import { Model } from '@nozbe/watermelondb';
import { field, relation, date, readonly } from '@nozbe/watermelondb/decorators';
import type WorkoutExercise from './WorkoutExercise';

export default class Progress extends Model {
  static table = 'progress';

  static associations = {
    workout_exercises: { type: 'belongs_to', key: 'workout_exercise_id' },
  } as const;

  @field('backend_id') backendId?: string;
  @field('weight_used') weightUsed!: number;
  @field('reps_completed') repsCompleted!: number;
  @field('notes') notes?: string;
  
  @date('completed_at') completedAt!: Date;
  
  @relation('workout_exercises', 'workout_exercise_id') workoutExercise!: WorkoutExercise;
  
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
