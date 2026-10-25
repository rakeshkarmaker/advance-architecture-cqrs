import { Injectable } from '@nestjs/common';
import { AlarmRepository } from './ports/alarm.repository.js';
import { AlarmFactory } from '../domain/factories/alarm.factory.js';
import { CreateAlarmCommand } from './commands/create-alarm.command.js';

// Since the AlarmsService is part of the application layer, it should not directly depend on the DTOs from the presentation layer. Instead, it should depend on domain entities or value objects.
// in short, since the dtos are in presenter's folder and belong to presntation layer, we cant add a dependecy directly as application is not suppose be aware of the presentation layer and vice versa
// import { CreateAlarmDto } from '../presenters/http/dto/create-alarm.dto.js';
// we can copy/move dto here but they contain the validation decorators specific and representative to the data that is being sent over the network. That is a shape specific to the http API.

// As purists. we should keep the in the presenters folder. Otherwise other tranport layers for example grpc, websockets, etc will have to reference the as well, which would be more confusing.

// Solution?
// bad solve? use any type?
// good solve? Create another class called eg. Payload or command and use that here instead. In future will introduce command and query classes later.

@Injectable()
export class AlarmsService {
  // Injecting the AlarmRepository and AlarmFactory into the AlarmsService constructor. This allows the service to use these dependencies without having to create them itself, promoting loose coupling and easier testing.
  constructor(private readonly alarmRepository: AlarmRepository, private readonly alarmFactory: AlarmFactory) {}
  // create(createAlarmDto: any) {
  create(createAlarmCommand: CreateAlarmCommand) {
    // uses alarmFactory to create a new alarm instance based on the data provided in the createAlarmDto. This encapsulates the creation logic within the factory, keeping the service focused on its primary responsibilities.
    const alarm = this.alarmFactory.create(
      createAlarmCommand.name,
      createAlarmCommand.severity,
    );
    // uses the alarmRepository to save the newly created alarm instance to the database. This abstracts away the details of how the alarm is persisted, allowing the service to remain agnostic of the underlying data storage mechanism.
    return this.alarmRepository.save(alarm);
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
