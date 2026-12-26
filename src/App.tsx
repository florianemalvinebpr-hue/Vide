import { useState } from "react";
import { CarteProduit } from "./components/CarteProduit.tsx";
import { catalogue } from "./catalogue.ts";
import { formatPrix } from "./outils.ts";
import { ajouterAuPanier, nombreArticles, quantiteDans, totalPanier } from "./panier.ts";
import type { LignePanier, Produit } from "./types.ts";
import { Bienvenue } from "./components/Bienvenue.tsx";
function App() {
 const [panier, setPanier] = useState<LignePanier[]>([]);
 const [panierOuvert, setPanierOuvert] = useState(false);
 function ajouter(produit: Produit): void {
 setPanier((panierActuel) => ajouterAuPanier(panierActuel, produit));
 }
 const total = totalPanier(panier);
 const panierVide = nombreArticles(panier) === 0;
 return (
 <main>
 <h1>Mes essais React</h1>
 <div className="page">
 <section aria-label="Produits">
 <div className="grille">
 {catalogue.map((produit) => (
 <CarteProduit
  key={produit.id}
  produit={produit}
  quantiteDansPanier={quantiteDans(panier, produit.id)}
  onAjouter={ajouter}
 />
 ))}
 </div>
 </section>
 <aside className="panier" aria-label="Panier">
 <h2>Mon panier</h2>
 <p>Panier : {nombreArticles(panier)} article(s), total : {formatPrix(total)}</p>
 <button type="button" onClick={() => setPanierOuvert((ouvert) => !ouvert)}>
  {panierOuvert ? "Fermer le panier" : panierVide ? "Le panier est vide" : "Voir le panier"}
 </button>
 <button
  type="button"
  disabled={panierVide}
  onClick={() => setPanier([])}
 >
  Vider le panier
 </button>
 {panierOuvert && (
  panierVide ? (
   <p>Le panier est vide.</p>
  ) : (
   <ul>
    {panier.map((ligne) => (
     <li key={ligne.produit.id}>
      {ligne.produit.nom} : {formatPrix(ligne.produit.prix)} × {ligne.quantite} ={" "}
      {formatPrix(ligne.produit.prix * ligne.quantite)}
     </li>
    ))}
   </ul>
  )
 )}
 </aside>
 </div>
 <Bienvenue prenom="Martine" nom="Baépar" age={30} />
 </main>
 );
}
export default App