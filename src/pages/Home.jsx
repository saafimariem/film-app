import { useContext } from "react";
import { Link } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";
import Affiche from "../components/Affiche";
import "./Home.css";

function Home() {
  const { films } = useContext(FilmContext);

  const meilleursFilms = [...films].sort((a, b) => b.note - a.note).slice(0, 3);

  return (
    <section className="home">
      <div className="home-texte">
        <h1>Pellicule</h1>
        <p className="home-accroche">Tous vos films au même endroit.</p>
        <p>
          Parcourez le catalogue, cherchez un titre, filtrez par genre, et gardez vos films
          préférés sous la main. Vous pouvez aussi ajouter, modifier ou supprimer un film.
        </p>
        <Link to="/films" className="bouton bouton-principal bouton-grand">
          Découvrir les films
        </Link>
      </div>

      {meilleursFilms.length > 0 && (
        <div className="home-affiches" aria-label="Les films les mieux notés">
          {meilleursFilms.map((film) => (
            <Link key={film.id} to={`/films/${film.id}`} className="home-affiche" title={film.titre}>
              <Affiche src={film.affiche} titre={film.titre} />
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;
