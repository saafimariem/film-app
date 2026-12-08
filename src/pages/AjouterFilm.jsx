import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FilmContext } from "../context/FilmContext";
import FilmForm from "../components/FilmForm";

function AjouterFilm() {
  const { ajouterFilm } = useContext(FilmContext);
  const navigate = useNavigate();

  async function handleAjouter(film) {
    await ajouterFilm(film);
    navigate("/films");
  }

  return (
    <section className="page">
      <Link to="/films" className="lien-retour">← Retour à la liste</Link>
      <h1>Ajouter un film</h1>
      <FilmForm onSoumettre={handleAjouter} libelleBouton="Ajouter le film" />
    </section>
  );
}

export default AjouterFilm;
