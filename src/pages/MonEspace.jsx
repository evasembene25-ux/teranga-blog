import { Link, useOutletContext } from "react-router";

export default function MonEspace() {
  const { favoris } = useOutletContext();

  return (
    <section>
      <h1>Mon espace</h1>

      <div className="carte">
        <h2>Bienvenue sur votre espace personnel !</h2>

        <p>
          Retrouvez ici vos informations et vos articles favoris.
        </p>

        <p>
          <strong>Nombre d'articles favoris :</strong> {favoris.length}
        </p>

        <Link to="/favoris">Consulter mes favoris</Link>
      </div>

      <p>
        Vous n'êtes pas encore connecté.
        {" "}
        <Link to="/connexion">Se connecter</Link>
      </p>
    </section>
  );
}