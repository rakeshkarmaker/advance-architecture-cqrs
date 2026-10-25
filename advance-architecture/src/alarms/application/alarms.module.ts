import { DynamicModule, Module, Type } from '@nestjs/common';
import { AlarmsService } from './alarms.service.js';
import { AlarmsController } from '../presenters/http/alarms.controller.js';
import { AlarmFactory } from '../domain/factories/alarm.factory.js';
import { AlarmRepository } from './ports/alarm.repository.js';
import { OrmAlarmRepository } from '../infrastructure/persistence/orm/repositories/alarm.repository.js';
@Module({
  controllers: [AlarmsController],
  providers: [AlarmsService, AlarmFactory,
    { provide: AlarmRepository, useClass: OrmAlarmRepository }
  ],
  exports: [AlarmRepository]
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
