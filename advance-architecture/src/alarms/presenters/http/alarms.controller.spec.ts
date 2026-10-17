import { Test, TestingModule } from '@nestjs/testing';
import { AlarmsController } from './alarms.controller.js';
import { AlarmsService } from '../../application/alarms.service.js';

describe('AlarmsController', () => {
  let controller: AlarmsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AlarmsController],
      providers: [AlarmsService],
    }).compile();

    controller = module.get<AlarmsController>(AlarmsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
