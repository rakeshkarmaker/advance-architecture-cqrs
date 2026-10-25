import { Module } from "@nestjs/common";
import { AlarmEntity } from "./entities/alarm.entity.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AlarmRepository } from "../../../application/ports/alarm.repository.js";
import { OrmAlarmRepository } from "./repositories/alarm.repository.js";



@Module({
  imports: [TypeOrmModule.forFeature([AlarmEntity])], // This is the TypeORM module that provides the repository for the AlarmEntity. It is imported here to make the repository available for injection in the OrmAlarmRepository.
  // This is a custom provider syntax. Here, we are telling the nestjs to use the OrmAlarmRepository class whenever the AlarmRepository token / interface is requested for dependency injection. This allows us to use the OrmAlarmRepository as the implementation of the AlarmRepository interface in the application layer.
  // This is where we are binding a port to an adapter. The AlarmRepository is the port, and the OrmAlarmRepository is the adapter. This allows us to use the OrmAlarmRepository as the implementation of the AlarmRepository interface in the application layer.
  providers: [{ provide: AlarmRepository, useClass: OrmAlarmRepository }], // This is the provider for the OrmAlarmRepository. It is registered here to make it available for injection in the AlarmsService.
  exports: [AlarmRepository] // This is the export for the OrmAlarmRepository. It is exported here to make it available for injection in the AlarmsModule.,
})
export class OrmPersistanceModule {}