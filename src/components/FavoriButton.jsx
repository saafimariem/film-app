import { useContext } from "react";
import { FavorisContext } from "../context/FavorisContext";
import "./FavoriButton.css";

function FavoriButton({ film }) {
  const { estFavori, basculerFavori } = useContext(FavorisContext);
  const actif = estFavori(film.id);

  return (
    <button
      type="button"
      className={`favori-btn ${actif ? "actif" : ""}`}
      onClick={() => basculerFavori(film.id)}
      aria-pressed={actif}
      aria-label={actif ? `Retirer ${film.titre} des favoris` : `Ajouter ${film.titre} aux favoris`}
      title={actif ? "Retirer des favoris" : "Ajouter aux favoris"}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 2.6 4.5 6.3 4.5c2.1 0 3.6 1.2 4.4 2.5.4.6 1.2.6 1.6 0 .8-1.3 2.3-2.5 4.4-2.5 3.7 0 5.4 3.8 3.9 7.2C19.5 16.4 12 21 12 21z"
          fill={actif ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default FavoriButton;
