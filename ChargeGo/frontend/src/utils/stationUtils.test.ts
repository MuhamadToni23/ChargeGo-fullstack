import { describe, expect, it } from 'vitest';
import { filterStations, formatAvailability, validateStationForm } from './stationUtils';

const valid = {
  name:'ChargeGo Sudirman', address:'Jl. Sudirman, Jakarta', latitude:-6.2, longitude:106.8,
  connectorType:'CCS2', powerKw:50, availablePorts:2, totalPorts:4, isAvailable:true,
};

describe('validateStationForm',()=>{
  it('menerima data charger yang valid',()=>{ expect(validateStationForm(valid)).toEqual([]); });
  it('menolak nama dan alamat terlalu pendek',()=>{
    const errors=validateStationForm({...valid,name:'x',address:'abc'});
    expect(errors).toContain('Nama charger minimal 3 karakter.');
    expect(errors).toContain('Alamat minimal 5 karakter.');
  });
  it('menolak port tersedia melebihi total port',()=>{
    expect(validateStationForm({...valid,availablePorts:5})).toContain('Jumlah port tersedia tidak valid.');
  });
});

describe('filterStations',()=>{
  const data=[
    {name:'ChargeGo Sudirman',address:'Jakarta',connectorType:'CCS2',isAvailable:true},
    {name:'EV Point Bandung',address:'Bandung',connectorType:'Type 2',isAvailable:false},
  ];
  it('mencari nama tanpa membedakan huruf besar kecil',()=>{expect(filterStations(data,'chargego')).toHaveLength(1);});
  it('menggabungkan filter konektor dan status',()=>{expect(filterStations(data,'','CCS2','available')).toHaveLength(1);});
  it('mengembalikan array kosong jika tidak cocok',()=>{expect(filterStations(data,'Surabaya')).toEqual([]);});
});

describe('formatAvailability',()=>{
  it('menampilkan tersedia untuk true',()=>{expect(formatAvailability(true)).toBe('Tersedia');});
  it('menampilkan penuh untuk false',()=>{expect(formatAvailability(false)).toBe('Penuh');});
  it('mengembalikan string',()=>{expect(typeof formatAvailability(true)).toBe('string');});
});
