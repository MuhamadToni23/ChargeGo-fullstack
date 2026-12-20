import { Type } from 'class-transformer';
import { IsBoolean, IsIn, IsNumber, IsOptional, IsString, Max, Min, MinLength } from 'class-validator';

export class CreateStationDto {
  @IsString() @MinLength(3)
  name: string;

  @IsString() @MinLength(5)
  address: string;

  @Type(() => Number) @IsNumber() @Min(-90) @Max(90)
  latitude: number;

  @Type(() => Number) @IsNumber() @Min(-180) @Max(180)
  longitude: number;

  @IsString() @IsIn(['CCS2', 'CHAdeMO', 'Type 2', 'GB/T'])
  connectorType: string;

  @Type(() => Number) @IsNumber() @Min(1) @Max(500)
  powerKw: number;

  @Type(() => Number) @IsNumber() @Min(0)
  availablePorts: number;

  @Type(() => Number) @IsNumber() @Min(1)
  totalPorts: number;

  @IsOptional() @IsBoolean()
  isAvailable?: boolean;

  @IsOptional() @Type(() => Number) @IsNumber() @Min(0)
  pricePerKwh?: number;
}
