import { Student } from '../interfaces/student.interface';
export declare class StudentEntity implements Student {
    id: number;
    matricula: string;
    documento: string;
    nombres: string;
    apellidos: string;
    carrera: string;
    semestre: number;
    promedio: number;
    estado: Student['estado'];
}
