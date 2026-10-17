import { Injectable } from '@nestjs/common';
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
  // create(createAlarmDto: any) {
  create(createAlarmDto: CreateAlarmCommand) {
    return 'This action adds a new alarm';
  }

  findAll() {
    return `This action returns all alarms`;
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
