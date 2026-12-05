import { useState } from 'react';
import type { Livestream as LivestreamDetails } from '../lib/rsvp-api';
import { pauseBackgroundMusic } from '../lib/media';
import { formatEventTime } from '../lib/event-time';
import './Livestream.css';

export default function Livestream({ stream, invitedInPerson }: { stream: LivestreamDetails; invitedInPerson: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const local = formatEventTime(stream.startsAt);
  const sydney = formatEventTime(stream.startsAt, stream.timeZone);
  const ceremony = formatEventTime('2027-02-02T16:00:00+11:00', local.timeZone);

  return (
    <section className="livestream-section section-shell" id="livestream" aria-labelledby="livestream-heading" data-scroll-reveal>
      <div className="section-heading">
        <p className="eyebrow">Together, wherever you are</p>
        <h2 id="livestream-heading">Join Us Online</h2>
        <span className="heading-flourish" aria-hidden="true">❦</span>
      </div>
      <div className="livestream-card">
        <p className="livestream-intro">{invitedInPerson
          ? 'If you can’t be with us in person, we would love for you to share in our day online.'
          : 'We would love for you to join our wedding celebration from wherever you are.'}</p>
        <div className="livestream-schedule">
          <p className="eyebrow">Livestream scheduled to begin</p>
          <time dateTime={stream.startsAt}>
            <span>{local.date}</span>
            <strong>{local.time}</strong>
            <span>Your local time ({local.zone})</span>
          </time>
          <p className="livestream-reference">Sydney: {sydney.time} on {sydney.date}.</p>
          <p>Our ceremony begins at {ceremony.time}{ceremony.date !== local.date ? ` on ${ceremony.date}` : ''} in your local time.</p>
        </div>
        <div className="livestream-player" id="livestream-player">
          {loaded ? <iframe
            key={stream.videoId}
            title="Matt and Sarah’s wedding livestream"
            src={`https://www.youtube-nocookie.com/embed/${stream.videoId}?autoplay=0&playsinline=1&rel=0`}
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          /> : <div className="livestream-placeholder">
            <span className="livestream-play-symbol" aria-hidden="true">▷</span>
            <p>Share this moment with us</p>
            <button type="button" className="livestream-load" aria-controls="livestream-player" onClick={() => {
              pauseBackgroundMusic();
              setLoaded(true);
            }}>Load livestream</button>
            <small>The YouTube player loads only when you choose.</small>
          </div>}
        </div>
        <p className="livestream-help">Before the scheduled start, YouTube may show a waiting screen. If the player is unavailable here, you can watch directly on YouTube.</p>
        <a className="text-link" href={`https://www.youtube.com/watch?v=${stream.videoId}`} target="_blank" rel="noopener noreferrer" onClick={pauseBackgroundMusic}>Watch on YouTube</a>
      </div>
    </section>
  );
}
