import type { StationInput } from '../types';

export function validateStationForm(input: Partial<StationInput>): string[] {
  const errors: string[] = [];
  if (!input.name?.trim() || input.name.trim().length < 3) errors.push('Nama charger minimal 3 karakter.');
  if (!input.address?.trim() || input.address.trim().length < 5) errors.push('Alamat minimal 5 karakter.');
  if (!input.connectorType || !['CCS2', 'CHAdeMO', 'Type 2', 'GB/T'].includes(input.connectorType)) errors.push('Jenis konektor tidak valid.');
  if (typeof input.powerKw !== 'number' || input.powerKw <= 0) errors.push('Daya charger harus lebih dari 0 kW.');
  if (typeof input.totalPorts !== 'number' || input.totalPorts < 1) errors.push('Total port minimal 1.');
  if (typeof input.availablePorts !== 'number' || input.availablePorts < 0 ||
      (typeof input.totalPorts === 'number' && input.availablePorts > input.totalPorts)) errors.push('Jumlah port tersedia tidak valid.');
  if (typeof input.latitude !== 'number' || input.latitude < -90 || input.latitude > 90) errors.push('Latitude tidak valid.');
  if (typeof input.longitude !== 'number' || input.longitude < -180 || input.longitude > 180) errors.push('Longitude tidak valid.');
  return errors;
}

export function filterStations<T extends { name: string; address: string; connectorType: string; isAvailable: boolean }>(
  stations: T[], search: string, connectorType = 'all', availability = 'all',
): T[] {
  const term = search.trim().toLocaleLowerCase();
  return stations.filter((station) => {
    const matchesText = !term || `${station.name} ${station.address}`.toLocaleLowerCase().includes(term);
    const matchesConnector = connectorType === 'all' || station.connectorType === connectorType;
    const matchesAvailability = availability === 'all' ||
      (availability === 'available' ? station.isAvailable : !station.isAvailable);
    return matchesText && matchesConnector && matchesAvailability;
  });
}

export function formatAvailability(isAvailable: boolean): string {
  return isAvailable ? 'Tersedia' : 'Penuh';
}
