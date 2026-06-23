import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { UsersService } from '../application/users.service';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserRole } from '../../../domain/enums';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('students')
  @Roles(UserRole.TEACHER, UserRole.ADMIN)
  async createStudent(@Body() body: any) {
    return this.usersService.createStudent(body);
  }

  @Get('students')
  @Roles(UserRole.TEACHER, UserRole.ADMIN)
  async findAllStudents() {
    return this.usersService.findAllStudents();
  }

  @Get('dashboard/inactive')
  @Roles(UserRole.TEACHER, UserRole.ADMIN)
  async getInactiveStudents() {
    return this.usersService.getInactiveStudents();
  }

  @Patch('students/:id/deactivate')
  @Roles(UserRole.TEACHER, UserRole.ADMIN)
  async deactivateStudent(@Param('id') id: string) {
    return this.usersService.deactivateStudent(id);
  }

  @Delete('students/:id')
  @Roles(UserRole.ADMIN)
  async softDeleteStudent(@Param('id') id: string) {
    return this.usersService.softDeleteStudent(id);
  }
}
