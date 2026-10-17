
import { Entity, PrimaryColumn, Column } from "typeorm";

// Represents the database table and will use typeorm to map the data from / to the database table. 
@Entity('alarms')
export class AlarmEntity {
    @PrimaryColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    severity: string;
}
