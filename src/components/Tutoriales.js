import React, { useState } from "react";
import "./Tutoriales.css"; // Ruta del CSS para esta página

const Tutoriales = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false); // Nuevo estado para controlar si el video está abierto o no

  // Datos de los tutoriales
  const tutoriales = [
    {
      id: 1,
      title: "Tutorial 1",
      video: "https://mis-videos-tutoriales.s3.amazonaws.com/Numb+LINKIN+PARK.mp4", // URL pública del video en S3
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
  

  const handleArrowClick = (direction) => {
    const newIndex = direction === "left" ? currentIndex - 1 : currentIndex + 1;
    if (newIndex >= 0 && newIndex < tutoriales.length) {
      setCurrentIndex(newIndex);
    }
  };

  const handleVideoClick = () => {
    setIsVideoOpen(!isVideoOpen); // Cambiar el estado de isVideoOpen para expandir o contraer el video
  };

  return (
    <div className="tutoriales-container">
      <h2>Tutoriales</h2>
      <div className="tutoriales-carousel">
        <button onClick={() => handleArrowClick("left")} className="arrow left">←</button>

        <div className="tutorial-card">
          {/* Hacer el video más grande si está abierto */}
          <video
            width={isVideoOpen ? "80%" : "100%"} // Cambia el tamaño del video
            height={isVideoOpen ? "400px" : "200px"} // Cambia la altura del video
            controls
            src={tutoriales[currentIndex].video}
            title={tutoriales[currentIndex].title}
          >
            Your browser does not support the video tag.
          </video>
          <h3>{tutoriales[currentIndex].title}</h3>
          <p>Descripción del tutorial...</p>
          <button onClick={handleVideoClick}>
            {isVideoOpen ? "Cerrar Video" : "Ver Video"}
          </button>
          <div className="tags">
            {tutoriales[currentIndex].tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        </div>

        <button onClick={() => handleArrowClick("right")} className="arrow right">→</button>
      </div>
    </div>
  );
};

export default Tutoriales;
