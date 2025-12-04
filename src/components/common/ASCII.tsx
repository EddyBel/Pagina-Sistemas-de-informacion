import React from "react";

interface BuildIMGProps {
  imgUrl: string;
  text?: string; // Opcional: por si quieres forzar un texto propio
}

// Función simple para generar texto aleatorio si no se pasa texto
const generateRandomText = () => {
  const words = [
    "fairytale",
    "self-confidence",
    "unexpected hero",
    "journey",
    "humor",
    "friendship",
    "adventure",
    "acceptance",
    "destiny",
  ];
  return new Array(20)
    .fill(null)
    .map(() => words[Math.floor(Math.random() * words.length)])
    .join(" ");
};

export const BuildIMG: React.FC<BuildIMGProps> = ({ imgUrl, text }) => {
  const randomText = text ?? generateRandomText();

  return (
    <div className="w-full flex justify-center items-center p-4">
      <h1
        className="
          text-6xl font-extrabold leading-tight text-transparent
          bg-cover bg-center bg-no-repeat
          bg-clip-text 
        "
        style={{
          backgroundImage: `url(${imgUrl})`,
        }}
      >
        {randomText}
      </h1>
    </div>
  );
};
