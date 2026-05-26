import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

// Decorator que define a classe como controller
// O controller é responsável por lidar com as requisições HTTP e retornar as respostas
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  //Decorator Get
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
