import { useState } from "react";
import { CarteProduit } from "./components/CarteProduit.tsx";
import { catalogue } from "./catalogue.ts";
import { formatPrix } from "./outils.ts";
import { ajouterAuPanier, nombreArticles, totalPanier } from "./panier.ts";
import type { LignePanier, Produit } from "./types.ts";
import { Bienvenue } from "./components/Bienvenue.tsx";
function App() {
 const [panier, setPanier] = useState<LignePanier[]>([]);
 function ajouter(produit: Produit): void {
 setPanier((panierActuel) => ajouterAuPanier(panierActuel, produit));
 }
 const total = totalPanier(panier);
 return (
 <main>
 <h1>Mes essais React</h1>
 <p>Panier : {nombreArticles(panier)} article(s), total : {formatPrix(total)}</p>
 <div className="grille">
 {catalogue.map((produit) => (
 <CarteProduit key={produit.id} produit={produit} onAjouter={ajouter} />
 ))}
 </div>
 <Bienvenue prenom="Jean" nom="Dupont" age={30} />
 </main>
 );
}
export default App