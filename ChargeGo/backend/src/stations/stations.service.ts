import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStationDto } from './dto/create-station.dto';
import { UpdateStationDto } from './dto/update-station.dto';

@Injectable()
export class StationsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateStationDto) {
    if (dto.availablePorts > dto.totalPorts) {
      throw new BadRequestException('Port tersedia tidak boleh melebihi total port');
    }
    return this.prisma.chargerStation.create({ data: dto });
  }

  async findAll(query: any = {}) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));
    const where: any = {};
    if (query.search) {
      where.OR = [
        { name: { contains: String(query.search), mode: 'insensitive' } },
        { address: { contains: String(query.search), mode: 'insensitive' } },
      ];
    }
    if (query.connectorType) where.connectorType = String(query.connectorType);
    if (query.availability === 'available') where.isAvailable = true;
    if (query.availability === 'unavailable') where.isAvailable = false;
    const [data, total] = await this.prisma.$transaction([
      this.prisma.chargerStation.findMany({
        where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: limit,
      }),
      this.prisma.chargerStation.count({ where }),
    ]);
    return { data, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  }

  async findOne(id: string) {
    const station = await this.prisma.chargerStation.findUnique({ where: { id } });
    if (!station) throw new NotFoundException('Stasiun charger tidak ditemukan');
    return station;
  }

  async update(id: string, dto: UpdateStationDto) {
    await this.findOne(id);
    if (dto.availablePorts !== undefined && dto.totalPorts !== undefined &&
        dto.availablePorts > dto.totalPorts) {
      throw new BadRequestException('Port tersedia tidak boleh melebihi total port');
    }
    return this.prisma.chargerStation.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.chargerStation.delete({ where: { id } });
    return { message: 'Stasiun charger berhasil dihapus' };
  }
}
