import { IsString, IsNumber, IsOptional, IsDateString } from 'class-validator';

export class CreateCouponDto {
  @IsString()
  code: string;

  @IsString()
  discountType: string;

  @IsNumber()
  discountValue: number;

  @IsDateString()
  @IsOptional()
  expiryDate?: Date;

  @IsString()
  @IsOptional()
  status?: string;
}
