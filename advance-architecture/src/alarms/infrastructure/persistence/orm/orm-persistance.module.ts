import { Module } from "@nestjs/common";
import { AlarmEntity } from "./entities/alarm.entity.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AlarmRepository } from "../../../application/ports/alarm.repository.js";
import { OrmAlarmRepository } from "./repositories/alarm.repository.js";



@Module({
  imports: [TypeOrmModule.forFeature([AlarmEntity])], // This is the TypeORM module that provides the repository for the AlarmEntity. It is imported here to make the repository available for injection in the OrmAlarmRepository.
  providers: [ {provide: AlarmRepository, useClass: OrmAlarmRepository}], // This is the provider for the OrmAlarmRepository. It is registered here to make it available for injection in the AlarmsService.
  exports: [AlarmRepository] // This is the export for the OrmAlarmRepository. It is exported here to make it available for injection in the AlarmsModule.,
})
export class OrmPersistanceModule {}