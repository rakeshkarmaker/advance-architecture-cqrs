import { Module } from '@nestjs/common';
import { AlarmsService } from './alarms.service.js';
import { AlarmsController } from '../presenters/http/alarms.controller.js';
import { AlarmFactory } from '../domain/factories/alarm.factory.js';
import { AlarmRepository } from './ports/alarm.repository.js';
import { OrmAlarmRepository } from '../infrastructure/persistence/orm/repositories/alarm.repository.js';

@Module({
  controllers: [AlarmsController],
  providers: [AlarmsService, AlarmFactory,
    {provide: AlarmRepository, useClass: OrmAlarmRepository}
  ],
  exports:[AlarmRepository]
})
export class AlarmsModule {}
