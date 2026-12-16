import Magnetic from './Magnetic.jsx';

export default function Hero() {
  return (
    <section className="hero container-xl" aria-labelledby="hero-title">
      <div className="hero-panel">
        <div className="hero-copy">
          <h1 id="hero-title">Everyday tech, without the clutter.</h1>
          <p>Headphones, watches, cameras and desk gear in one small, easy-to-browse catalogue.</p>
          <Magnetic>
            <a className="btn-hero" href="#catalog-title">Browse products</a>
          </Magnetic>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-tile t1"><img src="./products_images/headphones.avif" alt="" /></div>
          <div className="hero-tile t2"><img src="./products_images/fitness_watch.webp" alt="" /></div>
          <div className="hero-tile t3"><img src="./products_images/wireless_speaker_PNG28.png" alt="" /></div>
        </div>
      </div>
    </section>
  );
}
