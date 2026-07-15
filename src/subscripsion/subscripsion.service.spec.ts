import { Test, TestingModule } from '@nestjs/testing';
import { SubscripsionService } from './subscripsion.service';

describe('SubscripsionService', () => {
  let service: SubscripsionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SubscripsionService],
    }).compile();

    service = module.get<SubscripsionService>(SubscripsionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
