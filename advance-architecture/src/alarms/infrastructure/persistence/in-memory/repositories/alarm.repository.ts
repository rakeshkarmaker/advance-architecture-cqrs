// De

import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm"; // The Repository class is a generic class provided by TypeORM that provides methods for interacting with the database. It is used to perform CRUD operations on the database table associated with the entity class. In this case, we are using the Repository class to interact with the alarms table in the database, which is represented by the AlarmEntity class.

import { AlarmRepository } from "../../../../application/ports/alarm.repository.js";
import { InjectRepository } from "@nestjs/typeorm";
import { AlarmEntity } from "../entities/alarm.entity.js";
import { AlarmMapper } from "../mapper/alarm.mapper.js";
import { Alarm } from "../../../../domain/alarm.js";

//Here, we are delegating the actual implementation of the repository to the ORM layer, which is responsible for interacting with the database. The OrmAlarmRepository class implements the AlarmRepository interface and provides the actual implementation of the methods defined in the interface. This allows us to keep the application layer decoupled from the specific implementation details of the repository, making it easier to swap out different implementations of the repository without affecting the rest of the application.
@Injectable()
export class InMemoryAlarmRepository implements AlarmRepository {
    private readonly alarms = new Map<string, AlarmEntity>();

    constructor(
        private readonly alarmRepository: Repository<AlarmEntity> 
    ) { }
    
    async findAll(): Promise<Alarm[]> {
        const entities = Array.from(this.alarms.values());
        return entities.map(item => AlarmMapper.toDomain(item));
    }

    async save(alarm: Alarm): Promise<Alarm> {
        const persistanceModel = AlarmMapper.toPersistence(alarm);
        this.alarms.set(persistanceModel.id, persistanceModel);

        const newEntity = await this.alarms.get(persistanceModel.id);
        return AlarmMapper.toDomain(newEntity);
    }


}