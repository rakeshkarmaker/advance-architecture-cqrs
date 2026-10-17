// The ports define the contracts for interactions between external world.
// While The Adapters implements the ports and serves as a bridge between the application layer and the external systems.
import { Alarm } from "../../domain/alarm.js";

// The port for the alarms repository, which defines the contract for the repository implementation. This is part of the application layer, and it should not depend on any specific implementation details of the repository. Instead, it should define the methods that the repository must implement, allowing for flexibility in how the repository is implemented (e.g., using different databases or storage mechanisms).
// The repository interface should be defined in the application layer, and the actual implementation of the repository should be provided in the infrastructure layer. This allows for a clean separation of concerns and makes it easier to swap out different implementations of the repository without affecting the rest of the application.
export abstract class AlarmRepository {
    abstract findAll(): Promise<Alarm[]>;
  abstract save(alarm: Alarm): Promise<void>;
//   abstract findById(id: string): Promise<Alarm | null>;
//   abstract update(id: string, alarm: Alarm): Promise<void>;
//   abstract delete(id: string): Promise<void>;
}




// Here in ports, note that both the class and the functions/ methods are abstract. Meaning that they are not implemented here.
// The actual implementation will be provided by the adapters.

// NOTE: Instead of abstract classes we could have used interfaces here as well. But the reason we are using the Abstract Classes is that they serve as injection tokens for nestjs.
// Where as interfaces are purely typescript constracts that are wiped out during compilation( Transpilation process), meaning they do not exist at runtime. so we cannot use them as injection tokens. So we are using abstract classes here to serve as injection tokens for nestjs dependency injection system.

// What is Injection tokens?
// In NestJS, injection tokens are unique identifiers that are used to register and retrieve dependencies from the dependency injection container. They allow you to define and manage dependencies in a flexible and decoupled way, enabling you to swap out implementations without changing the code that depends on them. Injection tokens can be strings, symbols, or classes, and they help ensure that the correct instance of a dependency is injected into a class or function when needed.
/*
For example:

const ALARM_REPOSITORY = 'ALARM_REPOSITORY';

// In your module, you would register the repository with this token:
@Module({
  providers: [
    {
      provide: ALARM_REPOSITORY,
      useClass: AlarmRepositoryImpl,
    },
  ],
  exports: [ALARM_REPOSITORY],
})
export class AlarmModule {}

*/