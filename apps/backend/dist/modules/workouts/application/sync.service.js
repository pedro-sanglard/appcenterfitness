"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SyncService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../infra/prisma/prisma.service");
let SyncService = class SyncService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async syncPull(studentId, lastPulledAt) {
        const workouts = await this.prisma.studentWorkout.findMany({
            where: { studentId, isActive: true },
            include: {
                template: {
                    include: { exercises: { include: { exercise: true } } }
                }
            }
        });
        return {
            changes: {
                workouts: { created: [], updated: [], deleted: [] },
                exercises: { created: [], updated: [], deleted: [] },
                workout_exercises: { created: [], updated: [], deleted: [] },
                progress: { created: [], updated: [], deleted: [] },
            },
            timestamp: Date.now()
        };
    }
    async syncPush(studentId, pushData) {
        const { changes } = pushData;
        for (const [tableName, ops] of Object.entries(changes)) {
            if (tableName !== 'progress') {
                const hasChanges = ops.created.length > 0 || ops.updated.length > 0 || ops.deleted.length > 0;
                if (hasChanges) {
                    throw new common_1.ForbiddenException(`Guardrail Violation: Students cannot modify table '${tableName}'`);
                }
            }
        }
        const progressChanges = changes.progress;
        if (!progressChanges)
            return { success: true };
        if (progressChanges.created.length > 0) {
            await this.prisma.workoutLog.createMany({
                data: progressChanges.created.map(p => {
                    return {
                        id: p.id || Math.random().toString(36).substring(7),
                        studentId,
                        studentWorkoutId: 'sync-dummy-workout-id',
                        exerciseId: p.workout_exercise_id,
                        startedAt: new Date(p.created_at || Date.now()),
                        repsDone: p.reps_completed,
                        weightUsed: p.weight_used,
                        notes: p.notes,
                        loggedAt: new Date(p.completed_at || Date.now())
                    };
                }),
                skipDuplicates: true
            });
        }
        return { success: true };
    }
};
exports.SyncService = SyncService;
exports.SyncService = SyncService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SyncService);
//# sourceMappingURL=sync.service.js.map