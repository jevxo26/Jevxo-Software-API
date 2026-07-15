import {
  IsString,
  IsOptional,
  IsUUID,
  IsUrl,
  IsNumber,
  IsEnum,
  ValidateNested,
  IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';

class WebsiteHostingDto {
  @IsString()
  @IsOptional()
  server?: string;

  @IsString()
  @IsOptional()
  storage?: string;

  @IsString()
  @IsOptional()
  bandwidth?: string;

  @IsString()
  @IsOptional()
  status?: string;
}

class WebsiteDomainDto {
  @IsString()
  domainName: string;

  @IsString()
  @IsOptional()
  registrar?: string;

  @IsDateString()
  @IsOptional()
  expiryDate?: Date;

  @IsString()
  @IsOptional()
  status?: string;
}

class WebsiteSSLDto {
  @IsString()
  @IsOptional()
  provider?: string;

  @IsDateString()
  @IsOptional()
  issueDate?: Date;

  @IsDateString()
  @IsOptional()
  expiryDate?: Date;

  @IsString()
  @IsOptional()
  status?: string;
}

class WebsitePerformanceDto {
  @IsNumber()
  @IsOptional()
  speedScore?: number;

  @IsNumber()
  @IsOptional()
  seoScore?: number;

  @IsNumber()
  @IsOptional()
  securityScore?: number;

  @IsNumber()
  @IsOptional()
  uptime?: number;
}

export class CreateWebsiteDto {
  @IsUUID()
  clientId: string;

  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  domain?: string;

  @IsString()
  @IsOptional()
  subdomain?: string;

  @IsString()
  @IsOptional()
  type?: string;

  @IsString()
  @IsOptional()
  status?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => WebsiteHostingDto)
  hosting?: WebsiteHostingDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => WebsiteDomainDto)
  websiteDomain?: WebsiteDomainDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => WebsiteSSLDto)
  ssl?: WebsiteSSLDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => WebsitePerformanceDto)
  performance?: WebsitePerformanceDto;
}
