import { useState } from "react";

const REPLI =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 450'>
      <rect width='300' height='450' fill='#C9D3DA'/>
      <g fill='#5E7684'><rect x='110' y='170' width='80' height='110' rx='8'/><path d='M135 200l35 25-35 25z' fill='#C9D3DA'/></g>
      <text x='150' y='330' font-family='sans-serif' font-size='18' text-anchor='middle' fill='#5E7684'>Affiche indisponible</text>
    </svg>`
  );

function Affiche({ src, titre, className }) {
  const [enErreur, setEnErreur] = useState(false);
  const [derniereSrc, setDerniereSrc] = useState(src);

  if (src !== derniereSrc) {
    setDerniereSrc(src);
    setEnErreur(false);
  }

  return (
    <img
      className={className}
      src={enErreur || !src ? REPLI : src}
      alt={`Affiche du film ${titre}`}
      loading="lazy"
      onError={() => setEnErreur(true)}
    />
  );
}

export default Affiche;
