import { Module } from '@nestjs/common';
import { WorkoutsService } from './application/workouts.service';
import { WorkoutsController } from './presentation/workouts.controller';
import { SyncService } from './application/sync.service';
import { SyncController } from './presentation/sync.controller';

@Module({
  providers: [WorkoutsService, SyncService],
  controllers: [WorkoutsController, SyncController],
  exports: [WorkoutsService, SyncService],
})
export class WorkoutsModule {}
