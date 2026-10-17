import { Module } from '@nestjs/common';
import { AlarmsService } from './alarms.service.js';
import { AlarmsController } from '../presenters/http/alarms.controller.js';
import { AlarmFactory } from '../domain/factories/alarm.factory.js';

@Module({
  controllers: [AlarmsController],
  providers: [AlarmsService, AlarmFactory],
})
export class AlarmsModule {}
