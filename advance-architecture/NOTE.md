
## HEXAGONAL ARCHITECTURE IN NESTJS

# MODULE SHAPE

- For a module called alarms, Advanced Architecture Structure will be like:
- Controller: Responsible for Handling incoming requests and returning responses back to the clients.
- Services: Represents the businesss logics.
- Modules: Represents the bounded contexts, defining dependencies and the components belonging to each module.
- DTO: Data Trasnfer Object
-

```
src/modules/            # src/modules is the root folder that contains the 
│
└── alarms/             # Reusable nestjs module.
    ├── application/    # Contains the application services. eg. facades, handlers and other application components representing application layer. It will communicate with the data 
    |   |                      access components, messages brokers etc other external systems through interfaces, hold ports
    |   ├── commands/
    |   ├── ports/                       # Ports (Contracts): The application layer defines abstract classes (ports) to set contracts for external interactions.
    |   ├── alarms.module.ts             # 
    |   |── alarms.services.ts           # 
    |   └── alarms.services.spec.ts      # 
    ├── domain/         # Contains the domain models, value objects, domain events, and other specific components, all together representing the Domain Layer. 
    |   ├── factories/
    |   |── value-objects/
    ├── infrastructure/ # Contains the Data access components, message brokers, and other external systems which represents the infrastructure layer. Implements the interfaces AKA Ports that are defined by the application layer.
    |   ├── persistence
    |   |   ├── in-memory
    |   |   ├── orm
    |   ├──
    |   └──
    └── presenters/     # Contains the controllers, gateways, and other user-facing components or APIs. also called the user interface or interface.
    ├── searching/      # 
    ├── feedback/       # 
    ├── forms/          # 
    └── dialogs/        # 
```

# What is DDD?

Domain-Driven Design (DDD) is a software development approach introduced by Eric Evans in his book Domain-Driven Design: Tackling Complexity in the Heart of Software. DDD focuses on modeling the core business domain and ensuring that software aligns with real-world business requirements.

# Key Concepts of DDD

- Domain — The area of knowledge or activity the software is designed for (e.g., banking, healthcare, e-commerce).
- Entities — Objects with a unique identity that persists over time (e.g., a User, Order, or Invoice).
- Value Objects — Objects that hold data but have no unique identity (e.g., Address, Money).
- Aggregates — A cluster of entities and value objects treated as a single unit of consistency (e.g., an Order and its associated Order Items).
- Repositories — Interfaces for retrieving and storing aggregates.
- Services — Business logic that doesn’t naturally belong to an entity or value object.
- Bounded Contexts — The logical boundaries within which a domain model is valid. Each bounded context has its own domain model and language.
- Ubiquitous Language — A shared language between developers and domain experts to avoid miscommunication.

# How DDD Works

- Developers collaborate with domain experts to understand business needs.
- They define a ubiquitous language to ensure clarity and consistency.
- Business logic is encapsulated in aggregates and domain services.
- Different bounded contexts prevent domain models from becoming too complex.
- Infrastructure and database concerns are separated from domain logic.

# Pros of DDD

✔ Aligns software with business needs
✔ Encourages modular design
✔ Improves maintainability and scalability
✔ Reduces technical debt by focusing on domain logic

# Cons of DDD

❌ Steep learning curve — Requires deep domain knowledge and discipline.
❌ Overhead — Complex setup compared to traditional CRUD-based architectures.
❌ Not suitable for simple applications — Best suited for complex business domains.

# When to Use DDD

✅ Complex business applications with intricate rules (e.g., banking, e-commerce).
✅ Long-lived systems where maintainability is a priority.
✅ Large teams where separation of concerns is essential.
