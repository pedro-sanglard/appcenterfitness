import { Model } from '@nozbe/watermelondb';
import { field, date, readonly, children } from '@nozbe/watermelondb/decorators';

export default class Workout extends Model {
  static table = 'workouts';

  static associations = {
    workout_exercises: { type: 'has_many', foreignKey: 'workout_id' },
  } as const;

  @field('backend_id') backendId!: string;
  @field('name') name!: string;
  @field('description') description?: string;
  
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @children('workout_exercises') workoutExercises!: any;
}
