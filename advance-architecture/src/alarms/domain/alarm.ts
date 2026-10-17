// This class will represent the Alarm entity in the domain layer of the application. It will contain the properties and methods that define the behavior of an alarm.
// Represents domain model in short
import { AlartmSeverity } from './value-objects/alarm-severity.js';

export class Alarm {
    constructor(
        public id: string,
        public name: string,
        public severity: AlartmSeverity,
    ){}
}
