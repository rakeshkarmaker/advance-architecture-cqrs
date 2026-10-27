// This interface represents the options that can use to configure our application
export interface ApplicationBootstrapOptions {
    driver: 'orm' | 'in-memory'; // This property specifies the type of persistence driver to use. It can be either 'orm' for using an Object-Relational Mapping (ORM) tool or 'in-memory' for using an in-memory data store. This allows the application to switch between different persistence mechanisms based on the environment or configuration.
}

// Note: Use of interface is deleberate here, its ideal for defining shape of object that a class can implement. Inteface only exists at compile time and is removed during transpilation, so it does not have any runtime impact.