import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, BatteryCharging, CheckCircle2, ChevronLeft, ChevronRight, Filter, LocateFixed, LogOut, Plus, Search, ShieldCheck, SlidersHorizontal, Zap } from 'lucide-react';
import Brand from './components/Brand';
import AuthPanel from './components/AuthPanel';
import StationCard from './components/StationCard';
import StationForm from './components/StationForm';
import { authApi, stationApi, tokenStore } from './services/api';
import { useDebouncedValue } from './hooks/useDebouncedValue';
import { filterStations } from './utils/stationUtils';
import type { Station, StationInput, User } from './types';

const PAGE_SIZE=6;
export default function App() {
  const [user,setUser]=useState<User|null>(null);
  const [showAuth,setShowAuth]=useState(false);
  const [stations,setStations]=useState<Station[]>([]);
  const [search,setSearch]=useState('');
  const [connector,setConnector]=useState('all');
  const [availability,setAvailability]=useState('all');
  const [page,setPage]=useState(1);
  const [showForm,setShowForm]=useState(false);
  const [editing,setEditing]=useState<Station|null>(null);
  const [loading,setLoading]=useState(false);
  const [notice,setNotice]=useState('');
  const debouncedSearch=useDebouncedValue(search,350);

  const loadStations=useCallback(async()=>{
    if(!tokenStore.get()){setStations([]);return;}
    setLoading(true);
    try {
      const params=new URLSearchParams({limit:'100',search:debouncedSearch});
      const result=await stationApi.list(params);
      setStations(result.data);
    } catch(err) { setNotice(err instanceof Error?err.message:'Gagal memuat data'); }
    finally {setLoading(false);}
  },[debouncedSearch]);

  useEffect(()=>{ if(tokenStore.get()) loadStations(); },[loadStations]);
  const filtered=useMemo(()=>filterStations(stations, '', connector, availability),[stations,connector,availability]);
  const totalPages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE));
  const visible=useMemo(()=>filtered.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE),[filtered,page]);
  useEffect(()=>setPage(1),[debouncedSearch,connector,availability]);

  async function saveStation(data:StationInput) {
    try {
      if(editing) await stationApi.update(editing.id,data); else await stationApi.create(data);
      setShowForm(false);setEditing(null);setNotice('Data charger berhasil disimpan.');await loadStations();
    } catch(err) {setNotice(err instanceof Error?err.message:'Gagal menyimpan data');}
  }
  async function deleteStation(station:Station) {
    if(!window.confirm(`Hapus ${station.name}?`))return;
    try {await stationApi.remove(station.id);setNotice('Stasiun berhasil dihapus.');await loadStations();}
    catch(err){setNotice(err instanceof Error?err.message:'Gagal menghapus data');}
  }
  function logout(){tokenStore.clear();setUser(null);setStations([]);setNotice('Kamu sudah keluar.');}
  function loginSuccess(next:User){setUser(next);setShowAuth(false);setNotice(`Selamat datang, ${next.name}!`);}

  return <div className="app-shell">
    <header className="topbar"><div className="topbar-inner"><Brand/><nav><a href="#stations">Temukan charger</a><a href="#how">Cara kerja</a></nav><div className="top-actions">{user?<><span className="user-greeting">Hai, {user.name.split(' ')[0]}</span><button className="outline-button" onClick={logout}><LogOut size={15}/> Keluar</button></>:<button className="outline-button" onClick={()=>setShowAuth(true)}>Masuk / Daftar</button>}<button className="primary-button nav-cta" onClick={()=>user?(setEditing(null),setShowForm(true)):setShowAuth(true)}><Plus size={16}/> Tambah lokasi</button></div></div></header>
    <main>
      <section className="hero">
        <div className="hero-grid"><div className="hero-copy"><div className="eyebrow light"><span className="live-dot"/> ELECTRIC MOBILITY, MADE SIMPLE</div>
          <h1>Isi daya lebih mudah.<br/><em>Jalan lebih jauh.</em></h1>
          <p>Temukan stasiun pengisian mobil listrik di sekitarmu. Cek jenis konektor, daya, dan ketersediaan port sebelum berangkat.</p>
          <div className="hero-buttons"><a href="#stations" className="primary-button">Jelajahi charger <ArrowUpRight size={17}/></a><a href="#how" className="text-link">Pelajari cara kerja <span>→</span></a></div>
          <div className="hero-proof"><span><ShieldCheck size={16}/> Informasi lebih praktis</span><span><CheckCircle2 size={16}/> Detail ketersediaan</span></div>
        </div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-glow"/><div className="charge-illustration"><BatteryCharging size={118} strokeWidth={1.1}/><span className="bolt"><Zap size={30} fill="currentColor"/></span></div><div className="floating-card float-top"><span className="float-icon"><LocateFixed size={17}/></span><div><b>Lokasi terdekat</b><small>Temukan titik pengisian</small></div></div><div className="floating-card float-bottom"><span className="signal"><i/><i/><i/></span><div><b>Live availability</b><small>Cek port sebelum tiba</small></div></div></div></div>
        <div className="hero-stat-row"><div><b>01</b><span>Cari lokasi</span></div><div><b>02</b><span>Pilih konektor</span></div><div><b>03</b><span>Lanjut berkendara</span></div></div>
      </section>
      <section className="feature-strip" id="how"><div className="feature"><span><LocateFixed/></span><div><b>Lokasi lebih jelas</b><small>Alamat dan koordinat stasiun</small></div></div><div className="feature"><span><PlugZapIcon/></span><div><b>Jenis konektor</b><small>CCS2, CHAdeMO, Type 2, GB/T</small></div></div><div className="feature"><span><BatteryCharging/></span><div><b>Status ketersediaan</b><small>Jumlah port yang tersedia</small></div></div></section>
      <section className="stations-section" id="stations"><div className="section-heading"><div><div className="eyebrow">CHARGING POINTS</div><h2>Temukan stasiun charger</h2><p>Jelajahi lokasi dan pilih pengisian yang sesuai dengan kendaraanmu.</p></div><div className="station-count"><span className="count-icon"><Zap size={18}/></span><div><b>{stations.length}</b><small>lokasi tersimpan</small></div></div></div>
        {!user && <div className="login-hint"><ShieldCheck size={19}/><span>Masuk untuk melihat data stasiun dan mengelola lokasi charger.</span><button onClick={()=>setShowAuth(true)}>Masuk sekarang <ArrowUpRight size={15}/></button></div>}
        <div className="filter-bar"><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari nama stasiun atau lokasi..."/></div><div className="filter-select"><SlidersHorizontal size={16}/><select value={connector} onChange={e=>setConnector(e.target.value)}><option value="all">Semua konektor</option><option>CCS2</option><option>CHAdeMO</option><option>Type 2</option><option>GB/T</option></select></div><div className="filter-select"><Filter size={16}/><select value={availability} onChange={e=>setAvailability(e.target.value)}><option value="all">Semua status</option><option value="available">Tersedia</option><option value="unavailable">Penuh</option></select></div></div>
        {notice && <div className="notice" role="status">{notice}<button onClick={()=>setNotice('')}>×</button></div>}
        {loading?<div className="empty-state">Memuat data stasiun...</div>:!user?<div className="empty-state"><div className="empty-icon"><BatteryCharging size={30}/></div><h3>Data charger menunggumu</h3><p>Login terlebih dahulu untuk mengakses daftar stasiun ChargeGo.</p><button className="primary-button" onClick={()=>setShowAuth(true)}>Masuk untuk melihat</button></div>:visible.length===0?<div className="empty-state"><div className="empty-icon"><Search size={28}/></div><h3>Belum ada stasiun ditemukan</h3><p>Ubah kata kunci atau tambahkan lokasi charger baru.</p><button className="primary-button" onClick={()=>{setEditing(null);setShowForm(true)}}><Plus size={16}/> Tambah lokasi pertama</button></div>:<>
          <div className="results-line"><span>Menampilkan <b>{visible.length}</b> dari <b>{filtered.length}</b> lokasi</span><span>Diurutkan berdasarkan terbaru</span></div>
          <div className="station-grid">{visible.map(station=><StationCard key={station.id} station={station} onEdit={s=>{setEditing(s);setShowForm(true)}} onDelete={deleteStation}/>)}</div>
          {totalPages>1&&<div className="pagination"><button disabled={page===1} onClick={()=>setPage(p=>p-1)}><ChevronLeft size={17}/></button><span>Halaman <b>{page}</b> dari {totalPages}</span><button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)}><ChevronRight size={17}/></button></div>}
        </>}
      </section>
      <section className="bottom-banner"><div className="banner-icon"><Zap size={28} fill="currentColor"/></div><div><div className="eyebrow light">MOVE FORWARD</div><h2>Perjalanan listrik dimulai dari sini.</h2><p>Charge smart. Drive further. Make every journey count.</p></div><a href="#stations" className="banner-link">Mulai jelajahi <ArrowUpRight size={18}/></a></section>
    </main>
    <footer><Brand/><span>© 2026 ChargeGo. Driving a cleaner tomorrow.</span><a href="#stations">Kembali ke atas ↑</a></footer>
    {showAuth&&<AuthPanel onClose={()=>setShowAuth(false)} onSuccess={loginSuccess}/>}
    {showForm&&<StationForm initial={editing} onClose={()=>{setShowForm(false);setEditing(null)}} onSave={saveStation}/>}
  </div>;
}
function PlugZapIcon(){return <span className="mini-plug"><Zap size={19}/></span>}
