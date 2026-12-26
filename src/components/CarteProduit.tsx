import { formatPrix } from "../outils.ts";
import type { Produit } from "../types.ts";
type CarteProduitProps = {
 produit: Produit;
 quantiteDansPanier: number;
 onAjouter: (produit: Produit) => void;
};
export function CarteProduit({ produit, quantiteDansPanier, onAjouter }: CarteProduitProps) {
 const reste = produit.stock - quantiteDansPanier;
 const epuise = reste <= 0;
 return (
 <article className="carte">
 <h3>{produit.nom}</h3>
 prix : {formatPrix(produit.prix)}
 <p className="prix">{formatPrix(produit.prix)}</p>
 <p>Stock restant : {reste}</p>
 <button
  type="button"
  disabled={epuise}
  onClick={() => onAjouter(produit)}
 >
 {epuise ? "Épuisé" : "Ajouter au panier"}
 </button>
 </article>
 );
}
