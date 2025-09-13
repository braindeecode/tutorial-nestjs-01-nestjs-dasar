import { Injectable, PipeTransform } from '@nestjs/common';
import z from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: z.ZodType) {}

  transform(value: any) {
    const parsedValue = this.schema.parse(value);
    return parsedValue;
  }
}
