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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentsService = void 0;
const common_1 = require("@nestjs/common");
const student_repository_interface_1 = require("./repositories/student.repository.interface");
let StudentsService = class StudentsService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    FindAll() {
        return this.repository.findAll();
    }
    async FindById(id) {
        const student = await this.repository.findById(id);
        if (!student) {
            throw new common_1.NotFoundException('Estudiante no encontrado');
        }
        return student;
    }
    FindByDocument(documento) {
        return this.repository.findByDocument(documento);
    }
    FindActive() {
        return this.repository.findActive();
    }
    async validateEnrollment(matricula) {
        const student = await this.repository.findByEnrollment(matricula);
        if (!student) {
            throw new common_1.NotFoundException('Matricula no encontrada,');
        }
        return {
            matricula: student.matricula,
            estado: student.estado,
            valido: student.estado === 'ACTIVO',
        };
    }
};
exports.StudentsService = StudentsService;
exports.StudentsService = StudentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(student_repository_interface_1.STUDENTS_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], StudentsService);
//# sourceMappingURL=students.service.js.map