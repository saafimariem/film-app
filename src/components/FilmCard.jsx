import { Link } from "react-router-dom";
import Affiche from "./Affiche";
import FavoriButton from "./FavoriButton";
import "./FilmCard.css";

function FilmCard({ film }) {
  return (
    <article className="film-card">
      <div className="film-card-affiche">
        <Affiche src={film.affiche} titre={film.titre} />
        <span className="film-card-note" title="Note sur 10">★ {film.note}/10</span>
        <div className="film-card-favori">
          <FavoriButton film={film} />
        </div>
      </div>
      <div className="film-card-corps">
        <h3>{film.titre}</h3>
        <p className="film-card-meta">
          {film.genre}, {film.annee}
        </p>
        <Link to={`/films/${film.id}`} className="bouton bouton-secondaire">
          Voir les détails
        </Link>
      </div>
    </article>
  );
}

export default FilmCard;
