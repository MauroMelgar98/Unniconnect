import { Student } from "../interfaces/student.interface";
export declare const STUDENTS_REPOSITORY: unique symbol;
export interface StudentsRepository {
    findAll(): Promise<Student[]>;
    findById(id: number): Promise<Student | null>;
    findByDocument(document: string): Promise<Student[]>;
    findByEnrollment(matricula: string): Promise<Student | null>;
    findActive(): Promise<Student[]>;
}
