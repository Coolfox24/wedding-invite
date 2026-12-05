import walkingTogether from '../assets/photos/walking-together.jpg';
import { loveStoryChapters } from '../content/love-story';

export default function OurStory() {
  return (
    <section className="story-section section-shell" id="story" aria-labelledby="story-heading" data-scroll-reveal>
      <div className="story-intro">
        <figure className="story-art">
          <div className="story-art-frame">
            <img src={walkingTogether} alt="Matt and Sarah smiling at each other as they walk hand in hand through the forest" width={1280} height={855} loading="lazy" decoding="async" />
          </div>
          <figcaption className="art-caption">Our next chapter, together</figcaption>
        </figure>
        <div className="story-copy">
          <p className="eyebrow">From a simple swipe to forever</p>
          <h2 id="story-heading">Our Love Story</h2>
          <p>One dating-app match. A first message. And a connection that made the distance between Canberra and Sydney feel a little smaller.</p>
          <p>Music, movies, board games and a shared love of a good JB Hi-Fi wander soon became part of our story. So did long drives, family introductions, a few adventures and one very important question.</p>
          <p>Now, with grateful hearts, we’re getting ready for our favourite chapter yet: a lifetime together.</p>
          <span className="story-flourish" aria-hidden="true">❦</span>
        </div>
      </div>
      <details className="love-story-details">
        <summary>
          <span className="love-story-open-label">Read our love story</span>
          <span className="love-story-close-label">Close our love story</span>
        </summary>
        <p className="love-story-photo-note">Our story, illustrated with favourite moments from our prenup session.</p>
        <ol className="love-story-chapters" role="list">
          {loveStoryChapters.map(chapter => <li className="love-story-chapter" key={chapter.title}>
            <p className="love-story-date">{chapter.date}</p>
            <div className="love-story-copy">
              <h3>{chapter.title}</h3>
              {chapter.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {chapter.photo && <figure className={`love-story-photo${chapter.photo.rotate ? ' is-rotated' : ''}`}>
                <div className="love-story-photo-frame">
                  <img src={chapter.photo.src} alt={chapter.photo.alt} width={1080} height={1350} loading="lazy" decoding="async" />
                </div>
                <figcaption>{chapter.photo.caption}</figcaption>
              </figure>}
            </div>
          </li>)}
        </ol>
      </details>
    </section>
  );
}
