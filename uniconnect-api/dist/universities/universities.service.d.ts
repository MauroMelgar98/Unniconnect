import type { UniversityProvider } from './interfaces/university-provider.interface';
export declare class UniversitiesService {
    private readonly providers;
    constructor(providers: UniversityProvider[]);
    findByDocument(document: string): Promise<{
        document: string;
        totalRecords: number;
        complete: boolean;
        unavailableUniversities: string[];
        records: import("./interfaces/academic-record.interface").AcademicRecord[];
    }>;
}
