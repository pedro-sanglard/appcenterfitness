import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { UserStatus } from '../../domain/enums';

@Injectable()
export class ActiveStatusGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const { user } = context.switchToHttp().getRequest();
    
    if (!user || !user.status) {
      throw new ForbiddenException('User status not found');
    }
    
    if (user.status === UserStatus.INACTIVE) {
      throw new ForbiddenException('Account is inactive. Please renew your plan.');
    }
    
    return true;
  }
}
