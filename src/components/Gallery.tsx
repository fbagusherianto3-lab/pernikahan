const photos = [
  {
    src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjt_T5tC6Hk3ElF9Pe1MFO0wqtOmXNFFYz1NuGxdadY4pbMGjCAA47pjbsCLpeE7UNq5TcaOkb98vU9nSueZ4qe4LFH-XCtts6HWAgCIDeuKSEoZsBI-7MldyYTe_D1IETn382cuiMuOKnMf112w2076-09Gdj_PxNXE2kdD5KQp7ASGfB2Justwd3FN0w/s4096/IMG_20250914_130256(1).jpg',
    alt: 'Gereja Santa Maria Palu',
  },
  {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=85&w=900',
    alt: 'Momen Anastasya dan Bagus 2',
  },
  {
    src: 'https://scontent.fupg6-1.fna.fbcdn.net/v/t39.30808-6/825329231_122201256704470040_6954944625356649844_n.jpg?stp=dst-jpg_tt6&cstp=mx520x960&ctp=s520x960&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=86c6b0&_nc_ohc=f1NxCq4rz2YQ7kNvwEnoxEQ&_nc_oc=AdrOHMcHT6GXQNKVW06qHKUROO-wO8GUL-rGAKpVGX6QOCsOVwsahMPldRlPyO6wHec&_nc_zt=23&_nc_ht=scontent.fupg6-1.fna&_nc_gid=LGQkO-9lFgYsXZzoyAzCyg&_nc_ss=7b3a8&oh=00_AQXVbIeGTHUGCDpjghqL_9IsSD8rcWKfD8TsEK08iiXGjg&oe=6B1816B1',
    alt: 'Momen Anastasya dan Bagus 3',
  },
];

export default function Gallery() {
  return (
    <section className="content-section gallery-section">
      <p className="eyebrow">Momen kami</p>
      <h2>Galeri Foto</h2>
      <div className="gallery-grid">
        {photos.map((photo) => (
          <figure className="gallery-item" key={photo.src}>
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <figcaption>{photo.alt}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
