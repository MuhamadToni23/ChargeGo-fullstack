import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Station, StationInput } from '../types';
import { validateStationForm } from '../utils/stationUtils';

const empty: StationInput = {
  name:'', address:'', latitude:-6.2088, longitude:106.8456, connectorType:'CCS2',
  powerKw:50, availablePorts:2, totalPorts:4, isAvailable:true, pricePerKwh:2500,
};
type Props = { initial?: Station | null; onClose:()=>void; onSave:(data:StationInput)=>Promise<void> };
export default function StationForm({ initial, onClose, onSave }:Props) {
  const [form,setForm] = useState<StationInput>(empty);
  const [errors,setErrors] = useState<string[]>([]);
  const [busy,setBusy] = useState(false);
  useEffect(()=>{ if(initial) setForm({
    name:initial.name,address:initial.address,latitude:initial.latitude,longitude:initial.longitude,
    connectorType:initial.connectorType,powerKw:initial.powerKw,availablePorts:initial.availablePorts,
    totalPorts:initial.totalPorts,isAvailable:initial.isAvailable,pricePerKwh:initial.pricePerKwh ?? undefined,
  }); },[initial]);
  function change<K extends keyof StationInput>(key:K,value:StationInput[K]) { setForm(prev=>({...prev,[key]:value})); }
  async function submit(e:React.FormEvent) {
    e.preventDefault(); const validation=validateStationForm(form); setErrors(validation);
    if(validation.length) return;
    setBusy(true); try { await onSave(form); } finally { setBusy(false); }
  }
  return <div className="modal-backdrop"><section className="station-modal">
    <button className="icon-button modal-close" onClick={onClose} aria-label="Tutup"><X size={19}/></button>
    <div className="eyebrow">DATA STASIUN</div><h2>{initial?'Edit charger':'Tambah charger baru'}</h2>
    <p className="muted">Lengkapi informasi lokasi dan spesifikasi pengisian.</p>
    <form className="station-form" onSubmit={submit}>
      <label>Nama stasiun<input value={form.name} onChange={e=>change('name',e.target.value)} placeholder="Contoh: ChargeGo Sudirman"/></label>
      <label className="wide">Alamat lengkap<input value={form.address} onChange={e=>change('address',e.target.value)} placeholder="Jalan, kota, area"/></label>
      <label>Latitude<input type="number" step="any" value={form.latitude} onChange={e=>change('latitude',Number(e.target.value))}/></label>
      <label>Longitude<input type="number" step="any" value={form.longitude} onChange={e=>change('longitude',Number(e.target.value))}/></label>
      <label>Jenis konektor<select value={form.connectorType} onChange={e=>change('connectorType',e.target.value)}>{['CCS2','CHAdeMO','Type 2','GB/T'].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Daya (kW)<input type="number" min="1" value={form.powerKw} onChange={e=>change('powerKw',Number(e.target.value))}/></label>
      <label>Port tersedia<input type="number" min="0" value={form.availablePorts} onChange={e=>change('availablePorts',Number(e.target.value))}/></label>
      <label>Total port<input type="number" min="1" value={form.totalPorts} onChange={e=>change('totalPorts',Number(e.target.value))}/></label>
      <label>Harga per kWh (Rp)<input type="number" min="0" value={form.pricePerKwh ?? ''} onChange={e=>change('pricePerKwh',e.target.value===''?undefined:Number(e.target.value))}/></label>
      <label className="toggle-field"><input type="checkbox" checked={form.isAvailable} onChange={e=>change('isAvailable',e.target.checked)}/> Stasiun tersedia</label>
      {errors.length>0 && <ul className="validation-list wide">{errors.map(e=><li key={e}>{e}</li>)}</ul>}
      <div className="form-footer wide"><button type="button" className="secondary-button" onClick={onClose}>Batal</button><button className="primary-button" disabled={busy}>{busy?'Menyimpan...':'Simpan data'}</button></div>
    </form>
  </section></div>;
}
