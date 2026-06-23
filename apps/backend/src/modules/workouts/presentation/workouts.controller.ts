import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { WorkoutsService } from '../application/workouts.service';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { UserRole } from '../../../domain/enums';

@Controller('templates')
@UseGuards(JwtAuthGuard, RolesGuard)
export class WorkoutsController {
  constructor(private readonly workoutsService: WorkoutsService) {}

  @Post()
  @Roles(UserRole.TEACHER, UserRole.ADMIN)
  async createTemplate(@CurrentUser() user: any, @Body() body: any) {
    return this.workoutsService.createTemplate(user.id, body);
  }

  @Get()
  @Roles(UserRole.TEACHER, UserRole.ADMIN)
  async findAllTemplates() {
    return this.workoutsService.findAllTemplates();
  }

  @Post('apply')
  @Roles(UserRole.TEACHER, UserRole.ADMIN)
  async applyTemplate(@CurrentUser() user: any, @Body() body: { templateId: string; studentIds: string[] }) {
    return this.workoutsService.applyTemplateInBatch(user.id, body.templateId, body.studentIds);
  }
}
