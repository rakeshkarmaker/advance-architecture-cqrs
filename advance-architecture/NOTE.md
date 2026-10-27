
# HEXAGONAL ARCHITECTURE IN NESTJS

## MODULE SHAPE

For a module called alarms, Advanced Architecture Structure will be like:

- **Controller:** Responsible for Handling incoming requests and returning responses back to the clients.
- **Services:** Represents the businesss logics.
- **Modules:** Represents the bounded contexts, defining dependencies and the components belonging to each module.
- **DTO:** Data Trasnfer Object

```
text
src/modules/        # src/modules is the root folder that contains the 
│
└── alarms/             # Reusable nestjs module.
    ├── application/                     # Contains the application services. eg. facades, handlers and other application components representing application layer. It will communicate with the data 
    |   |                                  access components, messages brokers etc other external systems through interfaces, hold ports
    |   ├── commands/
    |   ├── ports/                       # Ports (Contracts): The application layer defines abstract classes (ports) to set contracts for external interactions.
    |   |   └── alarm.repository.ts      # Port for the alarms repository, which defines the contract for the repository implementation.
    |   |
    |   ├── alarms.module.ts             # Root module for Alarm, containing the Module composition pattern to allow the consumers of our module to pass in the infrastructure module that they want to use. [ High Decoupling ]
    |   |── alarms.services.ts           # Main Service where alarm repository provide & alarm repository factory dependecy is injected,
    |   └── alarms.services.spec.ts      # 
    |
    ├── domain/         # Contains the domain models, value objects, domain events, and other specific components, all together representing the Domain Layer. 
    |   ├── factories/
    |   |── value-objects/
    |
    ├── infrastructure/ # Contains the Data access components, message brokers, and other external systems which represents the infrastructure layer. Implements the interfaces AKA Ports that are defined by the application layer.
    |   ├── persistence/                            # Contains the Adapters that will allow interaction betweek different data sources. eg. use typeorm with pg & in memory database for demonstration.
    |   |   ├── in-memory/                          # use typeorm with postgresql
    |   |   |   ├── entities/ alarm.entity.ts               # This entity class represents the database table & will be used by typeorm to map the data to and from the database.
    |   |   |   ├── mapper/alarm.mapper.ts                  # This mapper class exposes 2 static method toDomain & toPersistence.
    |   |   |   ├── repositories/alarm.repository.ts        # Will implement the respository -Delegating the calls to the negative type repository, which is injected through te constructor.
    |   |   |   └── in-memory-persistance.module.ts         # Module responsible inding a port to an adapter via the custom provider syntax. AlarmRepository <-> InMemoryAlarmRepository 
    |   |   |
    |   |   ├── orm/                                # use in memory database for demonstration.
    |   |   |   ├── entities/ alarm.entity.ts               # 
    |   |   |   ├── mapper/alarm.mapper.ts                  #
    |   |   |   └── repositories/alarm.repository.ts        #
    |   |   |   └── orm-persistance.module.ts               # Module responsible inding a port to an adapter via the custom provider syntax. Import the TypeORM module that provides the repository for the AlarmEntity. AlarmRepository <-> OrmAlarmRepository
    |   |   |   
    |   |   └── alarms-infrastructure.module.ts     # Module responsible for exporting the correct persistence module based on the driver we pass in.
    |   ├── 
    |   └──
    └── presenters/     # Contains the controllers, gateways, and other user-facing components or APIs. also called the user interface or interface.
    ├── common/         # 
    |   └── interfaces                              #
    |       └── application-bootstrap-options.interface.ts  # the interfaces represents the options that can be used to set up the application.
    ├── feedback/       # 
    ├── forms/          # 
    └── dialogs/        # 
```

## What is DDD?

Domain-Driven Design (DDD) is a software development approach introduced by Eric Evans in his book Domain-Driven Design: Tackling Complexity in the Heart of Software. DDD focuses on modeling the core business domain and ensuring that software aligns with real-world business requirements.

## Key Concepts of DDD

- Domain — The area of knowledge or activity the software is designed for (e.g., banking, healthcare, e-commerce).
- Entities — Objects with a unique identity that persists over time (e.g., a User, Order, or Invoice).
- Value Objects — Objects that hold data but have no unique identity (e.g., Address, Money).
- Aggregates — A cluster of entities and value objects treated as a single unit of consistency (e.g., an Order and its associated Order Items).
- Repositories — Interfaces for retrieving and storing aggregates.
- Services — Business logic that doesn’t naturally belong to an entity or value object.
- Bounded Contexts — The logical boundaries within which a domain model is valid. Each bounded context has its own domain model and language.
- Ubiquitous Language — A shared language between developers and domain experts to avoid miscommunication.

## How DDD Works

- Developers collaborate with domain experts to understand business needs.
- They define a ubiquitous language to ensure clarity and consistency.
- Business logic is encapsulated in aggregates and domain services.
- Different bounded contexts prevent domain models from becoming too complex.
- Infrastructure and database concerns are separated from domain logic.

## Pros of DDD

✔ Aligns software with business needs
✔ Encourages modular design
✔ Improves maintainability and scalability
✔ Reduces technical debt by focusing on domain logic

## Cons of DDD

❌ Steep learning curve — Requires deep domain knowledge and discipline.
❌ Overhead — Complex setup compared to traditional CRUD-based architectures.
❌ Not suitable for simple applications — Best suited for complex business domains.

## When to Use DDD

✅ Complex business applications with intricate rules (e.g., banking, e-commerce).
✅ Long-lived systems where maintainability is a priority.
✅ Large teams where separation of concerns is essential.

## How to implement hexagonal architecture in a NestJS application ?

**Ans:** By decoupling the application layer from infrastructure through the use of ports and adapters.

## Implementing Ports and Adapters

- **Defining Ports:** Ports establish contracts for external interactions. The speaker created an abstract AlarmRepository class containing findAll and save methods, choosing an abstract class over a TypeScript interface to ensure it remains available at runtime for NestJS dependency injection.

- **Developing Adapters:** Two adapters were created to implement the repository port:
TypeORM Adapter: Used for PostgreSQL database interactions, including an AlarmEntity for database mapping and an AlarmMapper to convert between domain models and persistence models.

- **In-Memory Adapter:** Created as an alternative for demonstration purposes, mirroring the structure of the TypeORM adapter but utilizing a local map for data storage instead of a database.

- **Binding Ports to Adapters:** Custom providers were used to bind the repository token to the chosen adapter, allowing the application to depend on the abstract port rather than a specific implementation.

## Decoupling with Module Composition

- **Infrastructure Module:** An AlarmsInfrastructureModule was established to export the appropriate persistence module based on the selected driver, enabling developers to swap infrastructure implementations easily.

- **Module Composition Pattern:** The speaker implemented a withInfrastructure static method within the AlarmsModule, allowing for the injection of the required infrastructure module by the consumer.

- **Application Bootstrapping:** A register method was added to the AppModule to handle configuration options, enabling the application to switch between the in-memory driver and the TypeORM/PostgreSQL driver via Docker, without modifying the core application logic.

The final result is a flexible architecture where the application's business logic remains isolated from specific infrastructure details, providing the ability to swap databases or other external systems with minimal configuration changes.

## Boundaries

- Application layer expects the domain model, which is Alarm class. (application)
- Our Infrastructure layer expects and knows about the entity in the persistence model, which is the AlarmEntity in orm or in-memory (db)

## Testing with curl commands

- curl -X POST <http://localhost:3000/alarms> -H "Content-Type: application/json" -d '{"name": "Test Alarms", "severity": "high"}'
- curl -X GET <http://localhost:3000/alarms>

## Alarm Module Architecture

### Ports & Adapters

```
text
┌─────────────────────────────────────────────────────────────────┐
│  PRESENTER LAYER                                                │
│  └─ AlarmsController  ──┐                                     │
└───────────┬─────────────┘                                     │
            │ HTTP request                                      │
            ▼                                                   │
┌───────────┴─────────────────────────────────────────────────┐  │
│  APPLICATION LAYER                                            │  │
│  AlarmsModule.withInfrastructure(infraModule)                 │  │
│  ├─ AlarmsService  ── injects ── AlarmRepository (port token) │  │
│  └─ AlarmFactory                                                    │  │
└───────────┬───────────────────────────────────────────────────┘  │
            │ depends on port (abstract)                          │
            ▼                                                     │
┌───────────┴───────────────────────────────────────────────────┐  │
│  INFRASTRUCTURE LAYER (adapters)                                │  │
│  AlarmsInfrastructureModule.use(driver)                         │  │
│  ├─ OrmPersistanceModule                                        │  │
│  │  ├─ imports TypeOrmModule.forFeature([AlarmEntity])        │  │
│  │  ├─ provides AlarmRepository → OrmAlarmRepository           │  │
│  │  │     OrmAlarmRepository injects Repository<AlarmEntity>  │  │
│  │  └─ exports AlarmRepository                                 │  │
│  │                                                              │  │
│  └─ InMemoryPersistanceModule                                   │  │
│     └─ provides AlarmRepository → InMemoryAlarmRepository       │  │
│     └─ exports AlarmRepository                                  │  │
└───────────┬───────────────────────────────────────────────────┘  │
            │                                                     │
            ▼                                                     │
┌───────────┴───────────────────────────────────────────────────┐  │
│  DOMAIN LAYER                                                   │  │
│  └─ Alarm (domain model)  ← mapped by AlarmMapper ← AlarmEntity│  │
└─────────────────────────────────────────────────────────────────┘
```

### Dependency Flow

```
text
AppModule.register(options)
  │
  ▼
AlarmsModule.withInfrastructure(
  AlarmsInfrastructureModule.use(options.driver)
)
  │
  ├─► AlarmsInfrastructureModule.use('orm')
  │     │
  │     ▼
  │   OrmPersistanceModule
  │   ├─ imports: TypeOrmModule.forFeature([AlarmEntity])
  │   ├─ provides: { AlarmRepository → OrmAlarmRepository }
  │   └─ exports: AlarmRepository
  │        │
  │        ▼
  │   OrmAlarmRepository injects Repository<AlarmEntity> ← TypeORM
  │
  ├─► AlarmsInfrastructureModule.use('in-memory')
  │     │
  │     ▼
  │   InMemoryPersistanceModule
  │   ├─ provides: { AlarmRepository → InMemoryAlarmRepository }
  │   └─ exports: AlarmRepository
  │
  ▼
AlarmsModule
├─ providers: AlarmsService, AlarmFactory
└─ AlarmsService injects AlarmRepository (token)
     │
     ▼
   resolved at runtime to the adapter selected by the driver
```

### Key Rules

1. **Application layer** depends only on the `AlarmRepository` port token — never on `OrmAlarmRepository` or `InMemoryAlarmRepository` directly.
2. **Infrastructure layer** owns the adapter binding (`{ provide: AlarmRepository, useClass: OrmAlarmRepository }`) inside `OrmPersistanceModule`, where `Repository<AlarmEntity>` is registered via `TypeOrmModule.forFeature([AlarmEntity])`.
3. **Module composition** (`withInfrastructure`) lets `AppModule` inject the chosen persistence module without the application layer knowing which driver is used.
4. **Do not** redeclare `{ provide: AlarmRepository, useClass: OrmAlarmRepository }` inside `AlarmsModule` — that instantiates `OrmAlarmRepository` in a scope where `Repository<AlarmEntity>` is invisible, causing `UnknownDependenciesException`.
