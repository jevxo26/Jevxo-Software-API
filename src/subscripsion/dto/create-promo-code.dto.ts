import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreatePromoCodeDto {
  @IsString()
  code: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  discount: number;

  @IsString()
  @IsOptional()
  status?: string;
}
