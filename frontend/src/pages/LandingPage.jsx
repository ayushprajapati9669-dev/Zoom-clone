import "../styles/landingpage.css";
import { Link } from "react-router";
export default function LandingPage() {
  return (
    <main className="apna-landing">
      {/* Navbar */}
      <header className="apna-nav">
        <div className="apna-brand">Apna Video Call</div>

        <nav className="apna-nav-links" aria-label="Main navigation">
          <a className="apna-nav-link" href="#">
            Join as Guest
          </a>

          <Link to="/signup" className="apna-nav-link apna-register">
            Register
          </Link>

          <Link className="apna-login" to="/login">
            {" "}
            Login
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="apna-hero">
        <div className="apna-copy">
          <h1 className="apna-heading">
            <span className="apna-heading-accent">Connect</span> with your
            <br />
            Loved Ones
          </h1>

          <p className="apna-subtitle">Cover a distance by apna video call</p>

          <button className="apna-start" type="button">
            Get Started
          </button>
        </div>

        {/* Phone Preview */}
        <div
          className="apna-visual"
          aria-label="Video call preview illustration"
        >
          {/* First Phone */}
          <div className="apna-phone apna-phone-left">
            <div className="apna-phone-image">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85"
                alt="Person smiling during a video call"
              />

              <div className="apna-notch" />

              <div className="apna-person-label">
                <span className="apna-avatar">🙂</span>

                <span>
                  John Smith
                  <small>connecting...</small>
                </span>
              </div>

              <div className="apna-call-controls">
                <div className="apna-control-row">
                  <div className="apna-control">
                    <span className="apna-control-icon">☼</span>
                    <span>effects</span>
                  </div>

                  <div className="apna-control">
                    <span className="apna-control-icon">♩</span>
                    <span>mute</span>
                  </div>

                  <div className="apna-control">
                    <span className="apna-control-icon">▣</span>
                    <span>flip</span>
                  </div>

                  <div className="apna-control">
                    <span className="apna-control-icon end">×</span>
                    <span>end</span>
                  </div>
                </div>

                <div className="apna-pill-row">
                  <span className="apna-pill">▧ Camera off</span>

                  <span className="apna-pill">◖ Speaker</span>
                </div>
              </div>

              <div className="apna-home-indicator" />
            </div>
          </div>

          {/* Second Phone */}
          <div className="apna-phone apna-phone-right">
            <div className="apna-phone-image">
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85"
                alt="Person smiling on a phone screen"
              />

              <div className="apna-notch" />

              <div className="apna-call-controls">
                <div className="apna-control-row">
                  <div className="apna-control">
                    <span className="apna-control-icon">♩</span>
                    <span>mute</span>
                  </div>

                  <div className="apna-control">
                    <span className="apna-control-icon">▣</span>
                    <span>flip</span>
                  </div>

                  <div className="apna-control">
                    <span className="apna-control-icon end">×</span>
                    <span>end</span>
                  </div>
                </div>

                <div className="apna-pill-row">
                  <span className="apna-pill">◖ Speaker</span>
                </div>
              </div>

              <div className="apna-home-indicator" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
