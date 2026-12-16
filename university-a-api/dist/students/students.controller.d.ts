import { StudentsService } from './students.service';
export declare class StudentsController {
    private readonly studentsService;
    constructor(studentsService: StudentsService);
    findAll(): Promise<import("./interfaces/student.interface").Student[]>;
    findActive(): Promise<import("./interfaces/student.interface").Student[]>;
    findByDocument(documento: string): Promise<import("./interfaces/student.interface").Student[]>;
    ValidateEnrollment(matricula: string): Promise<{
        matricula: string;
        estado: "ACTIVO" | "INACTIVO" | "GRADUADO";
        valido: boolean;
    }>;
    findById(id: number): Promise<import("./interfaces/student.interface").Student>;
}
