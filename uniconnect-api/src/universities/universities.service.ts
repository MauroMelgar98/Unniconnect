import {
  Inject,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';

import {
  UNIVERSITY_PROVIDERS,
} from './interfaces/university-provider.interface';

import type {
  UniversityProvider,
} from './interfaces/university-provider.interface';

@Injectable()
export class UniversitiesService {

  constructor(
    @Inject(UNIVERSITY_PROVIDERS)
    private readonly providers: UniversityProvider[],
  ) {}

  async findByDocument(document: string) {

    const results = await Promise.allSettled(
      this.providers.map(
        provider => provider.findByDocument(document),
      ),
    );

    const records = results.flatMap(
      result => result.status === 'fulfilled'
        ? result.value
        : [],
    );

    const unavailableUniversities =
      results.flatMap(
        (result, index) =>
          result.status === 'rejected'
            ? [this.providers[index].universityId]
            : [],
      );

    if (
      unavailableUniversities.length ===
      this.providers.length
    ) {
      throw new ServiceUnavailableException(
        'Ninguna universidad está disponible',
      );
    }

    return {
      document,

      totalRecords: records.length,

      complete:
        unavailableUniversities.length === 0,

      unavailableUniversities,

      records,
    };
  }
}