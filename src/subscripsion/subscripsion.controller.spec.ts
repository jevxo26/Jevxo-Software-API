import { Test, TestingModule } from '@nestjs/testing';
import { SubscripsionController } from './subscripsion.controller';
import { SubscripsionService } from './subscripsion.service';

describe('SubscripsionController', () => {
  let controller: SubscripsionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SubscripsionController],
      providers: [SubscripsionService],
    }).compile();

    controller = module.get<SubscripsionController>(SubscripsionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
