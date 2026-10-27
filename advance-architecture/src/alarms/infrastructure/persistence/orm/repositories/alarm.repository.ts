// Delegating the calles to the native typeorm resository, which is injected into the constructor.

import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm"; // The Repository class is a generic class provided by TypeORM that provides methods for interacting with the database. It is used to perform CRUD operations on the database table associated with the entity class. In this case, we are using the Repository class to interact with the alarms table in the database, which is represented by the AlarmEntity class.
import { AlarmRepository } from "../../../../application/ports/alarm.repository.js";
import { InjectRepository } from "@nestjs/typeorm";
import { AlarmEntity } from "../entities/alarm.entity.js";
import { AlarmMapper } from "../mapper/alarm.mapper.js";
import { Alarm } from "../../../../domain/alarm.js";

//Here, we are delegating the actual implementation of the repository to the ORM layer, which is responsible for interacting with the database. The OrmAlarmRepository class implements the AlarmRepository interface and provides the actual implementation of the methods defined in the interface. This allows us to keep the application layer decoupled from the specific implementation details of the repository, making it easier to swap out different implementations of the repository without affecting the rest of the application.
@Injectable()
export class OrmAlarmRepository implements AlarmRepository {
    constructor(
        @InjectRepository(AlarmEntity) // we are delegating the call to the negative typeorm reposiory, which is injected into the constructor.
        private readonly alarmRepository: Repository<AlarmEntity> 
    ) { }
    // These are giving errors because the typeorm repository is returning the AlarmEntity, entity, our persistance model basically. While our application layer expects the domain model, which is the Alarm class.

    // async findAll(): Promise<AlarmEntity[]> {
    //     return this.alarmRepository.find();
    // }

    // save(alarm: AlarmEntity): Promise<AlarmEntity> {
    //     return this.alarmRepository.save(alarm);
    // }

    //Solution: We will need a mapper to convert the Entity into a domain model and vice versa.
    
    async findAll(): Promise<Alarm[]> {
        const entities = await this.alarmRepository.find();
        return entities.map(item => AlarmMapper.toDomain(item));
    }

    async save(alarm: Alarm): Promise<Alarm> {
        const persistanceModel = AlarmMapper.toPersistence(alarm);
        const newEntity = await this.alarmRepository.save(persistanceModel);
        return AlarmMapper.toDomain(newEntity);
    }


}