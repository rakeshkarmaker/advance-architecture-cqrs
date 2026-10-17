import { Module } from '@nestjs/common';
import { AlarmsService } from './alarms.service.js';
import { AlarmsController } from '../presenters/http/alarms.controller.js';

@Module({
  controllers: [AlarmsController],
  providers: [AlarmsService],
})
export class AlarmsModule {}
