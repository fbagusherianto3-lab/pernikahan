import { useState, type FormEvent } from 'react';

export interface Guest {
  id: number;
  name: string;
  status: 'Hadir' | 'Tidak Hadir' | 'Masih Ragu';
}

interface TamuProps {
  guests: Guest[];
  onAddGuest: (name: string, status: Guest['status']) => void;
  onUpdateGuest: (id: number, name: string, status: Guest['status']) => void;
  onDeleteGuest: (id: number) => void;
}

const guestStatuses: Guest['status'][] = ['Hadir', 'Tidak Hadir', 'Masih Ragu'];

function isGuestStatus(value: string): value is Guest['status'] {
  return guestStatuses.some((guestStatus) => guestStatus === value);
}

const statusClasses: Record<Guest['status'], string> = {
  Hadir: 'guest-status--present',
  'Tidak Hadir': 'guest-status--absent',
  'Masih Ragu': 'guest-status--uncertain',
};

export default function Tamu({ guests, onAddGuest, onUpdateGuest, onDeleteGuest }: TamuProps) {
  const [activeForm, setActiveForm] = useState<'new' | number | null>(null);
  const [name, setName] = useState('');
  const [status, setStatus] = useState<Guest['status']>('Masih Ragu');
  const [formError, setFormError] = useState('');

  const closeForm = () => {
    setActiveForm(null);
    setName('');
    setStatus('Masih Ragu');
    setFormError('');
  };

  const toggleAddForm = () => {
    if (activeForm === 'new') {
      closeForm();
      return;
    }

    setActiveForm('new');
    setName('');
    setStatus('Masih Ragu');
    setFormError('');
  };

  const editGuest = (guest: Guest) => {
    setActiveForm(guest.id);
    setName(guest.name);
    setStatus(guest.status);
    setFormError('');
  };

  const submitGuest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim().replace(/\s+/g, ' ');

    if (!cleanName) {
      setFormError('Nama tamu tidak boleh kosong.');
      return;
    }

    if (activeForm === 'new') {
      onAddGuest(cleanName, status);
    } else if (activeForm !== null) {
      onUpdateGuest(activeForm, cleanName, status);
    }

    closeForm();
  };

  const deleteGuest = (guest: Guest) => {
    if (!window.confirm(`Hapus ${guest.name} dari daftar tamu?`)) return;
    onDeleteGuest(guest.id);
    if (activeForm === guest.id) closeForm();
  };

  return (
    <section id="tamu" className="content-section guest-section" aria-labelledby="guest-title">
      <p className="eyebrow">Kehadiran undangan</p>
      <h2 id="guest-title">Tamu Undangan</h2>
      <div className="guest-section-heading">
        <p className="section-intro">Daftar tamu undangan beserta status kehadiran</p>
        <button
          type="button"
          className="guest-add-button"
          aria-expanded={activeForm === 'new'}
          aria-controls="guest-form"
          onClick={toggleAddForm}
        >
          {activeForm === 'new' ? 'Tutup formulir' : '＋ Tambah tamu'}
        </button>
      </div>

      {activeForm !== null && (
        <form id="guest-form" className="guest-form" onSubmit={submitGuest}>
          <h3>{activeForm === 'new' ? 'Tambah Tamu' : 'Edit Tamu'}</h3>
          <div className="guest-form-fields">
            <label>
              Nama tamu
              <input
                className="form-control"
                value={name}
                onChange={(event) => {
                  setName(event.currentTarget.value);
                  setFormError('');
                }}
                placeholder="Masukkan nama tamu"
                autoFocus
              />
            </label>
            <label>
              Konfirmasi kehadiran
              <select
                className="form-control"
                value={status}
                onChange={(event) => {
                  const value = event.currentTarget.value;
                  if (isGuestStatus(value)) setStatus(value);
                }}
              >
                {guestStatuses.map((guestStatus) => (
                  <option key={guestStatus} value={guestStatus}>{guestStatus}</option>
                ))}
              </select>
            </label>
          </div>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <div className="guest-form-actions">
            <button type="submit" className="guest-add-button">
              {activeForm === 'new' ? 'Simpan tamu' : 'Simpan perubahan'}
            </button>
            <button type="button" className="guest-cancel-button" onClick={closeForm}>Batal</button>
          </div>
        </form>
      )}

      <div className="guest-list">
        {guests.map((guest, index) => (
          <article className="guest-card" key={guest.id}>
            <div className="guest-card-details">
              <div className="guest-identity">
                <span className="guest-avatar" aria-hidden="true">{index + 1}</span>
                <span className="guest-name">{guest.name}</span>
              </div>
              <span className={`guest-status ${statusClasses[guest.status]}`}>
                <span className="guest-status-dot" aria-hidden="true" />
                {guest.status}
              </span>
            </div>
            <div className="guest-actions">
              <button
                type="button"
                className="guest-action-button"
                aria-label={`Edit ${guest.name}`}
                onClick={() => editGuest(guest)}
              >
                Edit
              </button>
              <button
                type="button"
                className="guest-action-button guest-action-button--delete"
                aria-label={`Hapus ${guest.name}`}
                onClick={() => deleteGuest(guest)}
              >
                Hapus
              </button>
            </div>
          </article>
        ))}
        {guests.length === 0 && (
          <div className="guest-empty" role="status">
            <span className="guest-empty-flower" aria-hidden="true">❀</span>
            <p className="guest-empty-title">Belum ada tamu yang tersimpan</p>
            <p className="guest-empty-message">
              Gunakan tombol Tambah Tamu untuk mulai menyusun daftar undangan.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
