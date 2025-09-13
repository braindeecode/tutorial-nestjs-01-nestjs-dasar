import { Injectable } from '@nestjs/common';
import { ZodType } from 'zod';

@Injectable()
export class ValidationService {
  validate(schema: ZodType, data: unknown) {
    const parsedData = schema.parse(data);
    return parsedData;
  }
}
