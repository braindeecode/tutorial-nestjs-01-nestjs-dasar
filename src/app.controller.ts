import {
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpRedirectResponse,
  HttpStatus,
  Query,
  Redirect,
  Res,
} from '@nestjs/common';
import { AppService } from './app.service';
import { Response } from 'express';
import { CustomForbiddenException } from './exceptions/custom-forbidden-exception';
import { User } from './user/user.decorator';
import { DatabaseService } from './database/database.service';
import { CustomConfigService } from './custom-config/custom-config.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly databaseService: DatabaseService,
    private readonly customConfigService: CustomConfigService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @HttpCode(204)
  @Get('custom-http-code')
  getCustomHttpCode(): string {
    return 'This method has no content';
  }

  // @Redirect('books', 301)
  // @Get('redirect')
  // redirect() {}

  @Redirect()
  @Get('redirect')
  redirect(@Query('redirect_to') redirectTo: string): HttpRedirectResponse {
    if (redirectTo) {
      return {
        statusCode: 301,
        url: redirectTo,
      };
    }

    return {
      statusCode: 301,
      url: '/books',
    };
  }

  @Get('get-with-res')
  getWithRes(@Res() res: Response) {
    res.status(HttpStatus.OK).json([]);
  }

  @Get('standard-exception')
  getStandardException() {
    throw new HttpException('You are not authorized', 403);
  }

  @Get('custom-http-exception')
  getCustomHttpException() {
    throw new CustomForbiddenException();
  }

  // @Get('profile')
  // getProfile(@Req() req: ReqWithUser) {
  //   return req.user;
  // }

  @Get('profile')
  getProfile(@User() user: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return user;
  }

  @Get('connection')
  getConnection() {
    return this.databaseService.getConnection();
  }

  @Get('api-url')
  getApiURL() {
    return this.customConfigService.getApiURL();
  }
}
