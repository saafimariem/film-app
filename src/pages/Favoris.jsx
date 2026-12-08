import { useContext } from "react";
import { Link } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";
import { FavorisContext } from "../context/FavorisContext";
import FilmCard from "../components/FilmCard";
import "./Films.css";

function Favoris() {
  const { films, loading, error } = useContext(FilmContext);
  const { favorisIds } = useContext(FavorisContext);

  if (loading) {
    return <p className="message" role="status">Chargement des films…</p>;
  }

  if (error) {
    return <p className="message message-erreur" role="alert">{error}</p>;
  }

  const filmsFavoris = films.filter((film) => favorisIds.includes(film.id));

  return (
    <section className="page">
      <h1>Mes favoris</h1>

      {filmsFavoris.length === 0 ? (
        <div className="message">
          <p>Vous n'avez pas encore de film favori. Cliquez sur le cœur d'une affiche pour en ajouter.</p>
          <Link to="/films" className="bouton bouton-principal">Voir les films</Link>
        </div>
      ) : (
        <div className="grille-films">
          {filmsFavoris.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favoris;
