import { StudentsService } from './students.service';
export declare class StudentsController {
    private readonly studentsService;
    constructor(studentsService: StudentsService);
    findAll(): Promise<import("./entities/student.entity").StudentEntity[]>;
    findActive(): Promise<import("./entities/student.entity").StudentEntity[]>;
    findByDocument(documento: string): Promise<import("./entities/student.entity").StudentEntity[]>;
    ValidateEnrollment(matricula: string): Promise<{
        matricula: string;
        estado: "ACTIVO" | "INACTIVO" | "GRADUADO";
        valido: boolean;
    }>;
    findById(id: number): Promise<import("./entities/student.entity").StudentEntity>;
}
