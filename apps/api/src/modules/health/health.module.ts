import { Controller, Get, Module } from '@nestjs/common';

@Controller('health')
class HealthController {
  @Get()
  health() {
    return { status: 'ok', service: 'xaday-api' };
  }
}

@Module({ controllers: [HealthController] })
export class HealthModule {}
