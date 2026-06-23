import { UsersService } from '../application/users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    createStudent(body: any): Promise<{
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
