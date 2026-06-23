import { WorkoutsService } from '../application/workouts.service';
export declare class WorkoutsController {
    private readonly workoutsService;
    constructor(workoutsService: WorkoutsService);
    createTemplate(user: any, body: any): Promise<{
        exercises: {
            id: string;
            createdAt: Date | null;
            setsPlanned: number;
            repsPlanned: string;
            restSeconds: number;
            sortOrder: number;
            exerciseId: string;
            templateId: string;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        deletedAt: Date | null;
        description: string | null;
        difficulty: string | null;
        teacherId: string;
    }>;
    findAllTemplates(): Promise<({
        exercises: {
            id: string;
            createdAt: Date | null;
            setsPlanned: number;
            repsPlanned: string;
            restSeconds: number;
            sortOrder: number;
            exerciseId: string;
            templateId: string;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        deletedAt: Date | null;
        description: string | null;
        difficulty: string | null;
        teacherId: string;
    })[]>;
    applyTemplate(user: any, body: {
        templateId: string;
        studentIds: string[];
    }): Promise<{
        appliedCount: number;
    }>;
}
