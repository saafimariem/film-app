import { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";
import { FavorisContext } from "../context/FavorisContext";
import Affiche from "../components/Affiche";
import FavoriButton from "../components/FavoriButton";
import "./DetailFilm.css";

function formaterDuree(minutes) {
  const heures = Math.floor(minutes / 60);
  const reste = minutes % 60;
  if (heures === 0) return `${reste} min`;
  return `${heures} h ${String(reste).padStart(2, "0")} min (${minutes} min)`;
}

function DetailFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { films, loading, error, supprimerFilm } = useContext(FilmContext);
  const { retirerFavori } = useContext(FavorisContext);
  const [erreurSuppression, setErreurSuppression] = useState("");

  if (loading) {
    return <p className="message" role="status">Chargement du film…</p>;
  }

  if (error) {
    return <p className="message message-erreur" role="alert">{error}</p>;
  }

  const film = films.find((f) => f.id === Number(id));

  if (!film) {
    return (
      <section className="message">
        <h2>Film introuvable</h2>
        <p>Aucun film ne correspond à l'identifiant « {id} ».</p>
        <Link to="/films" className="bouton bouton-principal">Retour à la liste</Link>
      </section>
    );
  }

  async function handleSupprimer() {
    if (!window.confirm(`Supprimer le film « ${film.titre} » ?`)) {
      return;
    }
    try {
      await supprimerFilm(film.id);
      retirerFavori(film.id);
      navigate("/films");
    } catch (erreurApi) {
      setErreurSuppression(erreurApi.message || "La suppression a échoué.");
    }
  }

  return (
    <section className="page detail-film">
      <Link to="/films" className="lien-retour">← Retour à la liste</Link>

      <div className="detail-contenu">
        <div className="detail-affiche">
          <Affiche src={film.affiche} titre={film.titre} />
        </div>

        <div className="detail-infos">
          <div className="detail-titre">
            <h1>{film.titre}</h1>
            <FavoriButton film={film} />
          </div>

          <dl className="detail-liste">
            <div><dt>Réalisateur</dt><dd>{film.realisateur}</dd></div>
            <div><dt>Genre</dt><dd>{film.genre}</dd></div>
            <div><dt>Année de sortie</dt><dd>{film.annee}</dd></div>
            <div><dt>Durée</dt><dd>{formaterDuree(film.duree)}</dd></div>
            <div><dt>Note</dt><dd className="detail-note">★ {film.note} / 10</dd></div>
          </dl>

          {erreurSuppression && <p className="erreur" role="alert">{erreurSuppression}</p>}

          <div className="detail-actions">
            <Link to={`/films/modifier/${film.id}`} className="bouton bouton-principal">Modifier</Link>
            <button type="button" className="bouton bouton-danger" onClick={handleSupprimer}>
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DetailFilm;
