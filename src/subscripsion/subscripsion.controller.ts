import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { SubscripsionService } from './subscripsion.service';
import { CreateSubscripsionDto } from './dto/create-subscripsion.dto';
import { UpdateSubscripsionDto } from './dto/update-subscripsion.dto';

@Controller('subscripsion')
export class SubscripsionController {
  constructor(private readonly subscripsionService: SubscripsionService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createSubscripsionDto: CreateSubscripsionDto) {
    const data = await this.subscripsionService.create(createSubscripsionDto);
    return {
      message: 'Subscription created successfully',
      data,
    };
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    const data = await this.subscripsionService.findAll();
    return {
      message: 'Subscriptions retrieved successfully',
      data,
    };
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id') id: string) {
    const data = await this.subscripsionService.findOne(id);
    return {
      message: 'Subscription retrieved successfully',
      data,
    };
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id') id: string,
    @Body() updateSubscripsionDto: UpdateSubscripsionDto,
  ) {
    const data = await this.subscripsionService.update(
      id,
      updateSubscripsionDto,
    );
    return {
      message: 'Subscription updated successfully',
      data,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id') id: string) {
    const data = await this.subscripsionService.remove(id);
    return {
      message: 'Subscription deleted successfully',
      data,
    };
  }

  @Patch(':id/toggle-auto-renew')
  @HttpCode(HttpStatus.OK)
  async toggleAutoRenew(
    @Param('id') id: string,
    @Body('autoRenew') autoRenew: boolean,
  ) {
    const data = await this.subscripsionService.toggleAutoRenew(id, autoRenew);
    return {
      message: `Auto-renew set to ${autoRenew} successfully`,
      data,
    };
  }

  @Post(':id/process-renewal')
  @HttpCode(HttpStatus.OK)
  async processRenewal(@Param('id') id: string) {
    const data = await this.subscripsionService.processRenewal(id);
    return {
      message: 'Subscription renewed successfully',
      data,
    };
  }
}
