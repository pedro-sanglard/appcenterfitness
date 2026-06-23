import { Injectable, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../infra/prisma/prisma.service';

interface SyncPushArgs {
  changes: {
    [tableName: string]: {
      created: any[],
      updated: any[],
      deleted: string[],
    }
  };
  lastPulledAt: number;
}

@Injectable()
export class SyncService {
  constructor(private prisma: PrismaService) {}

  async syncPull(studentId: string, lastPulledAt: number) {
    // WatermelonDB Pull
    // For MVP, returning mock changes or full DB snapshot for this student
    const workouts = await this.prisma.studentWorkout.findMany({
      where: { studentId, isActive: true },
      include: {
        template: {
          include: { exercises: { include: { exercise: true } } }
        }
      }
    });

    return {
      changes: {
        workouts: { created: [], updated: [], deleted: [] },
        exercises: { created: [], updated: [], deleted: [] },
        workout_exercises: { created: [], updated: [], deleted: [] },
        progress: { created: [], updated: [], deleted: [] },
      },
      timestamp: Date.now()
    };
  }

  async syncPush(studentId: string, pushData: SyncPushArgs) {
    // WatermelonDB Push Implementation
    // Guardrail: Students can only push to "progress"
    
    const { changes } = pushData;
    
    // Guardrail check: if any table other than progress has created/updated/deleted
    for (const [tableName, ops] of Object.entries(changes)) {
      if (tableName !== 'progress') {
        const hasChanges = ops.created.length > 0 || ops.updated.length > 0 || ops.deleted.length > 0;
        if (hasChanges) {
          throw new ForbiddenException(`Guardrail Violation: Students cannot modify table '${tableName}'`);
        }
      }
    }

    const progressChanges = changes.progress;
    if (!progressChanges) return { success: true };

    // Process created progress
    if (progressChanges.created.length > 0) {
      await this.prisma.workoutLog.createMany({
        data: progressChanges.created.map(p => {
          // Guardrail/IDOR: We must ensure the student owns this workout log
          return {
            id: p.id || Math.random().toString(36).substring(7),
            studentId,
            studentWorkoutId: 'sync-dummy-workout-id', // MVP mock
            exerciseId: p.workout_exercise_id, 
            startedAt: new Date(p.created_at || Date.now()),
            repsDone: p.reps_completed,
            weightUsed: p.weight_used,
            notes: p.notes,
            loggedAt: new Date(p.completed_at || Date.now())
          };
        }),
        skipDuplicates: true
      });
    }

    // Processing updated/deleted would go here

    return { success: true };
  }
}
