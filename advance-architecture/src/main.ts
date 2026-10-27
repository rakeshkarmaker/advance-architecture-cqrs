import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  // Here we are calling the static register method of the AppModule, passing in the ApplicationBootstrapOptions with the driver set to 'in-memory'. This will configure the AppModule to use the in-memory persistence module for alarms. If you want to use the ORM persistence module instead, you can change the driver value to 'orm'.
  const app = await NestFactory.create(AppModule.register({
    driver: 'in-memory', // Change this to 'orm' to use the ORM persistence module instead of the in-memory persistence module.
  }), {
    instrument: ObserveInstrument,
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
