import { Module } from '@nestjs/common';
import { ExercisesService } from './application/exercises.service';
import { ExercisesController } from './presentation/exercises.controller';

@Module({
  providers: [ExercisesService],
  controllers: [ExercisesController],
  exports: [ExercisesService],
})
export class ExercisesModule {}
