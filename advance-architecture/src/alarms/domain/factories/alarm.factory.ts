import { Injectable } from "@nestjs/common";
import { Alarm } from "../alarm.js";
import { randomUUID } from "crypto";
import { AlartmSeverity } from "../value-objects/alarm-severity.js";



@Injectable()
export class AlarmFactory{
    create(name: string, severity: string): Alarm {
        const alarmId = randomUUID(); // Generate a unique ID for the alarm
        const alarmSeverity = new AlartmSeverity(severity as AlartmSeverity['value']) // Create a new instance of AlartmSeverity with the provided severity value
        return new Alarm(alarmId, name, alarmSeverity); // Create a new instance of Alarm with the generated ID, provided name, and severity
    }

}