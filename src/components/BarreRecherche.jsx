export default function BarreRecherche({ valeur, onChangement }) {
  return (
    <input
      type="text"
      className="champ"
      placeholder="Rechercher un article..."
      value={valeur}
      onChange={(e) => onChangement(e.target.value)}
    />
  );
}