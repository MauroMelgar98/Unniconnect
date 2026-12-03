import { Student } from './interfaces/student.interface';
export declare class StudentsService {
    private readonly students;
    findAll(): Student[];
    FindById(Id: number): Student;
    FindByDocument(documento: string): Student[];
    FindActive(): Student[];
    validateEnrollment(matricula: string): {
        matricula: string;
        estado: "ACTIVO" | "INACTIVO" | "GRADUADO";
        valido: boolean;
    };
}
