// De

import { Injectable } from "@nestjs/common";
import { AlarmRepository } from "../../../../application/ports/alarm.repository.js";
import { AlarmEntity } from "../entities/alarm.entity.js";
import { AlarmMapper } from "../mapper/alarm.mapper.js";
import { Alarm } from "../../../../domain/alarm.js";

//Here, we are delegating the actual implementation of the repository to the ORM layer, which is responsible for interacting with the database. The OrmAlarmRepository class implements the AlarmRepository interface and provides the actual implementation of the methods defined in the interface. This allows us to keep the application layer decoupled from the specific implementation details of the repository, making it easier to swap out different implementations of the repository without affecting the rest of the application.
@Injectable()
export class InMemoryAlarmRepository implements AlarmRepository {
    // Inside the body fo the class, adding a map to use as in-memory storage for the alarms. 
    private readonly alarms : Map<string, AlarmEntity> = new Map<string, AlarmEntity>();

    
    async findAll(): Promise<Alarm[]> {
        const entities = Array.from(this.alarms.values()); // Convert the values of the Map to an array of AlarmEntity objects
        return entities.map((item) => AlarmMapper.toDomain(item));
    }

    async save(alarm: Alarm): Promise<Alarm> {
        const persistanceModel = AlarmMapper.toPersistence(alarm);
        this.alarms.set(persistanceModel.id, persistanceModel); // Store the AlarmEntity in the Map using its id as the key/
        const newEntity = this.alarms.get(persistanceModel.id); // Retrieve the stored AlarmEntity from the Map using its id as the key.
        if (!newEntity) {   // If the AlarmEntity was not found in the Map, throw an error indicating that the save operation failed.
            throw new Error(`Failed to save alarm with id ${persistanceModel.id}`);
        }
        return AlarmMapper.toDomain(newEntity);
    }


}