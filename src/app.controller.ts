import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { SkipThrottle } from '@nestjs/throttler';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @SkipThrottle({ short: true })
  // @Throttle({ default: { ttl: 10 * 1000, limit: 6 } })
  @Get('hi')
  getHi(): string {
    return 'Hi there!';
  }
}
