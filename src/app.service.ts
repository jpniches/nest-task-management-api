import { Injectable } from '@nestjs/common';

// Decorator que define a classe como provider
// O provider é responsável por fornecer serviços para o aplicativo
// Injectable significa que essa classe pode ser injetada em outros lugares do aplicativo
@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
