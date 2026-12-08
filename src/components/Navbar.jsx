import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { FavorisContext } from "../context/FavorisContext";
import "./Navbar.css";

export const Navbar = () => {
  const { nombreFavoris } = useContext(FavorisContext);

  return (
    <nav className="navbar" aria-label="Navigation principale">
      <NavLink to="/" end>Accueil</NavLink>
      <NavLink to="/films" end>Films</NavLink>
      <NavLink to="/films/ajouter">Ajouter un film</NavLink>
      <NavLink to="/favoris" className="lien-favoris">
        Mes favoris
        <span className="badge-favoris" aria-label={`${nombreFavoris} favoris`}>{nombreFavoris}</span>
      </NavLink>
    </nav>
  );
};
