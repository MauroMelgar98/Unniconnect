import { StudentsService } from './students.service';
export declare class StudentsController {
    private readonly studentsService;
    constructor(studentsService: StudentsService);
    findAll(): import("./interfaces/student.interface").Student[];
    findActive(): import("./interfaces/student.interface").Student[];
    findByDocument(documento: string): import("./interfaces/student.interface").Student[];
    ValidateEnrollment(matricula: string): {
        matricula: string;
        estado: "ACTIVO" | "INACTIVO" | "GRADUADO";
        valido: boolean;
    };
    findById(id: number): import("./interfaces/student.interface").Student;
}
