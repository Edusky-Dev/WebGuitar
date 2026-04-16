import React, { useState, useEffect } from "react";
import "./WelcomePage.css";
import th from "./img/th.jpg"; // Ruta corregida a la imagen
import RegisterForm from "./RegisterForm";

// Datos de los tutoriales
const tutoriales = [
  {
    id: 1,
    title: "Tutorial 1",
    video: "https://mis-videos-tutoriales.s3.amazonaws.com/Numb+LINKIN+PARK.mp4",
    tags: ["Rock", "Intermedio"],
  },
  {
    id: 2,
    title: "Tutorial 2",
    video: "https://mis-videos-tutoriales.s3.amazonaws.com/Easy+Blues+Solo).mp4",
    tags: ["Blues", "Básico"],
  },
  {
    id: 3,
    title: "Tutorial 3",
    video: "https://mis-videos-tutoriales.s3.amazonaws.com/Progresión+de+acordes+R&B+jazz.mp4",
    tags: ["Jazz", "Avanzado"],
  },
];

const WelcomePage = () => {
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [recommendedVideo, setRecommendedVideo] = useState(null);

  useEffect(() => {
    // Recuperar preferencias del usuario
    const preferences = JSON.parse(localStorage.getItem("userPreferences"));

    if (preferences) {
      const { experienceLevel, musicPreferences } = preferences;

      // Buscar un video que coincida con las preferencias
      const recommended = tutoriales.find((tutorial) =>
        tutorial.tags.includes(experienceLevel) ||
        musicPreferences.some((pref) => tutorial.tags.includes(pref))
      );

      setRecommendedVideo(recommended || null);
    }
  }, []);

  return (
    <>
      <div className="welcome-page">
        {showRegisterForm ? (
          <RegisterForm onClose={() => setShowRegisterForm(false)} />
        ) : (
          <main className="main-content">
            <div className="welcome-text">
              <h1>¡Bienvenido a SoloGuitar!</h1>
              <p>Explora nuestra plataforma para aprender y mejorar tus habilidades de guitarra.</p>
            </div>

            <div className="advertisement">
              {recommendedVideo ? (
                <div className="recommended-video-container">
                  <video
                    src={recommendedVideo.video}
                    controls
                    className="recommended-video"
                  >
                    Your browser does not support the video tag.
                  </video>
                  <p>{recommendedVideo.title}</p>
                </div>
              ) : (
                <img src={th} alt="Publicidad" className="advertisement-image" />
              )}
              <div className="advertisement-text">
                <h2>Aprende a tocar guitarra con el método</h2>
                <h3>más fácil, simple y efectivo</h3>
                <p>En poco tiempo estarás tocando tus canciones favoritas con las mejores clases de guitarra online</p>
              </div>
            </div>

            {/* Sección de academias afiliadas */}
            <div className="academies-container">
              <h2 className="academies-title">Academias Afiliadas</h2>
              <div className="academy-card">
                {/* Imagen Academia Andina */}
                <img
                  src="/components/img/andina.jpeg" // Ruta correcta para la imagen Andina
                  alt="Academia Andina"
                  className="academy-image"
                />
                <button className="button">Academia Andina</button>
              </div>
              <div className="academy-card">
                {/* Imagen Academia Cultural */}
                <img
                  src="/components/img/cultural.jpeg" // Ruta correcta para la imagen Cultural
                  alt="Academia Cultural"
                  className="academy-image"
                />
                <button className="button">Academia Cultural</button>
              </div>
            </div>
          </main>
        )}
        <footer className="footer">
          <p>Copyright © SoloGuitar 2024 - 2024. Todos los derechos reservados.</p>
        </footer>
      </div>
    </>
  );
};

export default WelcomePage;
