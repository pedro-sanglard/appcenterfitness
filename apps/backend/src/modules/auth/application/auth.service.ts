import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../../infra/prisma/prisma.service';
import * as argon2 from 'argon2';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, pass: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.status === 'INACTIVE') {
      throw new UnauthorizedException('Account is inactive');
    }

    const isPasswordValid = await argon2.verify(user.passwordHash, pass);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, role: user.role, status: user.status };
    const accessToken = this.jwtService.sign(payload);
    
    // In a real implementation, we would store the refresh token in Redis
    // For now, returning the access token structure
    return {
      accessToken,
      refreshTokenSet: true, // Placeholder for Redis refresh token logic
      mfaRequired: false,    // Placeholder for TOTP logic
      user: {
        id: user.id,
        name: user.name,
        role: user.role,
        status: user.status
      }
    };
  }

  async logout(token: string) {
    // Revoke refresh token from Redis here
    return { success: true };
  }

  async forgotPassword(email: string) {
    // Return 200 always to prevent user enumeration
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (user) {
      // Logic to generate reset token and send email
    }
    return { success: true };
  }

  async resetPassword(token: string, newPassword: string) {
    // Logic to verify token from Redis/DB
    // Then hash the new password and update
    const passwordHash = await argon2.hash(newPassword);
    // await this.prisma.user.update({ where: { id: userId }, data: { passwordHash } });
    return { success: true };
  }
}
