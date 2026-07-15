import { PartialType } from '@nestjs/mapped-types';
import { CreateSubscripsionDto } from './create-subscripsion.dto';
import { IsString, IsOptional } from 'class-validator';

export class UpdateSubscripsionDto extends PartialType(CreateSubscripsionDto) {
  @IsString()
  @IsOptional()
  status?: string;
}
