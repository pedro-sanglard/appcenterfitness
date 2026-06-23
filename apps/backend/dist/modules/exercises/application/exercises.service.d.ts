import { PrismaService } from '../../../infra/prisma/prisma.service';
export declare class ExercisesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: {
        name: string;
        muscleGroup: string;
        videoUrl: string;
    }): Promise<{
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
    update(id: string, data: Partial<{
        name: string;
        muscleGroup: string;
        videoUrl: string;
    }>): Promise<{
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
