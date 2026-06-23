import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../../infra/prisma/prisma.service';
import { UserRole, UserStatus } from '../../../domain/enums';
import * as argon2 from 'argon2';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async createStudent(data: any) {
    const passwordHash = await argon2.hash(data.password || '123456');
    return this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        passwordHash,
        role: UserRole.STUDENT,
        status: UserStatus.ACTIVE,
      },
    });
  }

  async findAllStudents() {
    return this.prisma.user.findMany({
      where: { role: UserRole.STUDENT, deletedAt: null },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        lastActiveAt: true,
      }
    });
  }

  async getInactiveStudents() {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    return this.prisma.user.findMany({
      where: {
        role: UserRole.STUDENT,
        status: UserStatus.ACTIVE,
        deletedAt: null,
        OR: [
          { lastActiveAt: { lt: sevenDaysAgo } },
          { lastActiveAt: null }
        ]
      },
      select: {
        id: true,
        name: true,
        email: true,
        lastActiveAt: true,
      }
    });
  }

  async deactivateStudent(id: string) {
    return this.prisma.user.update({
      where: { id },
      data: { status: UserStatus.INACTIVE }
    });
  }

  async softDeleteStudent(id: string) {
    return this.prisma.user.update({
      where: { id },
      data: { deletedAt: new Date() }
    });
  }
}
