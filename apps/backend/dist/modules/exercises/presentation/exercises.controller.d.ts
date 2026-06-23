import { ExercisesService } from '../application/exercises.service';
export declare class ExercisesController {
    private readonly exercisesService;
    constructor(exercisesService: ExercisesService);
    create(body: any): Promise<{
        id: string;
        name: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        deletedAt: Date | null;
        description: string | null;
        videoUrl: string | null;
        category: string | null;
    }>;
    findAll(): Promise<{
        id: string;
        name: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        deletedAt: Date | null;
        description: string | null;
        videoUrl: string | null;
        category: string | null;
    }[]>;
    update(id: string, body: any): Promise<{
        id: string;
        name: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        deletedAt: Date | null;
        description: string | null;
        videoUrl: string | null;
        category: string | null;
    }>;
    softDelete(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date | null;
        updatedAt: Date | null;
        deletedAt: Date | null;
        description: string | null;
        videoUrl: string | null;
        category: string | null;
    }>;
}
