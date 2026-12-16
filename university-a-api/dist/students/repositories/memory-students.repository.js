"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoryStudentRepository = void 0;
const common_1 = require("@nestjs/common");
const students_data_1 = require("../data/students.data");
let MemoryStudentRepository = class MemoryStudentRepository {
    students = students_data_1.STUDENTS;
    async findAll() {
        return this.students;
    }
    async findById(id) {
        return this.students.find(student => student.id === id) ?? null;
    }
    async findByDocument(documento) {
        return this.students.filter(student => student.documento === documento) ?? null;
    }
    async findByEnrollment(matricula) {
        return this.students.find(student => student.matricula === matricula) ?? null;
    }
    async findActive() {
        return this.students.filter(student => student.estado === 'ACTIVO');
    }
};
exports.MemoryStudentRepository = MemoryStudentRepository;
exports.MemoryStudentRepository = MemoryStudentRepository = __decorate([
    (0, common_1.Injectable)()
], MemoryStudentRepository);
//# sourceMappingURL=memory-students.repository.js.map