import { DynamicModule, Module, Type } from '@nestjs/common';
import { AlarmsService } from './alarms.service.js';
import { AlarmsController } from '../presenters/http/alarms.controller.js';
import { AlarmFactory } from '../domain/factories/alarm.factory.js';
import { AlarmRepository } from './ports/alarm.repository.js';
import { OrmAlarmRepository } from '../infrastructure/persistence/orm/repositories/alarm.repository.js';
import { CreateAlarmCommandHandler } from './commands/create-alarm.command-hander.js';
@Module({
  controllers: [AlarmsController],
  providers: [AlarmsService, AlarmFactory,CreateAlarmCommandHandler
    // { provide: AlarmRepository, useClass: OrmAlarmRepository } // This is commented out because we are now providing the AlarmRepository from the infrastructure module, which is imported in the withInfrastructure method below. This allows us to keep the application layer to be agnostic of the infrastructure layer.
  ],
  // exports: [AlarmRepository] // This is commented out because we are now exporting the AlarmRepository from the infrastructure module, which is imported in the withInfrastructure method below. This allows us to keep the application layer to be agnostic of the infrastructure layer.
})
export class AlarmsModule {
  // Here we are using the moudules composition pattern to allow the the consumers of the our module (AlarmsModule) to pass in the infrastructure module that they want to use.
  
  // This allows us to keep the application layer to be agnostic of the infrastructure layer. The withInfrastructure method takes a DynamicModule as an argument and returns a new module that imports the provided infrastructure module. This allows us to easily switch between different persistence implementations without having to change any code in the application layer.

  //NOTE: This is a very powerful pattern that allows us to decouple the infrastructure from the application layer. It allows us to easily switch between different persistence implementations without having to change any code in the application layer. This is a very powerful pattern that allows us to decouple the infrastructure from the application layer.
  static withInfrastructure(infrastructureModule: Type | DynamicModule) {
    return {
      module: AlarmsModule,
      controllers: [AlarmsController],
      imports: [infrastructureModule],
    }
  }
}


/*
BUG FIXES ~ AI insight

You likely didn't add it intentionally — it's probably a leftover from the refactor to the module composition pattern described in NOTE.md:114-120.
Here's the likely history:
1. Before the refactor: AlarmsModule probably directly provided OrmAlarmRepository (the line you now have commented out), because it was self-contained and instantiated its own infrastructure.
2. After the refactor: The withInfrastructure static method and AlarmsInfrastructureModule were added to swap between OrmPersistanceModule and InMemoryPersistanceModule. OrmPersistanceModule now owns the binding { provide: AlarmRepository, useClass: OrmAlarmRepository } (orm-persistance.module.ts:13) and exports the AlarmRepository token (orm-persistance.module.ts:14).
3. The old line was never removed from alarms.module.ts:10, so now OrmAlarmRepository gets instantiated in two scopes — but only OrmPersistanceModule's scope has Repository<AlarmEntity> (from TypeOrmModule.forFeature([AlarmEntity])). That mismatch is exactly the UnknownDependenciesException you're seeing.
Why it breaks: AlarmsService injects the AlarmRepository token, not OrmAlarmRepository directly. OrmAlarmRepository itself needs Repository<AlarmEntity>, which only exists inside OrmPersistanceModule. Putting OrmAlarmRepository in AlarmsModule defeats the port/adapter layering and makes the ORM dependency invisible.
The fix (no edit yet — read-only): Remove/re-duplicate the redundant provider so alarms.module.ts looks like:
@Module({
  controllers: [AlarmsController],
  providers: [AlarmsService, AlarmFactory],
  exports: [AlarmRepository]
})
OrmAlarmRepository then lives only in OrmPersistanceModule where its Repository<AlarmEntity> dependency resolves, and AlarmRepository flows to AlarmsService via the existing export chain.

*/