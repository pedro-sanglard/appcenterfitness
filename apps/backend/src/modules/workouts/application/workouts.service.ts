import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../infra/prisma/prisma.service';

@Injectable()
export class WorkoutsService {
  constructor(private prisma: PrismaService) {}

  async createTemplate(teacherId: string, data: any) {
    return this.prisma.workoutTemplate.create({
      data: {
        teacherId,
        name: data.name,
        description: data.description,
        difficulty: data.difficulty,
        exercises: {
          create: data.exercises.map((ex: any) => ({
            exerciseId: ex.exerciseId,
            setsPlanned: ex.setsPlanned,
            repsPlanned: ex.repsPlanned,
            restSeconds: ex.restSeconds,
            sortOrder: ex.sortOrder
          }))
        }
      },
      include: { exercises: true }
    });
  }

  async findAllTemplates() {
    return this.prisma.workoutTemplate.findMany({
      where: { deletedAt: null },
      include: { exercises: true }
    });
  }

  async applyTemplateInBatch(teacherId: string, templateId: string, studentIds: string[]) {
    const assignments = studentIds.map(studentId => ({
      studentId,
      templateId,
      assignedBy: teacherId,
      isActive: true,
    }));

    const result = await this.prisma.studentWorkout.createMany({
      data: assignments,
    });

    // In a real application, you might want to return the IDs of the created workouts
    // createMany returns just the count. For MVP, this matches the required count.
    return {
      appliedCount: result.count,
    };
  }
}
