export type User = { id: string; name: string; email: string };
export type Station = {
  id: string; name: string; address: string; latitude: number; longitude: number;
  connectorType: string; powerKw: number; availablePorts: number; totalPorts: number;
  isAvailable: boolean; pricePerKwh?: number | null;
};
export type StationInput = Omit<Station, 'id'>;
export type PaginatedStations = { data: Station[]; meta: { page: number; limit: number; total: number; totalPages: number } };
