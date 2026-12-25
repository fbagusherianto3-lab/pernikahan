import { useRef, useState } from 'react';
import Couple from './components/Couple.tsx';
import Countdown from './components/Countdown.tsx';
import EventDetails from './components/EventDetails';
import Gallery from './components/Gallery';
import Rsvp, { type AttendanceStatus } from './components/Rsvp.tsx';
import Tamu, { type Guest } from './components/Tamu.tsx';
import FooterSection from './components/FooterSection';

const weddingDate = '2027-06-15T09:00:00';

function normalizeGuestName(name: string) {
  return name.trim().replace(/\s+/g, ' ').toLocaleLowerCase('id-ID');
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guestList, setGuestList] = useState<Guest[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const nextGuestId = useRef(1);

  const handleAttendanceChange = (name: string, status: AttendanceStatus) => {
    const normalizedName = normalizeGuestName(name);
    const guestId = nextGuestId.current++;

    setGuestList((current) => {
      const existingGuest = current.find(
        (guest) => normalizeGuestName(guest.name) === normalizedName,
      );

      if (existingGuest) {
        return current.map((guest) => (
          guest.id === existingGuest.id ? { ...guest, name, status } : guest
        ));
      }

      return [...current, { id: guestId, name, status }];
    });
  };

  const handleAddGuest = (name: string, status: Guest['status']) => {
    const id = nextGuestId.current++;
    setGuestList((current) => [...current, { id, name, status }]);
  };

  const handleUpdateGuest = (id: number, name: string, status: Guest['status']) => {
    setGuestList((current) => current.map((guest) => (
      guest.id === id ? { ...guest, name, status } : guest
    )));
  };

  const handleDeleteGuest = (id: number) => {
    setGuestList((current) => current.filter((guest) => guest.id !== id));
  };

  const handleOpenInvitation = () => {
    setIsOpen(true);
    document.getElementById('couple')?.scrollIntoView({ behavior: 'smooth' });
    audioRef.current?.play().catch(() => setIsPlaying(false));
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  };

  return (
    <main className="site-main">
      <audio ref={audioRef} loop preload="auto" onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)}>
        <source src="/audio/wedding-music.mp3" type="audio/mpeg" />
        <source src="https://www.bensound.com/bensound-music/bensound-tenderness.mp3" type="audio/mpeg" />
      </audio>

      <div className="opening-screen">
        <div className="opening-photo" aria-hidden="true"></div>
        <div className="opening-shade" aria-hidden="true"></div>
        <header className="opening-nav">
          <a href="#home" className="nav-logo">Anastasya clara virzinia<span>&</span>FX.Bagus herianto</a>
          <nav aria-label="Navigasi undangan">
            <a href="#home">HOME</a>
            <a href="#couple">MEMPELAI</a>
            <a href="#event">UNDANGAN</a>
            <a href="#event">LOKASI</a>
            <a href="#gallery">GALERI</a>
            <a href="#rsvp">DOA & UCAPAN</a>
            <a href="#tamu">TAMU</a>
          </nav>
          <button onClick={handleOpenInvitation} className="nav-open-button">Buka Undangan</button>
        </header>
        <div className="opening-content" id="home">
          <div className="floral-emblem" aria-hidden="true">❀</div>
          <p className="opening-kicker">The Wedding Of</p>
          <h1 className="opening-title">Anastasya Clara Virzinia <i>&</i> FX. Bagus Herianto</h1>
          <p className="opening-date">SELASA, 15 JUNI 2027</p>
          <Countdown targetDate={weddingDate} compact />
          <button onClick={handleOpenInvitation} className="opening-button">
            Lihat Undangan
          </button>
        </div>
        <span className="floral-corner floral-corner--top-left" aria-hidden="true">✿</span>
        <span className="floral-corner floral-corner--top-right" aria-hidden="true">✿</span>
        <span className="floral-corner floral-corner--bottom-left" aria-hidden="true">✿</span>
        <span className="floral-corner floral-corner--bottom-right" aria-hidden="true">✿</span>
        <p className="opening-scroll-hint">SCROLL TO EXPLORE <span>↓</span></p>
      </div>

      {isOpen && (
        <button
          onClick={toggleMusic}
          className={`music-toggle ${isPlaying ? 'is-playing' : ''}`}
          aria-label="Toggle Music"
        >
          {isPlaying ? (
            <span aria-hidden="true">♪</span>
          ) : (
            <span aria-hidden="true">×</span>
          )}
        </button>
      )}

      <div>
        <div id="couple"><Couple /></div>
        <Countdown targetDate={weddingDate} />
        <div id="event"><EventDetails /></div>
        <div id="gallery"><Gallery /></div>
        <div id="rsvp"><Rsvp onAttendanceChange={handleAttendanceChange} /></div>
        <Tamu
          guests={guestList}
          onAddGuest={handleAddGuest}
          onUpdateGuest={handleUpdateGuest}
          onDeleteGuest={handleDeleteGuest}
        />
        <FooterSection />
      </div>
    </main>
  );
}