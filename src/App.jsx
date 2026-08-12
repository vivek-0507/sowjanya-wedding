import { useEffect, useState } from "react";
import "./App.css";
import couplePhoto from "./images/couple.jpg.jpeg";
import bridePhoto from "./images/bride.jpg.jpeg";
import groomPhoto from "./images/groom.jpg.jpeg";
import couple2Photo from "./images/couple2.jpg.jpeg";
import familyPhoto from "./images/family.jpg.jpeg";
function App() {
  
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const weddingDate = new Date("2026-08-23T11:23:00");

    const updateCountdown = () => {
      const now = new Date();
      const difference = weddingDate - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (difference / (1000 * 60 * 60)) % 24
        ),
        minutes: Math.floor(
          (difference / (1000 * 60)) % 60
        ),
        seconds: Math.floor(
          (difference / 1000) % 60
        ),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="wedding-page">
        <audio
    id="wedding-music"
    src="/wedding.mp3"
    loop
  />

      {/* FIRST INVITATION PAGE */}
      <section className="hero">

        <div className="floral-top">
          ❀ ❀ ❀
        </div>

        <img
          src={couplePhoto}
          alt="Sowjanya and Sai Kiran"
          className="couple-photo"
        />

        <p className="invitation-text">
          YOU ARE CORDIALLY INVITED
        </p>

        <h1>Sowjanya</h1>

        <div className="ampersand">&</div>

        <h1>Sai Kiran</h1>

        <p className="wedding-date">
          23 • 08 • 2026
        </p>

        <p className="wedding-time">
          11:23 AM
        </p>

        <div className="divider">
          <span>✦</span>
        </div>

        <p className="parents">
          With the blessings of our beloved parents
        </p>

       <button
  className="open-button"
  onClick={() => {
    setIsOpen(true);

    const music = document.getElementById("wedding-music");

    if (music) {
      music.muted = false;
      music.volume = 0.45;
      music.play();
    }
  }}
>
  Open Invitation
</button>
        
      

        <div className="floral-bottom">
          ❀ ❀ ❀
        </div>

      </section>


      {/* SECOND PAGE */}
      {isOpen && (
        
        <section className="wedding-content">
          <button
  className="music-button"
  onClick={() => {
    const music = document.getElementById("wedding-music");

    if (music) {
      music.muted = !music.muted;
      setIsMuted(music.muted);
    }
  }}
>
  {isMuted ? "🔇 Music Off" : "🎵 Music On"}
</button>

          {/* COUNTDOWN */}
          <div className="countdown">

            <p className="countdown-label">
              COUNTING DOWN TO FOREVER
            </p>

            <div className="countdown-grid">

              <div className="countdown-box">
                <strong>{timeLeft.days}</strong>
                <span>DAYS</span>
              </div>

              <div className="countdown-box">
                <strong>{timeLeft.hours}</strong>
                <span>HOURS</span>
              </div>

              <div className="countdown-box">
                <strong>{timeLeft.minutes}</strong>
                <span>MINUTES</span>
              </div>

              <div className="countdown-box">
                <strong>{timeLeft.seconds}</strong>
                <span>SECONDS</span>
              </div>

            </div>

          </div>


          {/* EVENTS HEADER */}
          <div className="section-flower">
            ❀ ✦ ❀
          </div>

          <p className="section-label">
            THE CELEBRATION
          </p>

          <h2>
            Our Wedding
          </h2>

          <p className="welcome-message">
            With the blessings of our beloved parents,
            we invite you to celebrate these beautiful
            moments with us.
          </p>
<div className="parents-section">

  <div className="section-flower">
    ❀ ✦ ❀
  </div>

  <p className="section-label">
    WITH THE BLESSINGS OF
  </p>

  <h2>Our Parents</h2>

  <div className="parent-card">
    <p className="parent-role">BRIDE</p>

    <h3>Sowjanya</h3>

    <p>
      D/o Sripada Prakasha Chary
      <br />
      & Sripada Hemalatha
    </p>
  </div>

  <div className="parent-divider">
    ✦
  </div>

  <div className="parent-card">
    <p className="parent-role">GROOM</p>

    <h3>Sai Kiran</h3>

    <p>
      S/o Andi Narasimlu
      <br />
      & Andi Sujatha
    </p>
  </div>

</div>

          {/* HALDI */}
          <div className="event-card">

            <div className="event-icon">
              🌼
            </div>

            <p className="event-type">
              HALDI
            </p>

            <h3>
              20 August 2026
            </h3>

            <p>
              9:00 AM onwards
            </p>

            <p>
              Gayathri Nagar, Godavari Homes
            </p>

            <p>
              Suchitra
            </p>

          </div>


          {/* MEHENDI */}
          <div className="event-card">

            <div className="event-icon">
              🌿
            </div>

            <p className="event-type">
              MEHENDI
            </p>

            <h3>
              20 August 2026
            </h3>

            <p>
              6:00 PM onwards
            </p>

            <p>
              Gayathri Nagar, Godavari Homes
            </p>

            <p>
              Suchitra
            </p>

          </div>


          {/* WEDDING */}
          <div className="event-card wedding-card">

            <div className="event-icon">
              💍
            </div>

            <p className="event-type">
              WEDDING
            </p>

            <h3>
              23 August 2026
            </h3>

            <p>
              11:23 AM
            </p>

            <p>
              SS Convention
            </p>

            <p>
              Near Gummadi Prestige Park
            </p>

            <p>
              Gundlapochampally
            </p>

            <a
              href="https://maps.app.goo.gl/pTN6sVkpDoWT74KL7?g_st=ic"
              target="_blank"
              rel="noopener noreferrer"
              className="map-button"
            >
              📍 Get Directions
            </a>
<div className="gallery-section">

  <div className="section-flower">
    ❀ ✦ ❀
  </div>

  <p className="section-label">
    BEAUTIFUL MEMORIES
  </p>

  <h2>Our Moments</h2>

  <p className="gallery-intro">
    A few precious moments from their journey together.
  </p>

  <div className="gallery-grid">

   <div className="gallery-item gallery-large bride-photo">
  <img
    src={bridePhoto}
    alt="Sowjanya"
  />
</div>

    <div className="gallery-item">
      <img
        src={groomPhoto}
        alt="Sai Kiran"
      />
    </div>

    <div className="gallery-item">
      <img
        src={couple2Photo}
        alt="Sowjanya and Sai Kiran"
      />
    </div>

    <div className="gallery-item gallery-wide">
      <img
        src={familyPhoto}
        alt="Family"
      />
    </div>

  </div>

</div>
<section className="venue-section">
  <div className="section-flower">❀ ✦ ❀</div>

  <p className="section-label">THE CELEBRATION</p>

  <h2>Wedding Venue</h2>

  <p className="venue-name">
    SS Convention
  </p>

  <p className="venue-address">
    Suchitra, Hyderabad
  </p>

  <p className="venue-note">
    We would be delighted to celebrate this beautiful occasion
    with you.
  </p>

  <a
    href="https://www.google.com/maps/search/?api=1&query=SS+Convention+Suchitra+Hyderabad"
    target="_blank"
    rel="noopener noreferrer"
    className="map-button"
  >
    📍 View Location
  </a>
</section>
<section className="action-section">
  <div className="section-flower">❀ ✦ ❀</div>

  <p className="section-label">SAVE THE DATE</p>

  <h2>Be There With Us</h2>

  <p className="action-message">
    Save our special day and share this invitation
    with your loved ones.
  </p>

  <div className="action-buttons">

    <a
      href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sowjanya%20%26%20Sai%20Kiran%20Wedding&dates=20260823T112300/20260823T150000&details=Wedding%20of%20Sowjanya%20%26%20Sai%20Kiran&location=SS%20Convention%2C%20Suchitra%2C%20Hyderabad"
      target="_blank"
      rel="noopener noreferrer"
      className="action-button"
    >
      📅 Add to Calendar
    </a>

    <a
      href="https://wa.me/?text=Sowjanya%20%26%20Sai%20Kiran%20Wedding%20Invitation%20%F0%9F%92%8D%20%E2%9D%A4%EF%B8%8F"
      target="_blank"
      rel="noopener noreferrer"
      className="action-button whatsapp-button"
    >
      💬 Share on WhatsApp
    </a>

  </div>
</section>
<section className="rsvp-section">
  <div className="section-flower">❀ ✦ ❀</div>

  <p className="section-label">YOUR PRESENCE MATTERS</p>

  <h2>Will You Join Us?</h2>

  <p className="rsvp-message">
    Your presence and blessings will make our celebration
    even more special.
  </p>

  <div className="rsvp-buttons">

    <a
      href="https://wa.me/?text=Hello!%20I%20would%20love%20to%20attend%20Sowjanya%20%26%20Sai%20Kiran%27s%20wedding.%20%E2%9D%A4%EF%B8%8F"
      target="_blank"
      rel="noopener noreferrer"
      className="rsvp-button"
    >
      ✓ Yes, I'll Be There
    </a>

    <a
      href="https://wa.me/?text=Hello!%20Thank%20you%20for%20inviting%20me%20to%20Sowjanya%20%26%20Sai%20Kiran%27s%20wedding.%20%E2%9D%A4%EF%B8%8F"
      target="_blank"
      rel="noopener noreferrer"
      className="rsvp-button rsvp-outline"
    >
      💌 Send My Wishes
    </a>

  </div>
</section>
<section className="closing-section">
  <div className="closing-flower">❀ ✦ ❀</div>

  <p className="closing-label">WITH LOVE & GRATITUDE</p>

  <h2>Thank You</h2>

  <p className="closing-message">
    Thank you for being a part of our beautiful journey.
    We look forward to celebrating this special day
    with you and your family.
  </p>

  <div className="closing-names">
    Sowjanya
    <span>&</span>
    Sai Kiran
  </div>

  <p className="closing-date">
    23 • 08 • 2026
  </p>

  <div className="closing-line"></div>

  <p className="closing-footer">
    With love, the families of Sowjanya & Sai Kiran
  </p>
</section>
          </div>

        </section>
      )}

    </main>
  );
}

export default App;