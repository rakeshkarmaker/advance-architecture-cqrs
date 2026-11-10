import { Injectable } from '@nestjs/common';
import { AlarmRepository } from './ports/alarm.repository.js';
import { AlarmFactory } from '../domain/factories/alarm.factory.js';
import { CreateAlarmCommand } from './commands/create-alarm.command.js';
import { CommandBus } from '@nestjs/cqrs';


@Injectable()
export class AlarmsService {
  constructor(
    private readonly alarmRepository: AlarmRepository,
    private readonly alarmFactory: AlarmFactory,
    private readonly commandBus: CommandBus, // CommandBus responsible for dispatching commands (createAlarmCommand) to their respective handlers.
  ) { }

  create(createAlarmCommand: CreateAlarmCommand) {
        return this.commandBus.execute(createAlarmCommand); // Dispatch the createAlarmCommand to its respective handler (CreateAlarmCommandHandler) for processing.
  }

  findAll() {
    return this.alarmRepository.findAll();
  }

  // findOne(id: number) {
  //   return `This action returns a #${id} alarm`;
  // }

  // update(id: number, updateAlarmDto: UpdateAlarmDto) {
  //   return `This action updates a #${id} alarm`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} alarm`;
  // }
}
