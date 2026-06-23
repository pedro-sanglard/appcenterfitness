import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../infra/prisma/prisma.service';

@Injectable()
export class ExercisesService {
  constructor(private prisma: PrismaService) {}

  async create(data: { name: string; muscleGroup: string; videoUrl: string }) {
    return this.prisma.exercise.create({
      data: {
        name: data.name,
        category: data.muscleGroup,
        videoUrl: data.videoUrl,
      },
    });
  }

  async findAll() {
    return this.prisma.exercise.findMany({
      where: { deletedAt: null }
    });
  }

  async update(id: string, data: Partial<{ name: string; muscleGroup: string; videoUrl: string }>) {
    return this.prisma.exercise.update({
      where: { id },
      data: {
        name: data.name,
        category: data.muscleGroup,
        videoUrl: data.videoUrl,
      },
    });
  }

  async softDelete(id: string) {
    return this.prisma.exercise.update({
      where: { id },
      data: { deletedAt: new Date() }
    });
  }
}
