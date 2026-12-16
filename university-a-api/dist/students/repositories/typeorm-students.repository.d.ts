import { Repository } from 'typeorm';
import { StudentEntity } from '../entities/student.entity';
import { StudentsRepository } from './student.repository.interface';
export declare class TypeOrmStudentRepository implements StudentsRepository {
    private readonly repository;
    constructor(repository: Repository<StudentEntity>);
    findAll(): Promise<StudentEntity[]>;
    findById(id: number): Promise<StudentEntity | null>;
    findByDocument(documento: string): Promise<StudentEntity[]>;
    findByEnrollment(matricula: string): Promise<StudentEntity | null>;
    findActive(): Promise<StudentEntity[]>;
}
