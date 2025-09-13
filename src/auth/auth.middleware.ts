import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';

export interface ReqWithUser extends Request {
  user: {
    username: string;
    role: string;
  };
}

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: () => void) {
    const username = req.headers['x-username'] as string;
    const role = req.headers['x-role'] as string;

    if (!username || !role) {
      return res.status(401).send('You are not authorized');
    }

    (req as ReqWithUser).user = { username, role };
    next();
  }
}
