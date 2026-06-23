import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../../infra/prisma/prisma.service';
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    login(email: string, pass: string): Promise<{
        accessToken: string;
        refreshTokenSet: boolean;
        mfaRequired: boolean;
        user: {
            id: string;
            name: string;
            role: string;
            status: string;
        };
    }>;
    logout(token: string): Promise<{
        success: boolean;
    }>;
    forgotPassword(email: string): Promise<{
        success: boolean;
    }>;
    resetPassword(token: string, newPassword: string): Promise<{
        success: boolean;
    }>;
}
