import { SyncService } from '../application/sync.service';
export declare class SyncController {
    private readonly syncService;
    constructor(syncService: SyncService);
    pullChanges(user: any, lastPulledAt: string): Promise<{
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
    pushChanges(user: any, body: any): Promise<{
        success: boolean;
    }>;
}
