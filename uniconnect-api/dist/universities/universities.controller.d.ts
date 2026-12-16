import { UniversitiesService } from './universities.service';
export declare class UniversitiesController {
    private readonly universitiesService;
    constructor(universitiesService: UniversitiesService);
    findByDocument(document: string): Promise<{
        document: string;
        totalRecords: number;
        complete: boolean;
        unavailableUniversities: string[];
        records: import("./interfaces/academic-record.interface").AcademicRecord[];
    }>;
}
