import { MapPin, Zap, PlugZap, Pencil, Trash2, Navigation } from 'lucide-react';
import type { Station } from '../types';
import { formatAvailability } from '../utils/stationUtils';

type Props = { station: Station; onEdit: (station: Station) => void; onDelete: (station: Station) => void };
export default function StationCard({ station, onEdit, onDelete }: Props) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${station.latitude},${station.longitude}`;
  return <article className="station-card">
    <div className="station-visual">
      <img loading="lazy" src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=720&q=75" alt="Mobil listrik sedang mengisi daya"/>
      <span className={`availability ${station.isAvailable?'available':'busy'}`}><i/> {formatAvailability(station.isAvailable)}</span>
      <span className="power-tag"><Zap size={13}/> {station.powerKw} kW</span>
    </div>
    <div className="station-content">
      <div className="station-topline"><span className="connector-label"><PlugZap size={14}/>{station.connectorType}</span><span className="port-count">{station.availablePorts}/{station.totalPorts} port</span></div>
      <h3>{station.name}</h3>
      <p className="station-address"><MapPin size={15}/>{station.address}</p>
      <div className="station-bottom">
        <div><span className="price-label">Harga / kWh</span><strong>{station.pricePerKwh ? `Rp${station.pricePerKwh.toLocaleString('id-ID')}` : 'Hubungi lokasi'}</strong></div>
        <div className="card-actions">
          <a className="map-link" href={mapsUrl} target="_blank" rel="noreferrer" aria-label="Buka peta"><Navigation size={16}/></a>
          <button className="icon-button" onClick={()=>onEdit(station)} aria-label="Edit charger"><Pencil size={16}/></button>
          <button className="icon-button danger" onClick={()=>onDelete(station)} aria-label="Hapus charger"><Trash2 size={16}/></button>
        </div>
      </div>
    </div>
  </article>;
}
