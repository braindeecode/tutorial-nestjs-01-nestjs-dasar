import { HttpException, HttpStatus } from '@nestjs/common';

export class CustomForbiddenException extends HttpException {
  constructor() {
    super('You are not authorized', HttpStatus.FORBIDDEN);
  }
}
