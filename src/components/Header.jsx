import { Link } from "react-router-dom";
import "./Header.css";

export const Header = () => {
  return (
    <header className="header">
      <Link to="/" className="header-marque" aria-label="Pellicule, retour à l'accueil">
        <span className="header-nom">Pellicule</span>
      </Link>
      <p className="header-slogan">Votre catalogue de films</p>
    </header>
  );
};
