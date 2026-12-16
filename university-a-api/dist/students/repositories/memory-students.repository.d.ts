import { Student } from "../interfaces/student.interface";
import { StudentsRepository } from "./student.repository.interface";
export declare class MemoryStudentRepository implements StudentsRepository {
    private readonly students;
    findAll(): Promise<Student[]>;
    findById(id: number): Promise<Student | null>;
    findByDocument(documento: string): Promise<Student[]>;
    findByEnrollment(matricula: string): Promise<Student | null>;
    findActive(): Promise<Student[]>;
}
