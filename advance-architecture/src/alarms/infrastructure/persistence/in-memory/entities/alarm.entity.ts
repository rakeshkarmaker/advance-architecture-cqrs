

// Represents the database table and will use in memory to map the data from / to the database table. 
export class AlarmEntity { //No typeorm entity decorator is used because we are not using typeorm here.
    id: string;

    name: string;

    severity: string;
}
