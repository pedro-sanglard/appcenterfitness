import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class ActiveStatusGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean;
}
