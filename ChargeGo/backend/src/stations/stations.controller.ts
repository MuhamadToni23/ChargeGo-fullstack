import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateStationDto } from './dto/create-station.dto';
import { UpdateStationDto } from './dto/update-station.dto';
import { StationsService } from './stations.service';

@UseGuards(JwtAuthGuard)
@Controller('stations')
export class StationsController {
  constructor(private readonly stationsService: StationsService) {}
  @Post() create(@Body() dto: CreateStationDto) { return this.stationsService.create(dto); }
  @Get() findAll(@Query() query: any) { return this.stationsService.findAll(query); }
  @Get(':id') findOne(@Param('id') id: string) { return this.stationsService.findOne(id); }
  @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateStationDto) {
    return this.stationsService.update(id, dto);
  }
  @Delete(':id') remove(@Param('id') id: string) { return this.stationsService.remove(id); }
}
