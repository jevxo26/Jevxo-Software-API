import {
  IsString,
  IsNumber,
  IsBoolean,
  IsOptional,
  IsDateString,
} from 'class-validator';

export class CreateSubscripsionDto {
  @IsString()
  clientId: string;

  @IsString()
  planId: string;

  @IsString()
  @IsOptional()
  couponId?: string;

  @IsString()
  @IsOptional()
  promoCodeId?: string;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsBoolean()
  @IsOptional()
  autoRenew?: boolean;
}
