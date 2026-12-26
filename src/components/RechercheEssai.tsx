import { useState } from "react";
export function RechercheEssai() {
 const [recherche, setRecherche] = useState("");
 const [categorie, setCategorie] = useState("toutes");
 return (
 <div>
 <input
 type="search"
 placeholder="Rechercher un produit"
 value={recherche}
 onChange={(evenement) => setRecherche(evenement.target.value)}
 />
 <select value={categorie} onChange={(evenement) => setCategorie(evenement.target.value)}>
 <option value="toutes">Toutes les catégories</option>
 <option value="vetements">Vêtements</option>
 <option value="chaussures">Chaussures</option>
 </select>
 <button type="button" onClick={() => setRecherche("")}>Effacer</button>
 <p>Vous cherchez : {recherche}</p>
 <p>Catégorie choisie : {categorie}</p>
 </div>
 );
}