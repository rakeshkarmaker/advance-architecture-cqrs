


## HEXAGONAL ARCHITECTURE IN NESTJS

# MODULE SHAPE:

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
    |   ├── alarms.module.ts             # 
    |   |── alarms.services.ts           # 
    |   └── alarms.services.spec.ts      # 
    ├── feedback/       # 
    ├── domain/         # Contains the domain models, value objects, domain events, and other specific components, all together representing the Domain Layer. 
    ├── infrastructure/ # Contains the Data access components, message brokers, and other external systems which represents the infrastructure layer. Implements the interfaces AKA Ports that are defined by the application layer.
    └── presenters/     # Contains the controllers, gateways, and other user-facing components or APIs. also called the user interface or interface.
    ├── searching/      # 
    ├── feedback/       # 
    ├── forms/          # 
    └── dialogs/        # 
```
