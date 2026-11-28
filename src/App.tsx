
import { useEffect, useState, type FormEvent } from 'react';
import './App.css';
import { createPortal } from 'react-dom';

type ArchiveEvent = {
  title: string;
  category: string;
  description: string;
};

const archiveEvents: ArchiveEvent[] = [
  {
    title: 'NIKE × CLIQUE',
    category: 'SOCIAL RUN',
    description: 'Movement, community and new connections.'
  },
  {
    title: 'BROOKS × CLIQUE',
    category: 'SOCIAL RUN',
    description: 'An unforgettable running experience.'
  },
  {
    title: 'THE CLIQUE HUNT',
    category: 'STADSFEESTZAAL',
    description: 'Challenges, community and €1,000 in prizes.'
  }
];

const partners = [
  'NIKE',
  'BROOKS',
  'DAVID LLOYD',
  'RED BULL',
  'META',
  'OAKLEY',
  'RAY BAN',
  'GARRINCHA'
];

const registrationOpen = true;

const registrationEndpoint =
  'https://formsubmit.co/ajax/antwerpclique@outlook.com';

export default function App() {
  const [status, setStatus] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'CLIQUE Antwerp | Social Community';

    const elements =
      document.querySelectorAll<HTMLElement>('.reveal');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) =>
        element.classList.add('visible')
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    elements.forEach((element) =>
      observer.observe(element)
    );

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!showPopup) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setShowPopup(false);
      }
    }

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showPopup]);

  async function handleApply(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSubmitting || !registrationOpen) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setStatus('');

    try {
      const response = await fetch(
        registrationEndpoint,
        {
          method: 'POST',
          headers: {
            Accept: 'application/json'
          },
          body: formData
        }
      );

      const result = await response.json();

      if (
        !response.ok ||
        String(result.success).toLowerCase() !== 'true'
      ) {
        throw new Error('FormSubmit did not confirm the submission');
      }

      form.reset();
      setShowPopup(true);

    } catch (error) {
      console.error('Registration error:', error);
      setStatus(
        'Something went wrong. Please try again in a moment.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {/* NAVIGATION */}

      <nav className="nav">
        <a
          href="#top"
          aria-label="CLIQUE Antwerp homepage"
        >
          <img
            className="nav-logo"
            src="/images/clique-logo.png"
            alt="CLIQUE Antwerp logo"
          />
        </a>

        <div className="nav-links">
          <a href="#story">STORY</a>
          <a href="#events">EVENTS</a>
          <a href="#partners">PARTNERS</a>
          <a href="#join">JOIN ↗</a>
        </div>
      </nav>

      <main id="top">

        {/* INTRO */}

        <section
          className="intro"
          aria-label="CLIQUE Antwerp"
        >
          <img
            className="intro-logo"
            src="/images/clique-logo.png"
            alt="CLIQUE social community Antwerp official logo"
          />

          <a href="#hero" className="intro-caption">
            SCROLL TO ENTER
          </a>
        </section>

        {/* HERO */}

        <section className="hero" id="hero">
          <img
            className="hero-img"
            src="/images/brooks.jpg"
            alt="CLIQUE social running community"
          />

          <div className="hero-content">
            <div className="eyebrow">
              ANTWERP / BELGIUM / SOCIAL COMMUNITY
            </div>

            <h1>
              NOT JUST A<br />
              COMMUNITY.<br />
              <em>A MOVEMENT.</em>
            </h1>

            <p>
              Real people. Unexpected connections.<br />
              Experiences worth remembering.
            </p>
          </div>
        </section>

        {/* TICKER */}

        <div className="ticker" aria-hidden="true">
          <div className="ticker-inner">
            {[0, 1].map((i) => (
              <span key={i}>
                YOU&apos;RE ONE CLIQUE AWAY / MORE THAN A RUN /
                THIS IS ONLY THE BEGINNING{' '}
              </span>
            ))}
          </div>
        </div>

        {/* STORY */}

        <section className="section" id="story">
          <div className="section-label">
            01 / THE STORY BEHIND CLIQUE
          </div>

          <h2 className="reveal">
            IT STARTED AS<br />
            AN ASSIGNMENT.<br />
            <span className="soft">
              IT BECAME<br />
              SOMETHING REAL.
            </span>
          </h2>

          <div className="story-copy reveal">
            <p>
              What began as a student project turned into
              something we never imagined.
            </p>

            <p>
              One idea. A few people. And a belief that
              bringing people together could lead to
              something bigger.
            </p>

            <p>
              From our first gatherings to unforgettable
              experiences with inspiring people and global
              brands, CLIQUE has grown beyond anything we
              originally planned.
            </p>

            <p>
              We&apos;re not just about running. Not just
              about events. We&apos;re about the people you
              meet, the connections you make and the
              moments that stay with you.
            </p>

            <p>
              <strong style={{ color: 'white' }}>
                And we&apos;re only getting started.
              </strong>
            </p>
          </div>
        </section>

        {/* SELECTED EXPERIENCES */}

        <section className="section cream" id="events">
          <div className="section-label">
            02 / OUR ARCHIVE
          </div>

          <h2 className="reveal">
            SELECTED<br />
            EXPERIENCES.
          </h2>

          <div className="events" id="eventsGrid">
            {archiveEvents.map((event, index) => (
              <article
                className="event reveal"
                key={event.title}
              >
                <small>
                  {String(index + 1).padStart(2, '0')}
                  {' / '}
                  {event.category}
                </small>

                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PARTNERS */}

        <section className="section" id="partners">
          <div className="section-label">
            03 / THE BRANDS WE CONNECT WITH
          </div>

          <h2 className="reveal">
            BETTER<br />
            TOGETHER.
          </h2>

          <p className="partners-copy">
            A selection of brands, collaborators and event
            hosts we&apos;ve connected with along the way.
          </p>

          <div className="brand-wall">
            {partners.map((partner) => (
              <span key={partner}>{partner}</span>
            ))}
          </div>

          <div className="brand-foot">
            REAL CONNECTIONS. REAL EXPERIENCES.
          </div>
        </section>

        {/* PRESS */}

        <section className="section press" id="press">
          <div className="section-label">
            04 / IN THE SPOTLIGHT
          </div>

          <h2 className="reveal">
            A CITY.<br />
            A CHALLENGE.<br />
            A COMMUNITY.
          </h2>

          <p>
            Our Clique Hunt transformed Antwerp&apos;s
            iconic Stadsfeestzaal into an interactive
            experience with challenges, surprises and
            €1,000 in prizes.
          </p>

          <p>
            A moment that brought our community together
            in a completely different way.
          </p>

          <div className="press-bottom">
            CLIQUE IN THE PRESS / HET LAATSTE NIEUWS
          </div>
        </section>

        {/* REGISTRATION */}

        <section className="section cream" id="join">
          <div className="section-label">
            05 / COMMUNITY ACCESS
          </div>

          <h2 className="reveal">
            SOCIAL RUN ×<br />
            LULULEMON.
          </h2>

          <h3 className="registration-subtitle">
            SILENT DISCO RUN
          </h3>

          <p className="join-intro">
            12 DECEMBER 2026<br />
            10:00 AM MEETING TIME<br />
            10:30 AM RUN START<br />
            LULULEMON STORE, MEIR 59, ANTWERP<br />
            5 KM SOCIAL RUN
          </p>

          <p className="join-intro">
            Limited to 50 participants. Apply for your
            spot and join us for a special edition of
            our social run.
          </p>

          {!registrationOpen && (
            <div className="notice">
              <strong>REGISTRATION CLOSED</strong>
              <p>
                Registration for this event is currently
                closed.
              </p>
            </div>
          )}

          <form
            className="form"
            id="applyForm"
            onSubmit={handleApply}
          >

            {/* EMAIL SETTINGS */}

            <input
              type="hidden"
              name="_subject"
              value="NEW REGISTRATION | CLIQUE × LULULEMON"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            <input
              type="hidden"
              name="event"
              value="CLIQUE × LULULEMON | SILENT DISCO RUN | 12/12/2026"
            />

            {/* SPAM PROTECTION */}

            <input
              type="text"
              name="_honey"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            {/* PARTICIPANT DETAILS */}

            <input
              type="text"
              name="name"
              placeholder="FULL NAME"
              autoComplete="name"
              aria-label="Full name"
              required
              disabled={!registrationOpen || isSubmitting}
            />

            <input
              type="email"
              name="email"
              placeholder="EMAIL ADDRESS"
              autoComplete="email"
              aria-label="Email address"
              required
              disabled={!registrationOpen || isSubmitting}
            />

            <input
              type="text"
              name="instagram"
              placeholder="INSTAGRAM @HANDLE"
              aria-label="Instagram handle"
              disabled={!registrationOpen || isSubmitting}
            />

            <input
              type="date"
              name="birthdate"
              aria-label="Date of birth"
              max={new Date().toISOString().split('T')[0]}
              disabled={!registrationOpen || isSubmitting}
            />

            <button
              id="applyButton"
              type="submit"
              disabled={isSubmitting || !registrationOpen}
            >
              {!registrationOpen
                ? 'REGISTRATION CLOSED'
                : isSubmitting
                  ? 'SENDING YOUR APPLICATION...'
                  : 'REQUEST A SPOT'}
            </button>

            {/* PRIVACY NOTICE */}

            <p
              style={{
                fontSize: '11px',
                lineHeight: 1.6,
                fontWeight: 400,
                opacity: 0.7,
                marginTop: '10px',
                marginBottom: '0',
                textAlign: 'center',
                textTransform: 'none',
                letterSpacing: 'normal'
              }}
            >
              Your personal information will only be used
              to process your application and communicate
              with you about this event.
            </p>

            <p id="formStatus" role="status">
              {status}
            </p>
          </form>
        </section>
      </main>

      {/* CONFIRMATION POPUP */}

      {showPopup && createPortal(
        <div
          className="popup-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2147483647,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.8)',
            padding: 20
          }}
        >
          <div
            className="registration-popup"
            style={{
              background: '#111',
              color: '#fff',
              width: '100%',
              maxWidth: 460,
              padding: 30,
              textAlign: 'center',
              boxSizing: 'border-box',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Registration confirmation"
          >
            <img
              src="/images/clique-logo.png"
              alt="CLIQUE Antwerp"
              className="popup-logo"
              style={{
                width: 110,
                height: 'auto'
              }}
            />

            <p
              className="popup-message"
              style={{ color: '#fff' }}
            >
              Thank you for signing up!
              <br /><br />
              We have successfully received your registration.
              We will be in touch soon with further information.
            </p>

            <p
              className="popup-signature"
              style={{ color: '#ccc' }}
            >
              Team CLIQUE
            </p>

            <button
              type="button"
              autoFocus
              onClick={() => setShowPopup(false)}
            >
              CLOSE
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* FOOTER */}

      <footer className="footer">
        <div>
          THIS IS ONLY<br />
          THE BEGINNING.
        </div>
      </footer>
    </>
  );
}
