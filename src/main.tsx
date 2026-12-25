import React from "react";
import { createRoot } from "react-dom/client";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaStrava, FaXTwitter } from "react-icons/fa6";
import "./styles.css";

const writing = [
  {
    title: "Writing title goes here",
    date: "Month Year",
    description: "A one-line summary of the note or essay goes here.",
  },
];

const featuredPhotos = [
  { src: "./photos/photo-01.jpg", alt: "Blossoming trees in a city park" },
  { src: "./photos/photo-02.jpg", alt: "Motion-blurred view through transit windows" },
  { src: "./photos/photo-03.jpg", alt: "Historic building on a city corner" },
  { src: "./photos/photo-04.jpg", alt: "Portrait of a monkey" },
  { src: "./photos/photo-05.jpg", alt: "Chinatown at night" },
  { src: "./photos/photo-06.jpg", alt: "Golden Gate Bridge in the fog" },
  { src: "./photos/photo-07.jpg", alt: "Passenger sitting in a subway car" },
];

const featuredPhoto = featuredPhotos[Math.floor(Math.random() * featuredPhotos.length)];

function App() {
  return (
    <>
      <header className="topbar">
        <div className="nav-inner">
          <a className="brand" href="./">Siddaarth Prasanna</a>
          <nav aria-label="Primary navigation">
            <a href="./#about">About</a>
            <a href="./#writing">Writing</a>
            <a href="./photos.html">Photos</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="about" id="about">
          <div className="about-text">
            <h1>Siddaarth Prasanna</h1>

            <p>
              I'm a senior studying computer science at the University of
              California, Los Angeles. I'm interested in building efficient, scalable
              systems for machine learning.
            </p>
            <p>
              This fall, I worked on Tesla's Autopilot team, where I trained
              speculative decoding models and wrote GPU kernels to make robot
              and game agent policies run 3× faster.
            </p>
            <p>
              Over the summer at OpenAI, I rewrote the gateway for our{' '}
              <a href="https://research.facebook.com/publications/scaling-memcache-at-facebook/" target="_blank" rel="noreferrer">
                distributed caching service
              </a>{' '}
              in Rust.
            </p>
            <p>
              I also spent two springs at NVIDIA working on{' '}
              <a href="https://github.com/NVIDIA/TensorRT-LLM/blob/main/docs/source/features/sparse-attention.md" target="_blank" rel="noreferrer">
                sparse attention inference
              </a>{' '}
              and speculative decoding. In between, I built tools for quant
              research at Xantium.
            </p>
            <p>
              You can keep up with what I'm eating on my{' '}
              <a href="https://beliapp.co/app/siddaarth" target="_blank" rel="noreferrer">Beli</a>{' '}
              or watch me try to get faster on{' '}
              <a href="https://www.strava.com/athletes/114146977" target="_blank" rel="noreferrer">Strava</a>!
            </p>
          </div>

          <aside className="profile-card">
            <img
              src="./profile-graduation-square-tight.jpg"
              alt="Siddaarth Prasanna in graduation attire"
            />
            <div className="profile-links">
              <a href="mailto:siddaarth04@gmail.com" aria-label="Email" title="Email">
                <FaEnvelope aria-hidden="true" />
              </a>
              <a href="https://github.com/Siddaarth" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
                <FaGithub aria-hidden="true" />
              </a>
              <a href="https://www.linkedin.com/in/siddaarth-prasanna/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
                <FaLinkedinIn aria-hidden="true" />
              </a>
              <a href="https://x.com/siddaarth04" target="_blank" rel="noreferrer" aria-label="X" title="X">
                <FaXTwitter aria-hidden="true" />
              </a>
              <a href="https://www.strava.com/athletes/114146977" target="_blank" rel="noreferrer" aria-label="Strava" title="Strava">
                <FaStrava aria-hidden="true" />
              </a>
              <a href="https://beliapp.co/app/siddaarth" target="_blank" rel="noreferrer" aria-label="Beli" title="Beli">
                <img src="./beli.jpg" alt="" width="30" height="30" />
              </a>
            </div>
          </aside>
        </section>

        <section className="section" id="writing">
          <h2>Writing</h2>
          <p className="section-intro">In progress.</p>
          <div className="writing-list">
            {writing.map((item, index) => (
              <article className="writing-item" key={index}>
                <div>
                  <h3><a href="#writing">{item.title}</a></h3>
                  <p>{item.description}</p>
                </div>
                <span>{item.date}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section featured-photo-section" aria-labelledby="featured-photo-title">
          <h2 id="featured-photo-title">Photos</h2>
          <a className="featured-photo" href="./photos.html">
            <img src={featuredPhoto.src} alt={featuredPhoto.alt} />
          </a>
          <p className="featured-photo-link">
            <a href="./photos.html">See more of my photos here →</a>
          </p>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Siddaarth Prasanna</span>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
