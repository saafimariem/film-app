import { useEffect, useState } from "react";
import { FavorisContext } from "./FavorisContext";

const CLE_STOCKAGE = "favoris-films";

function lireFavorisEnregistres() {
  try {
    const valeur = localStorage.getItem(CLE_STOCKAGE);
    const ids = valeur ? JSON.parse(valeur) : [];
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

export function FavorisProvider({ children }) {
  const [favorisIds, setFavorisIds] = useState(lireFavorisEnregistres);

  useEffect(() => {
    try {
      localStorage.setItem(CLE_STOCKAGE, JSON.stringify(favorisIds));
    } catch {
    }
  }, [favorisIds]);

  function estFavori(id) {
    return favorisIds.includes(id);
  }

  function basculerFavori(id) {
    setFavorisIds((anciens) =>
      anciens.includes(id) ? anciens.filter((favoriId) => favoriId !== id) : [...anciens, id]
    );
  }

  function retirerFavori(id) {
    setFavorisIds((anciens) => anciens.filter((favoriId) => favoriId !== id));
  }

  return (
    <FavorisContext.Provider
      value={{ favorisIds, nombreFavoris: favorisIds.length, estFavori, basculerFavori, retirerFavori }}
    >
      {children}
    </FavorisContext.Provider>
  );
}
