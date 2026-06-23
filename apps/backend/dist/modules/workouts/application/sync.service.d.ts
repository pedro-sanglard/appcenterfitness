import { PrismaService } from '../../../infra/prisma/prisma.service';
interface SyncPushArgs {
    changes: {
        [tableName: string]: {
            created: any[];
            updated: any[];
            deleted: string[];
        };
    };
    lastPulledAt: number;
}
export declare class SyncService {
    private prisma;
    constructor(prisma: PrismaService);
    syncPull(studentId: string, lastPulledAt: number): Promise<{
        changes: {
            workouts: {
                created: never[];
                updated: never[];
                deleted: never[];
            };
            exercises: {
                created: never[];
                updated: never[];
                deleted: never[];
            };
            workout_exercises: {
                created: never[];
                updated: never[];
                deleted: never[];
            };
            progress: {
                created: never[];
                updated: never[];
                deleted: never[];
            };
        };
        timestamp: number;
    }>;
    syncPush(studentId: string, pushData: SyncPushArgs): Promise<{
        success: boolean;
    }>;
}
export {};
