import { AcademicRecord } from './academic-record.interface';
export declare const UNIVERSITY_PROVIDERS: unique symbol;
export interface UniversityProvider {
    readonly universityId: string;
    findByDocument(document: string): Promise<AcademicRecord[]>;
}
