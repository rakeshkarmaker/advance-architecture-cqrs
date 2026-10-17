//  What does value object mean in DDD?
//  In Domain-Driven Design (DDD), a value object is a small, immutable object that represents a descriptive aspect of the domain with no conceptual identity. Value objects are used to describe certain characteristics or attributes of entities in the domain model. They are defined by their properties and do not have a unique identifier like entities do.
//  Two value objects are considered equal when they have the same value, but not necessarily the save object. Value objects are often used to encapsulate and validate data, ensuring that the data adheres to certain rules or constraints. They can also be used to provide a more expressive and meaningful representation of the domain concepts, making the code more readable and maintainable.


export class AlartmSeverity {
    constructor(readonly value: 'critical' | 'high' | 'medium' | 'low') { }

    equals(severity: AlartmSeverity) {
        return this.value === severity.value;
    }
}