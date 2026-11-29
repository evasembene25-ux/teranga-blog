export default function EtatRequete({
  chargement,
  erreur,
  children,
}) {
  if (chargement) {
    return <p className="etat-chargement">Chargement en cours...</p>;
  }

  if (erreur) {
    return (
      <p className="etat-erreur">
        Une erreur est survenue : {erreur}
      </p>
    );
  }

  return children;
}