"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentsService = void 0;
const common_1 = require("@nestjs/common");
const students_data_1 = require("./data/students.data");
let StudentsService = class StudentsService {
    students = students_data_1.STUDENTS;
    findAll() {
        return this.students;
    }
    FindById(Id) {
        const student = this.students.find((item) => item.id === Id);
        if (!student) {
            throw new common_1.NotFoundException('Estudiante no encontrado');
        }
        return student;
    }
    FindByDocument(documento) {
        return this.students.filter((item) => item.documento === documento);
    }
    FindActive() {
        return this.students.filter((item) => item.estado === 'ACTIVO');
    }
    validateEnrollment(matricula) {
        const student = this.students.find((item) => item.matricula === matricula);
        if (!student) {
            throw new common_1.NotFoundException('Matricula no encontrada');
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
    (0, common_1.Injectable)()
], StudentsService);
//# sourceMappingURL=students.service.js.map