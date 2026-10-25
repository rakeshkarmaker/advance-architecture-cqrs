// alarms-infrastructure.module.ts is repsonsible for exporting the correct Persistance Module based on the environment variable PERSISTANCE_TYPE. If the value of PERSISTANCE_TYPE is 'orm', then the OrmPersistanceModule is exported, otherwise the InMemoryPersistanceModule is exported. This allows us to easily switch between different persistence implementations without having to change any code in the application layer.

import { Module } from "@nestjs/common/decorators/modules/index.js";
import { InMemoryPersistanceModule } from "./persistence/in-memory/in-memory-persistance.module.js";
import { OrmPersistanceModule } from "./persistence/orm/orm-persistance.module.js";

@Module({})
export class AlarmsInfrastructureModule{
  static use(driver: 'orm' | 'in-memory') {
      
    // Using Ternary operator, picking the correct persistence module, based on the driver value.
      const persistenceModule = driver === 'orm' ? OrmPersistanceModule : InMemoryPersistanceModule;

      return {
        module: AlarmsInfrastructureModule,
        imports: [persistenceModule],
        controllers: [],
        providers: [],
        exports: [persistenceModule],
      }
    }
}