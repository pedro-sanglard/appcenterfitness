import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ExercisesService } from '../application/exercises.service';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../domain/enums';

@Controller('exercises')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ExercisesController {
  constructor(private readonly exercisesService: ExercisesService) {}

  @Post()
  @Roles(UserRole.TEACHER, UserRole.ADMIN)
  async create(@Body() body: any) {
    return this.exercisesService.create(body);
  }

  @Get()
  @Roles(UserRole.TEACHER, UserRole.ADMIN)
  async findAll() {
    return this.exercisesService.findAll();
  }

  @Patch(':id')
  @Roles(UserRole.TEACHER, UserRole.ADMIN)
  async update(@Param('id') id: string, @Body() body: any) {
    return this.exercisesService.update(id, body);
  }

  @Delete(':id')
  @Roles(UserRole.TEACHER, UserRole.ADMIN)
  async softDelete(@Param('id') id: string) {
    return this.exercisesService.softDelete(id);
  }
}
