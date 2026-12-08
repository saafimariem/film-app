import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";
import { GENRES } from "../data/genres";
import FilmCard from "../components/FilmCard";
import "./Films.css";

function Films() {
  const { films, loading, error, chargerFilms } = useContext(FilmContext);
  const [recherche, setRecherche] = useState("");
  const [genreFiltre, setGenreFiltre] = useState("");

  const filmsFiltres = films.filter(
    (film) =>
      film.titre.toLowerCase().includes(recherche.trim().toLowerCase()) &&
      (genreFiltre === "" || film.genre === genreFiltre)
  );

  if (loading) {
    return <p className="message" role="status">Chargement des films…</p>;
  }

  if (error) {
    return (
      <div className="message message-erreur" role="alert">
        <p>{error}</p>
        <button type="button" className="bouton bouton-principal" onClick={chargerFilms}>
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <section className="page">
      <div className="page-entete">
        <h1>Les films <b style={{ color: "red" }}>♥</b></h1>
        <Link to="/films/ajouter" className="bouton bouton-principal">Ajouter un film</Link>
      </div>

      <div className="filtres">
        <div className="champ">
          <label htmlFor="recherche">Rechercher par titre</label>
          <input
            id="recherche"
            type="search"
            placeholder="Ex. : Inception"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>
        <div className="champ">
          <label htmlFor="filtre-genre">Genre</label>
          <select
            id="filtre-genre"
            value={genreFiltre}
            onChange={(e) => setGenreFiltre(e.target.value)}
          >
            <option value="">Tous les genres</option>
            {GENRES.map((genre) => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </div>
      </div>

      <p className="compteur" aria-live="polite">
        {filmsFiltres.length} film{filmsFiltres.length > 1 ? "s" : ""}
      </p>

      {filmsFiltres.length === 0 ? (
        <p className="message">
          Aucun film ne correspond à votre recherche. Modifiez le titre ou choisissez un autre genre.
        </p>
      ) : (
        <div className="grille-films">
          {filmsFiltres.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Films;
