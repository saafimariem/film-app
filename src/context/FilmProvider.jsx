import { useEffect, useState } from "react";
import { FilmContext } from "./FilmContext";
import { getFilms, addFilm, updateFilm, deleteFilm } from "../services/filmService";

export function FilmProvider({ children }) {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const MESSAGE_ERREUR =
    "Impossible de charger les films. Vérifiez que l'API est lancée (npm start dans le dossier api-films).";

  useEffect(() => {
    let actif = true;

    async function charger() {
      try {
        const data = await getFilms();
        if (actif) setFilms(data);
      } catch {
        if (actif) setError(MESSAGE_ERREUR);
      } finally {
        if (actif) setLoading(false);
      }
    }

    charger();
    return () => {
      actif = false;
    };
  }, []);

  async function chargerFilms() {
    setLoading(true);
    setError(null);
    try {
      setFilms(await getFilms());
    } catch {
      setError(MESSAGE_ERREUR);
    } finally {
      setLoading(false);
    }
  }

  async function ajouterFilm(nouveauFilm) {
    const filmCree = await addFilm(nouveauFilm);
    setFilms((anciensFilms) => [...anciensFilms, filmCree]);
    return filmCree;
  }

  async function modifierFilm(id, filmModifie) {
    const filmMisAJour = await updateFilm(id, filmModifie);
    setFilms((anciensFilms) =>
      anciensFilms.map((film) => (film.id === filmMisAJour.id ? filmMisAJour : film))
    );
    return filmMisAJour;
  }

  async function supprimerFilm(id) {
    await deleteFilm(id);
    setFilms((anciensFilms) => anciensFilms.filter((film) => film.id !== id));
  }

  return (
    <FilmContext.Provider
      value={{ films, loading, error, chargerFilms, ajouterFilm, modifierFilm, supprimerFilm }}
    >
      {children}
    </FilmContext.Provider>
  );
}
