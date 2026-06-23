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
exports.WorkoutsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../infra/prisma/prisma.service");
let WorkoutsService = class WorkoutsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createTemplate(teacherId, data) {
        return this.prisma.workoutTemplate.create({
            data: {
                teacherId,
                name: data.name,
                description: data.description,
                difficulty: data.difficulty,
                exercises: {
                    create: data.exercises.map((ex) => ({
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
    async applyTemplateInBatch(teacherId, templateId, studentIds) {
        const assignments = studentIds.map(studentId => ({
            studentId,
            templateId,
            assignedBy: teacherId,
            isActive: true,
        }));
        const result = await this.prisma.studentWorkout.createMany({
            data: assignments,
        });
        return {
            appliedCount: result.count,
        };
    }
};
exports.WorkoutsService = WorkoutsService;
exports.WorkoutsService = WorkoutsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], WorkoutsService);
//# sourceMappingURL=workouts.service.js.map