import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { Client } from './entities/client.entity';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,

  ) { }

  async create(createClientDto: CreateClientDto) {
    const client = this.clientRepository.create(createClientDto);
    return await this.clientRepository.save(client);
  }

  async findAll() {
    return await this.clientRepository.find({
      relations: {
        profile: true,
        billing: true,
        addresses: true,
        subscriptions: true,
        websites: true,
        supports: true,
        activities: true,
      },
    });
  }

  async findOne(id: string) {
    const client = await this.clientRepository.findOne({
      where: { id },
      relations: {
        profile: true,
        billing: true,
        addresses: true,
        subscriptions: true,
        websites: true,
        supports: true,
        activities: true,
      },
    });
    if (!client) {
      throw new NotFoundException(`Client with ID ${id} not found`);
    }
    return client;
  }

  async update(id: string, updateClientDto: UpdateClientDto) {
    const client = await this.findOne(id);
    this.clientRepository.merge(client, updateClientDto);
    return await this.clientRepository.save(client);
  }

  async remove(id: string) {
    const client = await this.findOne(id);
    return await this.clientRepository.remove(client);
  }
}
