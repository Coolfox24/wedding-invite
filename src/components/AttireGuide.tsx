import guestOutfits from '../assets/attire/guest-outfits.webp';
import weddingPartyOutfits from '../assets/attire/wedding-party-outfits.webp';

const weddingPalette = [
  { name: 'Sand beige', colour: '#e3d8c6' },
  { name: 'Sage', colour: '#a7b59a' },
  { name: 'Taupe', colour: '#b7a99a' },
  { name: 'Mocha', colour: '#a6877d' },
  { name: 'Dusty old rose', colour: '#b98282' },
  { name: 'Brown', colour: '#8b6f5a' },
  { name: 'Grey', colour: '#a7a7a7' },
  { name: 'Eucalyptus', colour: '#7d9b8c' },
  { name: 'Khaki', colour: '#b5ad8a' },
  { name: 'Olive green', colour: '#556b2f' },
];

export default function AttireGuide() {
  return (
    <section className="style-section section-shell" id="dress-code" aria-labelledby="attire-guide-title" data-scroll-reveal>
      <article className="attire-guide">
        <header className="attire-heading">
          <p className="eyebrow">Dressed for a day to remember</p>
          <h2 id="attire-guide-title">Attire Guide</h2>
          <p className="attire-welcome">We would love to see you in your best</p>
          <p className="dress-title">Formal Attire</p>
        </header>

        <div className="attire-party">
          <h3 className="attire-group-title">Wedding Party</h3>
          <div className="attire-recommendations">
            <div>
              <h4>Bridesmaids</h4>
              <p>Floor-length gowns in olive green.</p>
            </div>
            <div>
              <h4>Groomsmen</h4>
              <p>Formal beige suits with coordinating ties and dress shoes.</p>
            </div>
          </div>
          <figure className="attire-artwork attire-party-artwork">
            <img src={weddingPartyOutfits} width="700" height="700" loading="lazy" decoding="async"
              alt="Two bridesmaids in olive green floor-length gowns beside a groomsman in a beige suit and tie." />
          </figure>
        </div>

        <h3 className="attire-group-title attire-guests-title">Guests</h3>
        <div className="attire-recommendations">
          <div>
            <h4>Gentlemen</h4>
            <p>A formal suit, or a long-sleeved button-down shirt with tailored trousers and dress shoes. A blazer and tie complete the look.</p>
          </div>
          <div>
            <h4>Ladies</h4>
            <p>Floor-length, tea-length or cocktail dresses, or an elegant jumpsuit, in soft, earthy shades from our wedding palette.</p>
          </div>
        </div>

        <figure className="attire-artwork">
          <a href={guestOutfits} target="_blank" rel="noreferrer" aria-label="View wedding guest outfit examples at full size">
            <img src={guestOutfits} width="1200" height="800" loading="lazy" decoding="async"
              alt="Illustrated guests in sage, eucalyptus and dusty rose dresses, alongside taupe, sand beige and grey suits." />
          </a>
          <figcaption>A little inspiration for your look.</figcaption>
        </figure>

        <p className="olive-note"><span aria-hidden="true">✦</span> Please reserve olive green for our bridesmaids.</p>

        <div className="palette-card">
          <h3>Our Wedding Palette</h3>
          <p>We encourage you to complement our day with these colours.</p>
          <div className="swatches" role="group" aria-label="Our wedding colours">
            {weddingPalette.map(({ name, colour }) => <figure className="palette-swatch" key={name}>
              <span style={{ backgroundColor: colour }} aria-hidden="true" />
              <figcaption>{name}{name === 'Olive green' && <small>Bridesmaids</small>}</figcaption>
            </figure>)}
          </div>
        </div>
      </article>
    </section>
  );
}
