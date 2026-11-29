import { Link } from "react-router";

export default function Introuvable() {
  return (
    <section className="carte">
      <h1>404 - Page introuvable</h1>

      <p>
        Désolé, la page que vous recherchez n'existe pas
        ou a été déplacée.
      </p>

      <Link to="/" className="bouton">
        Retour à l'accueil
      </Link>
    </section>
  );
}