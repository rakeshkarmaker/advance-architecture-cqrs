# advance-architecture

Hexagonal Architecture (Ports & Adapters) in NestJS — a production-oriented, domain-driven module structure that keeps business logic isolated from infrastructure so you can swap databases, message brokers, or external APIs without touching application code.

[![NestJS](https://img.shields.io/badge/NestJS-10+-red?logo=nestjs)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![TypeORM](https://img.shields.io/badge/TypeORM-ORM-informational)](https://typeorm.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🎯 The Problem

Most NestJS applications couple controllers and services directly to TypeORM repositories or database entities. That works until you need to:

- Swap PostgreSQL for MongoDB or an in-memory store during testing
- Replace a third-party SDK without rewriting business logic
- Unit test services without spinning up a database

**This project demonstrates how to decouple them** using Hexagonal Architecture: the application layer depends only on abstract *ports*, and the infrastructure layer provides concrete *adapters*.

---

## 🏗️ Architecture Overview

```mermaid
graph TD
    subgraph Presenter [Presenter Layer]
        C[AlarmsController]
    end

    subgraph Application [Application Layer]
        AM[AlarmsModule.withInfra]
        S[AlarmsService]
        F[AlarmFactory]
    end

    subgraph Infrastructure [Infrastructure Layer]
        AIF[AlarmsInfrastructureModule.use]
        ORM[OrmPersistanceModule]
        MEM[InMemoryPersistanceModule]
    end

    subgraph Domain [Domain Layer]
        D[Alarm domain model]
    end

    C -->|HTTP request| S
    S -->|injects port token| AM
    AM -->|depends on abstract port| AIF
    AIF -->|selects driver| ORM & MEM
    ORM -->|OrmAlarmRepository + Repository<AlarmEntity>| D
    MEM -->|InMemoryAlarmRepository| D
    D <-->|AlarmMapper ↔ AlarmEntity| ORM
```

### What each layer owns

| Layer | Responsibility |
|---|---|
| **Presenter** | HTTP controllers — handles requests/responses, knows nothing about DB |
| **Application** | Business services + commands — depends only on port interfaces |
| **Domain** | Pure domain models (`Alarm`), factories, value objects — zero infrastructure imports |
| **Infrastructure** | Adapters (`OrmAlarmRepository`, `InMemoryAlarmRepository`), entities, mappers — implements ports |

---

## 📁 Module Structure (alarm bounded context)

```
src/modules/alarms/
├── application/
│   ├── commands/            # Use-case input DTOs
│   ├── ports/               # Abstract contracts (ports)
│   │   └── alarm.repository.ts
│   ├── alarms.module.ts     # Root module — module composition pattern
│   ├── alarms.service.ts    # Business logic, injects port token
│   └── alarms.service.spec.ts
├── domain/
│   ├── alarm.ts             # Domain model
│   ├── factories/           # AlarmFactory
│   └── value-objects/
├── infrastructure/
│   ├── persistence/
│   │   ├── orm/
│   │   │   ├── alarm.entity.ts
│   │   │   ├── alarm.mapper.ts   # toDomain / toPersistence
│   │   │   └── repositories/
│   │   │       └── alarm.repository.ts   # OrmAlarmRepository
│   │   │   └── orm-persistance.module.ts
│   │   ├── in-memory/
│   │   │   └── ...
│   │   └── alarms-infrastructure.module.ts   # Driver switcher
│   └── ...
└── presenters/
    └── http/
        └── alarms.controller.ts
```

---

## 🔄 Dependency Flow

```mermaid
flowchart TD
    A[AppModule.register options] --> B[AlarmsModule.withInfrastructure]
    B --> C{AlarmsInfrastructureModule.use driver}
    C -->|orm| D[OrmPersistanceModule]
    C -->|in-memory| E[InMemoryPersistanceModule]
    D -->|imports TypeOrmModule.forFeature| F[Repository<AlarmEntity>]
    D -->|provides AlarmRepository → OrmAlarmRepository| G[AlarmsService]
    E -->|provides AlarmRepository → InMemoryAlarmRepository| G
    G -->|injects port token| H[Abstract AlarmRepository]
```

**Rule:** `AlarmsService` never imports `OrmAlarmRepository` or `InMemoryAlarmRepository`. It depends on the `AlarmRepository` port token, resolved at runtime by the driver you choose.

---

## 🧩 Key Design Decisions

### 1. Ports as abstract classes, not just TypeScript interfaces
`AlarmRepository` is an abstract class so NestJS DI can resolve it at runtime as a token — interfaces alone disappear after compilation.

### 2. Module composition (`withInfrastructure`)
`AlarmsModule.withInfrastructure(infraModule)` lets `AppModule` inject the chosen persistence driver without the application layer knowing which one is active:

```ts
AlarmsModule.withInfrastructure(
  AlarmsInfrastructureModule.use(options.driver) // 'orm' | 'in-memory'
)
```

### 3. Port-to-adapter binding lives in the infrastructure module
`OrmPersistanceModule` owns `{ provide: AlarmRepository, useClass: OrmAlarmRepository }` and exports the token. The application layer only sees the export.

### 4. Boundaries
- **Application layer** expects the domain model (`Alarm`).
- **Infrastructure layer** knows the persistence entity (`AlarmEntity`) and maps between them via `AlarmMapper`.

---

## 📚 DDD Concepts Applied

| Concept | How it's used here |
|---|---|
| **Bounded Context** | `alarms/` is its own module with clear boundaries |
| **Entities / Value Objects** | `Alarm` is the domain aggregate root |
| **Repositories** | `AlarmRepository` port defines `findAll` / `save` contracts |
| **Ubiquitous Language** | Domain terms (`Alarm`, `severity`) appear in code, not just docs |

---

## ⚠️ Engineering Lesson: The DI Trap

A common NestJS mistake is redeclaring the adapter inside the application module:

```ts
// ❌ Don't do this — breaks DI
providers: [{ provide: AlarmRepository, useClass: OrmAlarmRepository }]
```

`OrmAlarmRepository` needs `Repository<AlarmEntity>`, which only exists inside `OrmPersistanceModule` (via `TypeOrmModule.forFeature([AlarmEntity])`). Instantiating it in `AlarmsModule` makes that dependency invisible and throws `UnknownDependenciesException`.

**Fix:** Instantiate `OrmAlarmRepository` only inside its owning infrastructure module, and let the `AlarmRepository` token flow upward through exports.

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run with in-memory driver (no database required)
npm run start:dev

# Run with TypeORM/PostgreSQL via Docker
docker-compose up -d
npm run start:dev:orm
```

### Environment
Set `PERSISTANCE_TYPE=orm` or `PERSISTANCE_TYPE=in-memory` to select the driver at bootstrap.

---

## 🧪 API Examples

Create an alarm:

```bash
curl -X POST http://localhost:3000/alarms \
  -H "Content-Type: application/json" \
  -d '{"name": "Test Alarm", "severity": "high"}'
```

List alarms:

```bash
curl -X GET http://localhost:3000/alarms
```

> **Windows PowerShell note:** PowerShell mangles JSON braces. Use `Invoke-WebRequest` or store the body in a variable:
> ```powershell
> $body = '{"name": "Test Alarm", "severity": "high"}'
> Invoke-WebRequest -Uri http://localhost:3000/alarms -Method Post -Headers @{"Content-Type"="application/json"} -Body $body
> ```

---

## 📈 Why This Matters

- **Testability:** Swap in `InMemoryPersistanceModule` for fast, database-free unit and integration tests.
- **Infrastructure independence:** Change your database or external provider in one module, not across the whole application.
- **Team scaling:** Bounded contexts let multiple teams own modules without stepping on each other's domain models.

---

## 🤝 Connect

Built as part of an advanced NestJS architecture exercise. Open to discussing hexagonal architecture, DDD, and backend design.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue?logo=linkedin)](https://linkedin.com/in/yourprofile)
[![Email](https://img.shields.io/badge/Email-Contact-red?logo=gmail)](mailto:you@example.com)