import type { SyntheticEvent } from 'react';

const events = [
  {
    icon: '▣',
    title: 'Pemberkatan',
    detail: 'Selasa, 15 Juni 2027',
    time: '09.00 - 10.00 WIB',
    location: 'Gereja Santa Maria Palu',
    address: 'Palu, Sulawesi Tengah',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjt_T5tC6Hk3ElF9Pe1MFO0wqtOmXNFFYz1NuGxdadY4pbMGjCAA47pjbsCLpeE7UNq5TcaOkb98vU9nSueZ4qe4LFH-XCtts6HWAgCIDeuKSEoZsBI-7MldyYTe_D1IETn382cuiMuOKnMf112w2076-09Gdj_PxNXE2kdD5KQp7ASGfB2Justwd3FN0w/s4096/IMG_20250914_130256(1).jpg',
    mapUrl: 'https://www.google.com/maps?q=Gereja+Santa+Maria+Palu+Sulawesi+Tengah&output=embed',
  },
  {
    icon: '⌖',
    title: 'Resepsi',
    detail: 'Selasa, 15 Juni 2027',
    time: 'Setelah pemberkatan',
    location: 'Merri Glow',
    address: 'Jl. Maluku, Kota Palu, Sulawesi Tengah',
    image: 'https://elsindo.id/wp-content/uploads/2025/04/IMG-20250422-WA0012-e1745292431553.jpg',
    mapUrl: 'https://www.google.com/maps?q=Merri+Glow+Jl+Maluku+Kota+Palu&output=embed',
  },
];

function handleImageError(event: SyntheticEvent<HTMLImageElement>, title: string) {
  event.currentTarget.hidden = true;
  event.currentTarget.parentElement?.classList.add('event-card--no-photo');
  event.currentTarget.parentElement?.setAttribute('data-photo-label', `Foto ${title} belum tersedia`);
}

export default function EventDetails() {
  return (
    <section className="content-section event-section">
      <p className="eyebrow">Catat tanggalnya</p>
      <h2>Detail Acara</h2>
      <div className="event-grid">
        {events.map((event) => (
          <article className="event-card" key={event.title}>
            <div className="event-photo-wrap">
              <img
                className="event-photo"
                src={event.image}
                alt={`Foto ${event.location}`}
                loading="lazy"
                decoding="async"
                onError={(imageEvent) => handleImageError(imageEvent, event.location)}
              />
            </div>
            <span className="event-icon" aria-hidden="true">{event.icon}</span>
            <h3>{event.title}</h3>
            <p>{event.detail}</p>
            <p className="muted">{event.time}</p>
            <p className="event-location">{event.location}</p>
            <p className="muted">{event.address}</p>
          </article>
        ))}
      </div>
      <div className="maps-grid">
        {events.map((event) => (
          <div className="map-frame" key={`${event.title}-map`}>
            <h3>{event.location}</h3>
            <iframe
              title={`Peta lokasi ${event.location}`}
              src={event.mapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        ))}
      </div>
    </section>
  );
}