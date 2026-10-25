import { AlarmSeverity } from "../../../../domain/value-objects/alarm-severity.js";
import { Alarm } from "../../../../domain/alarm.js";
import { AlarmEntity } from "../entities/alarm.entity.js";



// Exposes two methods called toDomain and toPersistence. The toDomain method takes an AlarmEntity object as input and returns an Alarm object, while the toEntity method takes an Alarm object as input and returns an AlarmEntity object. This allows for easy conversion between the two representations of the alarm data, enabling the application layer to work with the domain model while the infrastructure layer works with the persistence model.
export class AlarmMapper {
    
    static toDomain(alarmEntity: AlarmEntity): Alarm { // Converts an AlarmEntity object to an Alarm object.
        const alarmSeverity = new AlarmSeverity(
            alarmEntity.severity as 'critical' | 'low' | 'medium' | 'high',
        );
        const alarmModel = new Alarm(alarmEntity.id, alarmEntity.name, alarmSeverity);
        return alarmModel;

    }
    
    static toPersistence(alarm: Alarm): AlarmEntity { // Converts an Alarm object to an AlarmEntity object.
        const alarmEntity = new AlarmEntity();
        alarmEntity.id = alarm.id;
        alarmEntity.name = alarm.name;
        alarmEntity.severity = alarm.severity.value;
        return alarmEntity;
    }
}