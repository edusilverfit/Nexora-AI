import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { CustomersModule } from './customers/customers.module.js';
import { ConversationsModule } from './conversations/conversations.module.js';
import { MessagesModule } from './messages/messages.module.js';
import { ChannelsModule } from './channels/channels.module.js';
import { DepartmentsModule } from './departments/departments.module.js';
import { AiModule } from './ai/ai.module.js';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    UsersModule,
    CustomersModule,
    ConversationsModule,
    MessagesModule,
    ChannelsModule,
    DepartmentsModule,
    AiModule,
  ],
  
  controllers: [AppController],
  providers: [AppService, PrismaService],
})






export class AppModule {}
