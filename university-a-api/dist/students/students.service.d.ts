import { Repository } from 'typeorm';
import { StudentEntity } from './entities/student.entity';
export declare class StudentsService {
    private readonly repository;
    constructor(repository: Repository<StudentEntity>);
    FindAll(): Promise<StudentEntity[]>;
    FindById(id: number): Promise<StudentEntity>;
    FindByDocument(documento: string): Promise<StudentEntity[]>;
    FindActive(): Promise<StudentEntity[]>;
    validateEnrollment(matricula: string): Promise<{
        matricula: string;
        estado: "ACTIVO" | "INACTIVO" | "GRADUADO";
        valido: boolean;
    }>;
}
