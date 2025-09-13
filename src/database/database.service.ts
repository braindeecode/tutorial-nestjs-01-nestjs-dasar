import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export abstract class DatabaseService {
  abstract configService: ConfigService;

  getConnection(): string {
    throw new Error('Method not implemented.');
  }
}

@Injectable()
export class MySQLService extends DatabaseService {
  configService: ConfigService;

  getConnection(): string {
    return 'Connected to MySQL database.';
  }
}

@Injectable()
export class PostgresService extends DatabaseService {
  configService: ConfigService;

  getConnection(): string {
    return 'Connected to Postgres database.';
  }
}

export const createDatabaseService = (configService: ConfigService) => {
  const database = configService.get<string>('DATABASE');

  switch (database) {
    case 'mysql':
      return new MySQLService();
    case 'postgres':
      return new PostgresService();
    default:
      throw new Error(`Unsupported database: ${database}`);
  }
};
