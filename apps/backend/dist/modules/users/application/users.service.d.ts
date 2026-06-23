import { PrismaService } from '../../../infra/prisma/prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    createStudent(data: any): Promise<{
        id: string;
        email: string;
        name: string;
        passwordHash: string;
        role: string;
        status: string;
        lastActiveAt: Date | null;
        termsAcceptedVersion: string | null;
        createdAt: Date | null;
        updatedAt: Date | null;
        deletedAt: Date | null;
    }>;
    findAllStudents(): Promise<{
        id: string;
        email: string;
        name: string;
        status: string;
        lastActiveAt: Date | null;
    }[]>;
    getInactiveStudents(): Promise<{
        id: string;
        email: string;
        name: string;
        lastActiveAt: Date | null;
    }[]>;
    deactivateStudent(id: string): Promise<{
        id: string;
        email: string;
        name: string;
        passwordHash: string;
        role: string;
        status: string;
        lastActiveAt: Date | null;
        termsAcceptedVersion: string | null;
        createdAt: Date | null;
        updatedAt: Date | null;
        deletedAt: Date | null;
    }>;
    softDeleteStudent(id: string): Promise<{
        id: string;
        email: string;
        name: string;
        passwordHash: string;
        role: string;
        status: string;
        lastActiveAt: Date | null;
        termsAcceptedVersion: string | null;
        createdAt: Date | null;
        updatedAt: Date | null;
        deletedAt: Date | null;
    }>;
}
