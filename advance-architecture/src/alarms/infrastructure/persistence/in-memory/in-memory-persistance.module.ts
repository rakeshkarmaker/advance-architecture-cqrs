import { Module } from "@nestjs/common";

import { AlarmRepository } from "../../../application/ports/alarm.repository.js";
import { InMemoryAlarmRepository } from "./repositories/alarm.repository.js";



@Module({
  imports: [],
  // Binding the port / interface AlarmRepository to the adapter / implementation InMemoryAlarmRepository. 
  providers: [ {provide: AlarmRepository, useClass: InMemoryAlarmRepository}], // This is the provider for the InMemoryAlarmRepository. It is registered here to make it available for injection in the AlarmsService.
  exports: [AlarmRepository] // This is the export for the InMemoryAlarmRepository. It is exported here to make it available for injection in the AlarmsModule.,
})
export class InMemoryPersistanceModule {}