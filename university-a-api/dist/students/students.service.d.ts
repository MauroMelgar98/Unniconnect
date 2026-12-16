import type { StudentsRepository } from './repositories/student.repository.interface';
export declare class StudentsService {
    private readonly repository;
    constructor(repository: StudentsRepository);
    FindAll(): Promise<import("./interfaces/student.interface").Student[]>;
    FindById(id: number): Promise<import("./interfaces/student.interface").Student>;
    FindByDocument(documento: string): Promise<import("./interfaces/student.interface").Student[]>;
    FindActive(): Promise<import("./interfaces/student.interface").Student[]>;
    validateEnrollment(matricula: string): Promise<{
        matricula: string;
        estado: "ACTIVO" | "INACTIVO" | "GRADUADO";
        valido: boolean;
    }>;
}
