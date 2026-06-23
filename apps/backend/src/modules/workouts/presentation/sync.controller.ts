import { Controller, Get, Post, Body, UseGuards, Query } from '@nestjs/common';
import { SyncService } from '../application/sync.service';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { UserRole } from '../../../domain/enums';

@Controller('workouts/sync')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SyncController {
  constructor(private readonly syncService: SyncService) {}

  @Get()
  @Roles(UserRole.STUDENT)
  async pullChanges(@CurrentUser() user: any, @Query('lastPulledAt') lastPulledAt: string) {
    return this.syncService.syncPull(user.id, parseInt(lastPulledAt || '0', 10));
  }

  @Post()
  @Roles(UserRole.STUDENT)
  async pushChanges(@CurrentUser() user: any, @Body() body: any) {
    // WatermelonDB Sync Push Payload
    return this.syncService.syncPush(user.id, body);
  }
}
