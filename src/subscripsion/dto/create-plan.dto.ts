import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreatePlanDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  duration: number;

  @IsNumber()
  price: number;

  @IsString()
  @IsOptional()
  status?: string;
}
