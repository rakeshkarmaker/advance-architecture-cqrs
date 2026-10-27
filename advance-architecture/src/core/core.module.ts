import { Module } from '@nestjs/common';
import { ApplicationBootstrapOptions } from '../common/interfaces/application-bootstrap-options.interface.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({})
export class CoreModule {
    static forRoot(options: ApplicationBootstrapOptions) {
        const imports =
            options.driver === 'orm' ? [
                // used hardcore connection option for simplicity, in prod conf or env variables should be used.
                TypeOrmModule.forRoot({
                    type: 'postgres',
                    host: 'localhost',
                    port: 5432,
                    username: 'your_username',
                    password: 'your_password',
                    database: 'your_database',
                    autoLoadEntities: true, // Automatically load entities for all registered modules. Between code first vs schema first approach, we are using code first approach here, so we need to load entities automatically.
                    entities: [__dirname + '/../**/*.entity{.ts,.js}'], // Specify the path to your entity files. This is necessary for TypeORM to find and load your entities. The path uses a glob pattern to match all .entity.ts and .entity.js files in the project.
                    synchronize: true, // Set to false in production
                })
            ] : [];
        
        
        return {
            module: CoreModule,
            imports: imports, // imports: imports, or simply imports, since the property and variable names are the same.
        }
    }
}
