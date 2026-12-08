import { useState } from "react";
import { GENRES } from "../data/genres";
import Affiche from "./Affiche";
import "./FilmForm.css";

function estUrlValide(texte) {
  try {
    const url = new URL(texte);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function estNombreInvalide(valeur) {
  return String(valeur).trim() === "" || isNaN(Number(valeur));
}

function FilmForm({ filmAModifier, onSoumettre, libelleBouton }) {
  const [titre, setTitre] = useState(filmAModifier?.titre || "");
  const [realisateur, setRealisateur] = useState(filmAModifier?.realisateur || "");
  const [genre, setGenre] = useState(filmAModifier?.genre || "");
  const [annee, setAnnee] = useState(filmAModifier?.annee ?? "");
  const [duree, setDuree] = useState(filmAModifier?.duree ?? "");
  const [note, setNote] = useState(filmAModifier?.note ?? "");
  const [affiche, setAffiche] = useState(filmAModifier?.affiche || "");

  const [erreurs, setErreurs] = useState({});
  const [erreurApi, setErreurApi] = useState("");
  const [envoiEnCours, setEnvoiEnCours] = useState(false);

  const genresDisponibles =
    genre && !GENRES.includes(genre) ? [...GENRES, genre] : GENRES;

  function valider() {
    const nouvellesErreurs = {};
    const anneeActuelle = new Date().getFullYear();

    if (titre.trim() === "") {
      nouvellesErreurs.titre = "Le titre est obligatoire.";
    }

    if (realisateur.trim() === "") {
      nouvellesErreurs.realisateur = "Le réalisateur est obligatoire.";
    }

    if (genre === "") {
      nouvellesErreurs.genre = "Veuillez sélectionner un genre.";
    }

    if (
      estNombreInvalide(annee) ||
      !Number.isInteger(Number(annee)) ||
      Number(annee) < 1888 ||
      Number(annee) > anneeActuelle
    ) {
      nouvellesErreurs.annee = `L'année doit être un nombre entre 1888 et ${anneeActuelle}.`;
    }

    if (estNombreInvalide(duree) || Number(duree) <= 0) {
      nouvellesErreurs.duree = "La durée doit être un nombre strictement positif (en minutes).";
    }

    if (estNombreInvalide(note) || Number(note) < 0 || Number(note) > 10) {
      nouvellesErreurs.note = "La note doit être un nombre compris entre 0 et 10.";
    }

    if (!estUrlValide(affiche.trim())) {
      nouvellesErreurs.affiche = "Saisissez une URL d'image valide (ex. : https://...).";
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErreurApi("");

    if (!valider()) {
      return;
    }

    const film = {
      titre: titre.trim(),
      realisateur: realisateur.trim(),
      genre,
      annee: Number(annee),
      duree: Number(duree),
      note: Number(note),
      affiche: affiche.trim(),
    };

    setEnvoiEnCours(true);
    try {
      await onSoumettre(film);
    } catch (erreur) {
      setErreurApi(erreur.message || "L'enregistrement a échoué. Réessayez.");
      setEnvoiEnCours(false);
    }
  }

  return (
    <form className="film-form" onSubmit={handleSubmit} noValidate>
      <div className="champ">
        <label htmlFor="titre">Titre</label>
        <input
          id="titre"
          name="titre"
          type="text"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          aria-invalid={Boolean(erreurs.titre)}
        />
        {erreurs.titre && <p className="erreur" role="alert">{erreurs.titre}</p>}
      </div>

      <div className="champ">
        <label htmlFor="realisateur">Réalisateur</label>
        <input
          id="realisateur"
          name="realisateur"
          type="text"
          value={realisateur}
          onChange={(e) => setRealisateur(e.target.value)}
          aria-invalid={Boolean(erreurs.realisateur)}
        />
        {erreurs.realisateur && <p className="erreur" role="alert">{erreurs.realisateur}</p>}
      </div>

      <div className="champ">
        <label htmlFor="genre">Genre</label>
        <select
          id="genre"
          name="genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          aria-invalid={Boolean(erreurs.genre)}
        >
          <option value="">Choisir un genre</option>
          {genresDisponibles.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        {erreurs.genre && <p className="erreur" role="alert">{erreurs.genre}</p>}
      </div>

      <div className="rangee-trois">
        <div className="champ">
          <label htmlFor="annee">Année de sortie</label>
          <input
            id="annee"
            name="annee"
            type="number"
            value={annee}
            onChange={(e) => setAnnee(e.target.value)}
            aria-invalid={Boolean(erreurs.annee)}
          />
          {erreurs.annee && <p className="erreur" role="alert">{erreurs.annee}</p>}
        </div>

        <div className="champ">
          <label htmlFor="duree">Durée (minutes)</label>
          <input
            id="duree"
            name="duree"
            type="number"
            value={duree}
            onChange={(e) => setDuree(e.target.value)}
            aria-invalid={Boolean(erreurs.duree)}
          />
          {erreurs.duree && <p className="erreur" role="alert">{erreurs.duree}</p>}
        </div>

        <div className="champ">
          <label htmlFor="note">Note (sur 10)</label>
          <input
            id="note"
            name="note"
            type="number"
            step="0.1"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            aria-invalid={Boolean(erreurs.note)}
          />
          {erreurs.note && <p className="erreur" role="alert">{erreurs.note}</p>}
        </div>
      </div>

      <div className="champ">
        <label htmlFor="affiche">URL de l'affiche</label>
        <input
          id="affiche"
          name="affiche"
          type="url"
          placeholder="https://..."
          value={affiche}
          onChange={(e) => setAffiche(e.target.value)}
          aria-invalid={Boolean(erreurs.affiche)}
        />
        {erreurs.affiche && <p className="erreur" role="alert">{erreurs.affiche}</p>}
        {estUrlValide(affiche.trim()) && (
          <div className="apercu-affiche">
            <Affiche src={affiche.trim()} titre={titre || "sans titre"} />
          </div>
        )}
      </div>

      {erreurApi && <p className="erreur erreur-api" role="alert">{erreurApi}</p>}

      <button type="submit" className="bouton bouton-principal" disabled={envoiEnCours}>
        {envoiEnCours ? "Enregistrement…" : libelleBouton}
      </button>
    </form>
  );
}

export default FilmForm;
