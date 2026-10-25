// This interface represents the options that can use to configure our application
export interface ApplicationBootstrapOptions {
    driver: 'orm' | 'in-memory'; // This property specifies the type of persistence driver to use. It can be either 'orm' for using an Object-Relational Mapping (ORM) tool or 'in-memory' for using an in-memory data store. This allows the application to switch between different persistence mechanisms based on the environment or configuration.
}