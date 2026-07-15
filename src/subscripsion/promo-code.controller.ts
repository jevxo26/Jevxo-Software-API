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
import { PromoCodeService } from './promo-code.service';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';
import { UpdatePromoCodeDto } from './dto/update-promo-code.dto';

@Controller('promo-code')
export class PromoCodeController {
  constructor(private readonly promoCodeService: PromoCodeService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createPromoCodeDto: CreatePromoCodeDto) {
    const data = await this.promoCodeService.create(createPromoCodeDto);
    return {
      message: 'PromoCode created successfully',
      data,
    };
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    const data = await this.promoCodeService.findAll();
    return {
      message: 'PromoCodes retrieved successfully',
      data,
    };
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id') id: string) {
    const data = await this.promoCodeService.findOne(id);
    return {
      message: 'PromoCode retrieved successfully',
      data,
    };
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id') id: string,
    @Body() updatePromoCodeDto: UpdatePromoCodeDto,
  ) {
    const data = await this.promoCodeService.update(id, updatePromoCodeDto);
    return {
      message: 'PromoCode updated successfully',
      data,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id') id: string) {
    const data = await this.promoCodeService.remove(id);
    return {
      message: 'PromoCode deleted successfully',
      data,
    };
  }
}
