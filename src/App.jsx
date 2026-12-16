
import { useState, useEffect } from "react";
import "./App.css";

const WEBSITE_PASSWORD = "ShawonOrfa2027";

function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [opened, setOpened] = useState(false);

  const startDate = new Date(2026, 7, 3).getTime();
  const endDate = new Date(2027, 1, 3).getTime();

  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const progress = Math.min(
    100,
    Math.max(0, ((now - startDate) / (endDate - startDate)) * 100)
  );

  const difference = Math.max(
    0,
    new Date(2027, 1, 3, 0, 0, 0).getTime() - now
  );

  const timeLeft = {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };

  const handleUnlock = (e) => {
    e.preventDefault();

    if (leaving) return;

    if (password.trim() === WEBSITE_PASSWORD) {
      setLeaving(true);
      setError("");
      setPassword("");

      setTimeout(() => {
        setUnlocked(true);
      }, 1100);
    } else {
      setError("Incorrect password. Please try again ♡");
    }
  };

  if (!unlocked) {
    return (
      <main className={`login-screen ${leaving ? "exit-animation" : ""}`}>
        <div className="ambient ambient-one"></div>
        <div className="ambient ambient-two"></div>
        <div className="grain"></div>

        <div className="login-card">
          <div className="login-heart">♡</div>

          <span className="login-eyebrow">
            A PRIVATE LITTLE UNIVERSE
          </span>

          <h1>
            Shawon <span>♡</span> Orfa
          </h1>

          <p className="login-description">
            Some beautiful moments are meant
            <br />
            to be kept just between us.
          </p>

          <form onSubmit={handleUnlock}>
            <label className="password-label">
              ENTER YOUR SECRET PASSWORD
            </label>

            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter password..."
                autoComplete="current-password"
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button
              type="submit"
              className="unlock-button"
              disabled={leaving}
            >
              UNLOCK OUR WORLD <span>↗</span>
            </button>
          </form>

          <div className="login-footer">
            <span>♡ MADE WITH LOVE ♡</span>
            <span>SHAWON & ORFA · 2026</span>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="anniversary page-enter">
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>
      <div className="grain"></div>

      <nav className="topbar">
        <a className="brand">S <span>♡</span> O</a>
        <span className="nav-label">OUR LITTLE WORLD</span>
        <span className="nav-date">03.02.2027</span>
      </nav>

      <section className="hero">
        <div className="eyebrow">
          <span className="eyebrow-line"></span>
          A STORY WRITTEN IN THE STARS
          <span className="eyebrow-line"></span>
        </div>

        <div className="heart-orbit">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit-heart">♡</div>
          <span className="orbit-dot dot-one"></span>
          <span className="orbit-dot dot-two"></span>
        </div>

        <p className="pre-title">A little universe made for</p>

        <h1>
          Shawon
          <span className="ampersand"> & </span>
          <span className="orfa">Orfa</span>
        </h1>

        <div className="title-decoration">
          <span></span> FOREVER, IN EVERY LITTLE WAY <span></span>
        </div>

        <p className="hero-description">
          Some stories are written in books.
          <br />
          Ours is written in the stars.
        </p>

        <div className="anniversary-card">
          <div className="card-top">
            <span>OUR JOURNEY</span>
            <span>EST. 2026</span>
          </div>

          <div className="card-center">
            <span className="six">06</span>
            <div className="months">
              <span>BEAUTIFUL</span>
              <strong>MONTHS</strong>
              <span>TOGETHER</span>
            </div>
          </div>

          <div className="card-bottom">
            <span>03 AUGUST 2026</span>
            <span className="card-heart">♡</span>
            <span>03 FEBRUARY 2027</span>
          </div>
        </div>

        <div className="countdown-section">
          <span className="countdown-label">
            ♡ COUNTING DOWN TO OUR SPECIAL DAY ♡
          </span>

          <div className="countdown-grid">
            <div className="countdown-item">
              <strong>{String(timeLeft.days).padStart(2, "0")}</strong>
              <span>DAYS</span>
            </div>

            <div className="countdown-item">
              <strong>{String(timeLeft.hours).padStart(2, "0")}</strong>
              <span>HOURS</span>
            </div>

            <div className="countdown-item">
              <strong>{String(timeLeft.minutes).padStart(2, "0")}</strong>
              <span>MINUTES</span>
            </div>

            <div className="countdown-item">
              <strong>{String(timeLeft.seconds).padStart(2, "0")}</strong>
              <span>SECONDS</span>
            </div>
          </div>

          <p className="countdown-date">
            03 FEBRUARY 2027 · OUR SIX MONTHS ♡
          </p>
        </div>

        <div className="journey-progress">
          <div className="progress-heading">
            <span>OUR JOURNEY</span>
            <strong>{Math.floor(progress)}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p>03 AUGUST 2026 — 03 FEBRUARY 2027 ♡</p>
        </div>

        <button
          className="surprise-button"
          onClick={() => setOpened(!opened)}
        >
          <span>
            {opened ? "CLOSE OUR LITTLE SECRET" : "OPEN YOUR SURPRISE"}
          </span>
          <span className="button-arrow">↗</span>
        </button>

        {opened && (
          <div className="secret-message secret-enter">
            <span>♡ A LITTLE MESSAGE FOR YOU ♡</span>
            <p>
              Orfuuu, every little moment with you
              makes my world more beautiful.
              Happy six months, my favourite person.
            </p>
            <strong>Forever yours, Shawon ♡</strong>
          </div>
        )}

        <div className="scroll-note">
          <span className="scroll-line"></span>
          MADE WITH LOVE
        </div>
      </section>

      <div className="floating-love">
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            className={`love-particle particle-${i + 1}`}
          >
            {["♥", "♡", "✦", "🌸"][i % 4]}
          </span>
        ))}
      </div>

      <footer className="footer">
        <span>SHAWON ♡ ORFA</span>
        <span>ONE STORY. TWO HEARTS. INFINITE MEMORIES.</span>
        <span>2026 — 2027</span>
      </footer>
    </main>
  );
}

export default App;
