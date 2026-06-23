import { Model } from '@nozbe/watermelondb';
import { field, relation, date, readonly } from '@nozbe/watermelondb/decorators';
import type Workout from './Workout';
import type Exercise from './Exercise';

export default class WorkoutExercise extends Model {
  static table = 'workout_exercises';

  static associations = {
    workouts: { type: 'belongs_to', key: 'workout_id' },
    exercises: { type: 'belongs_to', key: 'exercise_id' },
    progress: { type: 'has_many', foreignKey: 'workout_exercise_id' },
  } as const;

  @field('backend_id') backendId!: string;
  @field('sets') sets!: number;
  @field('reps') reps!: string;
  @field('rest_time_seconds') restTimeSeconds!: number;
  @field('order') order!: number;
  
  @relation('workouts', 'workout_id') workout!: Workout;
  @relation('exercises', 'exercise_id') exercise!: Exercise;
  
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
