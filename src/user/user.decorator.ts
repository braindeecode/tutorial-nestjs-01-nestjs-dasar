import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { ReqWithUser } from 'src/auth/auth.middleware';

export const User = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<ReqWithUser>();
    return request.user;
  },
);
