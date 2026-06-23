"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActiveStatusGuard = void 0;
const common_1 = require("@nestjs/common");
const enums_1 = require("../../domain/enums");
let ActiveStatusGuard = class ActiveStatusGuard {
    canActivate(context) {
        const { user } = context.switchToHttp().getRequest();
        if (!user || !user.status) {
            throw new common_1.ForbiddenException('User status not found');
        }
        if (user.status === enums_1.UserStatus.INACTIVE) {
            throw new common_1.ForbiddenException('Account is inactive. Please renew your plan.');
        }
        return true;
    }
};
exports.ActiveStatusGuard = ActiveStatusGuard;
exports.ActiveStatusGuard = ActiveStatusGuard = __decorate([
    (0, common_1.Injectable)()
], ActiveStatusGuard);
//# sourceMappingURL=active-status.guard.js.map