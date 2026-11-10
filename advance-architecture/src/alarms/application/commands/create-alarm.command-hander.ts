// This handler will contain the command handler for this coresponding command. It will be responsible for executing the command and returning the result.

import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { CreateAlarmCommand } from "./create-alarm.command.js";
import { Logger } from "@nestjs/common/services/index.js";
import { AlarmRepository } from "../ports/alarm.repository.js";
import { AlarmFactory } from "../../domain/factories/alarm.factory.js";

// Here, we define the CreateAlarmCommandHandler class, which implements the ICommandHandler interface for handling the CreateAlarmCommand. The @CommandHandler decorator is used to associate this handler with the CreateAlarmCommand. The execute method is where the actual logic for processing the command will be implemented. In this case, it logs the command details for debugging purposes.
@CommandHandler(CreateAlarmCommand)
export class CreateAlarmCommandHandler implements ICommandHandler<CreateAlarmCommand>{
    private readonly logger = new Logger(CreateAlarmCommandHandler.name); // Logger instance for logging messages related to the command handler.

    // New alarm model and save it to database
    constructor(
        private readonly alarmRepository: AlarmRepository, // Repository for interacting with the alarm data storage.
        private readonly alarmFactory: AlarmFactory, // Factory for creating new alarm instances.
    ) {    }
    

    async execute(command: CreateAlarmCommand) {
        this.logger.debug(`Executing CreateAlarmCommand with name: ${command.name} and severity: ${command.severity}`);
        this.logger.debug(`Processing "CreateAlarmCommand": ${JSON.stringify(command)}`);
        
        // Create a new alarm using the factory and save it to the repository.
        const alarm = this.alarmFactory.create(command.name, command.severity); // Create a new alarm instance using the factory with the provided name and severity.
        return this.alarmRepository.save(alarm); // Save the newly created alarm to the repository and return the result.
    }
}