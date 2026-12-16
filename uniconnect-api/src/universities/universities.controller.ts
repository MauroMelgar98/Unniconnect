import {
  Controller,
  Get,
  Param,
} from '@nestjs/common';

import { UniversitiesService }
  from './universities.service';

@Controller('universities')
export class UniversitiesController {

  constructor(
    private readonly universitiesService:
      UniversitiesService,
  ) {}

  @Get('students/:document')
  findByDocument(
    @Param('document') document: string,
  ) {
    return this.universitiesService
      .findByDocument(document);
  }
}