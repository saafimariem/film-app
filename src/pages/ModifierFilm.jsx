import { useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";
import FilmForm from "../components/FilmForm";

function ModifierFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { films, loading, error, modifierFilm } = useContext(FilmContext);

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
        <p>Impossible de modifier un film qui n'existe pas.</p>
        <Link to="/films" className="bouton bouton-principal">Retour à la liste</Link>
      </section>
    );
  }

  async function handleModifier(filmModifie) {
    await modifierFilm(film.id, filmModifie);
    navigate(`/films/${film.id}`);
  }

  return (
    <section className="page">
      <Link to={`/films/${film.id}`} className="lien-retour">← Retour aux détails</Link>
      <h1>Modifier « {film.titre} »</h1>
      <FilmForm
        key={film.id}
        filmAModifier={film}
        onSoumettre={handleModifier}
        libelleBouton="Enregistrer les modifications"
      />
    </section>
  );
}

export default ModifierFilm;
