import { useState } from 'react';
import { ArrowRight, LockKeyhole, Mail, UserRound, X } from 'lucide-react';
import { authApi, tokenStore } from '../services/api';
import type { User } from '../types';

type Props = { onClose: () => void; onSuccess: (user: User) => void };
export default function AuthPanel({ onClose, onSuccess }: Props) {
  const [mode, setMode] = useState<'login'|'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      if (mode === 'register') await authApi.register({ name, email, password });
      const result = await authApi.login({ email, password });
      tokenStore.set(result.accessToken);
      onSuccess(result.user);
    } catch (err) { setError(err instanceof Error ? err.message : 'Terjadi kesalahan'); }
    finally { setBusy(false); }
  }

  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="auth-modal">
      <button className="icon-button modal-close" onClick={onClose} aria-label="Tutup"><X size={19}/></button>
      <div className="eyebrow">CHARGEGO ACCOUNT</div>
      <h2>{mode === 'login' ? 'Selamat datang kembali' : 'Mulai perjalanan listrikmu'}</h2>
      <p className="muted">Masuk untuk mengelola stasiun pengisian favoritmu.</p>
      <div className="auth-tabs">
        <button className={mode==='login'?'active':''} onClick={()=>setMode('login')}>Masuk</button>
        <button className={mode==='register'?'active':''} onClick={()=>setMode('register')}>Daftar</button>
      </div>
      <form onSubmit={submit} className="auth-form">
        {mode==='register' && <label><span>Nama lengkap</span><div className="field"><UserRound size={17}/><input value={name} onChange={e=>setName(e.target.value)} placeholder="Nama kamu" required minLength={2}/></div></label>}
        <label><span>Email</span><div className="field"><Mail size={17}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="nama@email.com" required/></div></label>
        <label><span>Password</span><div className="field"><LockKeyhole size={17}/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Minimal 8 karakter" minLength={8} required/></div></label>
        {error && <p className="form-error">{error}</p>}
        <button className="primary-button full" disabled={busy}>{busy?'Memproses...':mode==='login'?'Masuk ke ChargeGo':'Buat akun'} <ArrowRight size={17}/></button>
      </form>
      <p className="tiny-note">Dengan melanjutkan, kamu menyetujui ketentuan penggunaan ChargeGo.</p>
    </section>
  </div>;
}
