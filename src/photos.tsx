import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const photos = [
  { src: "./photos/photo-01.jpg", alt: "Blossoming trees in a city park" },
  { src: "./photos/photo-02.jpg", alt: "Motion-blurred view through transit windows" },
  { src: "./photos/photo-03.jpg", alt: "Historic building on a city corner" },
  { src: "./photos/photo-04.jpg", alt: "Portrait of a monkey" },
  { src: "./photos/photo-05.jpg", alt: "Chinatown at night" },
  { src: "./photos/photo-06.jpg", alt: "Golden Gate Bridge in the fog" },
  { src: "./photos/photo-07.jpg", alt: "Passenger sitting in a subway car" },
];

const remainingPhotoColumns = [
  [photos[1], photos[5]],
  [photos[4], photos[6]],
];

function Photo({ photo }: { photo: (typeof photos)[number] }) {
  return (
    <figure className="photo-item">
      <a href={photo.src} target="_blank" rel="noreferrer">
        <img src={photo.src} alt={photo.alt} loading="lazy" />
      </a>
    </figure>
  );
}

function Photos() {
  return (
    <>
      <header className="topbar">
        <div className="nav-inner">
          <a className="brand" href="./">Siddaarth Prasanna</a>
          <nav aria-label="Primary navigation">
            <a href="./#about">About</a>
            <a href="./#writing">Writing</a>
            <a href="./photos.html" aria-current="page">Photos</a>
          </nav>
        </div>
      </header>

      <main className="container photos-page">
        <h1>Photos</h1>
        <div className="photo-feature-layout">
          <Photo photo={photos[2]} />
          <div className="photo-column">
            <Photo photo={photos[0]} />
            <Photo photo={photos[3]} />
          </div>
        </div>
        <div className="photo-grid">
          {remainingPhotoColumns.map((column, columnIndex) => (
            <div className="photo-column" key={columnIndex}>
              {column.map((photo) => (
                <Photo photo={photo} key={photo.src} />
              ))}
            </div>
          ))}
        </div>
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
    <Photos />
  </React.StrictMode>,
);
