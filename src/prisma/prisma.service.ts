import { Injectable, OnModuleInit, INestApplication } from '@nestjs/common';
import { PrismaClient, Prisma } from '../../generated/prisma';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {

  async onModuleInit() {
    await this.$connect();
  }

//   async enableShutdownHooks(app: INestApplication) {
//     this.$on('beforeExit' as keyof Prisma.PrismaClientKnownRequestError, async () => {
//       await app.close();
//     });
//   }
}
