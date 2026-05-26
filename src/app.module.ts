import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TaskModule } from './task/task.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';

// O decorador @Module é usado para definir um módulo no NestJS. Ele recebe um objeto de configuração que pode conter propriedades como imports, controllers e providers.
// Os '@' são os decorators do TS, usados para identificar o que é uma classe, método, propriedade ou parâmetro.
// @Module é um decorator que define módulo, o módulo é uma classe que organiza o código
@Module({
  // aqui é onde a gente importa outros módulos, controllers e providers
  imports: [
    TaskModule,
    UsersModule,
    AuthModule,
    ConfigModule.forRoot({ isGlobal: true }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
