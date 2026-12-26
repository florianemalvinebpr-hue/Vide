import { useState } from "react";
import { CarteProduit } from "./components/CarteProduit.tsx";
import { catalogue } from "./catalogue.ts";
import { formatPrix } from "./outils.ts";
import {
 ajouterAuPanier,
 changerQuantite,
 nombreArticles,
 quantiteDans,
 retirerDuPanier,
 totalPanier,
} from "./panier.ts";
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
     <li className="ligne-panier" key={ligne.produit.id}>
      <div className="controles-quantite">
       <button
        type="button"
        aria-label={`Diminuer la quantité de ${ligne.produit.nom}`}
        onClick={() =>
         setPanier((panierActuel) =>
          changerQuantite(panierActuel, ligne.produit.id, -1),
         )
        }
       >
        -
       </button>
       <span>{ligne.quantite}</span>
       <button
        type="button"
        aria-label={`Augmenter la quantité de ${ligne.produit.nom}`}
        disabled={ligne.quantite >= ligne.produit.stock}
        onClick={() =>
         setPanier((panierActuel) =>
          changerQuantite(panierActuel, ligne.produit.id, 1),
         )
        }
       >
        +
       </button>
      </div>
      <div>
       <strong>{ligne.produit.nom}</strong>
       <p>
        {formatPrix(ligne.produit.prix)} × {ligne.quantite} ={" "}
        {formatPrix(ligne.produit.prix * ligne.quantite)}
       </p>
      </div>
      <button
       type="button"
       onClick={() =>
        setPanier((panierActuel) => retirerDuPanier(panierActuel, ligne.produit.id))
       }
      >
       Retirer
      </button>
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