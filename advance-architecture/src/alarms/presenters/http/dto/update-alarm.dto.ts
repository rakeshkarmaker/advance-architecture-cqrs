import { PartialType } from '@nestjs/mapped-types';
import { CreateAlarmDto } from './create-alarm.dto.js';

export class UpdateAlarmDto extends PartialType(CreateAlarmDto) {}
