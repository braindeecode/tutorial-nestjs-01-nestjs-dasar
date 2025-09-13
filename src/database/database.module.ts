import { Global, Module } from '@nestjs/common';
import { createDatabaseService, DatabaseService } from './database.service';
import { ConfigService } from '@nestjs/config';

@Global()
@Module({
  providers: [
    // {
    //   provide: DatabaseService,
    //   useClass: PostgresService,
    // },
    {
      provide: DatabaseService,
      useFactory: createDatabaseService,
      inject: [ConfigService],
    },
  ],
  exports: [DatabaseService],
})
export class DatabaseModule {}
