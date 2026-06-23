import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { schema } from './schema';
import Workout from './models/Workout';
import Exercise from './models/Exercise';
import WorkoutExercise from './models/WorkoutExercise';
import Progress from './models/Progress';

const adapter = new SQLiteAdapter({
  schema,
  jsi: true, /* Set to true to use JSI - highest performance */
  onSetUpError: error => {
    console.error('Database setup error', error);
  }
});

export const database = new Database({
  adapter,
  modelClasses: [
    Workout,
    Exercise,
    WorkoutExercise,
    Progress,
  ],
});
