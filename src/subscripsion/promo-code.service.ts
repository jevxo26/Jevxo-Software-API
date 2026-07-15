import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PromoCode } from './entities/promo-code.entity';
import { CreatePromoCodeDto } from './dto/create-promo-code.dto';
import { UpdatePromoCodeDto } from './dto/update-promo-code.dto';

@Injectable()
export class PromoCodeService {
  constructor(
    @InjectRepository(PromoCode)
    private readonly promoCodeRepository: Repository<PromoCode>,
  ) {}

  async create(createPromoCodeDto: CreatePromoCodeDto) {
    const promoCode = this.promoCodeRepository.create(createPromoCodeDto);
    return await this.promoCodeRepository.save(promoCode);
  }

  async findAll() {
    return await this.promoCodeRepository.find();
  }

  async findOne(id: string) {
    const promoCode = await this.promoCodeRepository.findOne({ where: { id } });
    if (!promoCode) {
      throw new NotFoundException(`PromoCode with ID ${id} not found`);
    }
    return promoCode;
  }

  async update(id: string, updatePromoCodeDto: UpdatePromoCodeDto) {
    const promoCode = await this.promoCodeRepository.preload({
      id,
      ...updatePromoCodeDto,
    });
    if (!promoCode) {
      throw new NotFoundException(`PromoCode with ID ${id} not found`);
    }
    return await this.promoCodeRepository.save(promoCode);
  }

  async remove(id: string) {
    const promoCode = await this.findOne(id);
    return await this.promoCodeRepository.remove(promoCode);
  }
}
