import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AlarmsModule } from './alarms/application/alarms.module.js';
import { CoreModule } from './core/core.module.js';
import { ApplicationBootstrapOptions } from './common/interfaces/application-bootstrap-options.interface.js';
import { AlarmsInfrastructureModule } from './alarms/infrastructure/alarms-infrastructure.module.js';
import { CqrsModule } from '@nestjs/cqrs';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    CqrsModule.forRoot(), // CQRS module added to the imports array, enabling the use of Command and Query patterns in the application.
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'advance-architecture',
    }),
    // Removed previously hardcoded imports of AlarmsModule and CoreModule, as they are now imported dynamically in the register method below, based on the ApplicationBootstrapOptions provided during application bootstrap.
    // AlarmsModule, // CoreModule,  These modules are now imported dynamically in the register method below, based on the ApplicationBootstrapOptions provided during application bootstrap.
    CoreModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  // Static method Called the register, responsible of accepting the ApplicationBootstrapOptions and returning the dynamic module configuration for the AppModule. This allows us to configure the AppModule based on the provided options, enabling flexibility in how the application is bootstrapped.
  static register(options: ApplicationBootstrapOptions) { 
    return {
      module: AppModule,
      imports: [
        CoreModule.forRoot(options),
        AlarmsModule.withInfrastructure(
          AlarmsInfrastructureModule.use(options.driver)
        ),
      ],
    }
  }
}
