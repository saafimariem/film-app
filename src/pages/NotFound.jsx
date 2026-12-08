import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="message">
      <h1>404</h1>
      <p>Page introuvable. L'adresse saisie n'existe pas.</p>
      <Link to="/" className="bouton bouton-principal">Retour à l'accueil</Link>
    </section>
  );
}

export default NotFound;
