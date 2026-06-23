import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export default class Exercise extends Model {
  static table = 'exercises';

  @field('backend_id') backendId!: string;
  @field('name') name!: string;
  @field('description') description?: string;
  @field('video_url') videoUrl?: string;
  @field('muscle_group') muscleGroup!: string;
  
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;
}
