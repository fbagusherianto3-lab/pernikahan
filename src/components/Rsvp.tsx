import { useState, type FormEvent } from 'react';

const attendanceStatuses = ['Hadir', 'Tidak Hadir', 'Masih Ragu'] as const;
export type AttendanceStatus = (typeof attendanceStatuses)[number];

interface RsvpProps {
  onAttendanceChange: (name: string, status: AttendanceStatus) => void;
}

interface Comment {
  id: number;
  name: string;
  message: string;
  status: AttendanceStatus;
}

function isAttendanceStatus(value: string): value is AttendanceStatus {
  return attendanceStatuses.some((status) => status === value);
}

export default function Rsvp({ onAttendanceChange }: RsvpProps) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<AttendanceStatus>('Hadir');
  const [comments, setComments] = useState<Comment[]>([]);
  const [formError, setFormError] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanMessage) {
      setFormError('Nama dan ucapan tidak boleh kosong.');
      return;
    }

    onAttendanceChange(cleanName, status);
    setComments((current) => [
      { id: Date.now(), name: cleanName, message: cleanMessage, status },
      ...current,
    ]);
    setName('');
    setMessage('');
    setFormError('');
  };

  return (
    <section className="content-section rsvp-section" aria-labelledby="rsvp-title">
      <p className="eyebrow">Kehadiran Anda</p>
      <h2 id="rsvp-title">Doa & Ucapan</h2>
      <p className="section-intro">Berikan konfirmasi kehadiran serta doa restu Anda</p>
      <form className="rsvp-form" onSubmit={submit}>
        <div>
          <label htmlFor="guest-name">Nama</label>
          <input
            id="guest-name"
            className="form-control"
            value={name}
            onChange={(event) => {
              setName(event.currentTarget.value);
              setFormError('');
            }}
            placeholder="Nama Anda"
            required
          />
        </div>
        <div>
          <label htmlFor="attendance">Konfirmasi Kehadiran</label>
          <select
            id="attendance"
            className="form-control"
            value={status}
            onChange={(event) => {
              const value = event.currentTarget.value;
              if (isAttendanceStatus(value)) setStatus(value);
            }}
          >
            {attendanceStatuses.map((attendanceStatus) => (
              <option key={attendanceStatus} value={attendanceStatus}>{attendanceStatus}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="message">Ucapan & Doa</label>
          <textarea
            id="message"
            className="form-control"
            rows={4}
            value={message}
            onChange={(event) => {
              setMessage(event.currentTarget.value);
              setFormError('');
            }}
            placeholder="Tuliskan ucapan atau doa..."
            required
          />
        </div>
        {formError && <p className="form-error" role="alert">{formError}</p>}
        <button className="submit-button" type="submit">Kirim Ucapan</button>
      </form>
      <div className="comment-list" aria-live="polite">
        {comments.length === 0 ? (
          <p className="comment-empty">Belum ada doa dan ucapan.</p>
        ) : (
          comments.map((comment) => (
            <article className="comment-card" key={comment.id}>
              <div className="comment-header">
                <span className="comment-name">{comment.name}</span>
                <span className={`comment-status ${comment.status === 'Hadir' ? 'is-present' : ''}`}>{comment.status}</span>
              </div>
              <p>{comment.message}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
