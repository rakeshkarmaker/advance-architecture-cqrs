import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AlarmsService } from './alarms.service.js';
import { CreateAlarmDto } from './dto/create-alarm.dto.js';
import { UpdateAlarmDto } from './dto/update-alarm.dto.js';

@Controller('alarms')
export class AlarmsController {
  constructor(private readonly alarmsService: AlarmsService) {}

  @Post()
  create(@Body() createAlarmDto: CreateAlarmDto) {
    return this.alarmsService.create(createAlarmDto);
  }

  @Get()
  findAll() {
    return this.alarmsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.alarmsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAlarmDto: UpdateAlarmDto) {
    return this.alarmsService.update(+id, updateAlarmDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.alarmsService.remove(+id);
  }
}
