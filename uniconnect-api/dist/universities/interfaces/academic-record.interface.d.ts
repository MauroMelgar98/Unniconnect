export interface AcademicRecord {
    universityId: string;
    enrollmentId: string;
    document: string;
    fullName: string;
    program: string;
    semester: number | null;
    academicYear: number | null;
    average: number;
    status: 'ACTIVE' | 'INACTIVE' | 'GRADUATED';
}
