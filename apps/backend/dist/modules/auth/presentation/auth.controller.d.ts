import { AuthService } from '../application/auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<{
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
    logout(req: any): Promise<{
        success: boolean;
    }>;
    forgotPassword(email: string): Promise<{
        success: boolean;
    }>;
    resetPassword(body: any): Promise<{
        success: boolean;
    }>;
}
