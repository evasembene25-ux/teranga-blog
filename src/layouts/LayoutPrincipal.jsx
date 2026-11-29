import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";

export default function LayoutPrincipal() {
  const [favoris, setFavoris] = useState([]);

  return (
    <div className="app-layout">

      <header className="navbar">

        <Link to="/" className="logo">
          <img
            src="/logo-teranga-blog.png"
            alt="Teranga Blog"
          />
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>
            Accueil
          </NavLink>

          <NavLink to="/articles">
            Articles
          </NavLink>

          <NavLink to="/auteurs">
            Auteurs
          </NavLink>

          <NavLink to="/favoris">
            Favoris ({favoris.length})
          </NavLink>

          <NavLink to="/connexion">
            Connexion
          </NavLink>
        </nav>

      </header>

      <main className="main-content">
        <Outlet
          context={{ favoris, setFavoris }}
        />
      </main>

      <footer className="footer">
        <p>© 2026 Teranga Blog - Tous droits réservés.</p>
      </footer>

    </div>
  );
}