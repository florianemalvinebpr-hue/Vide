import { useState } from "react";
import { catalogue } from "../catalogue.ts";
import type { LignePanier } from "../types.ts";
export function PanierEssai() {
 const [panier, setPanier] = useState<LignePanier[]>([]);
 const boubou = catalogue[0];
 function ajouterJuste(): void {
 setPanier((panierActuel) => [
  ...panierActuel,
  { produit: boubou, quantite: 1 },
 ]);
 }
 function ajouterFaux(): void {
 panier.push({ produit: boubou, quantite: 1 }); // on MODIFIE le tableau existant
 setPanier(panier); // on redonne le MÊME tableau
 }
 return (
 <div>
 <p>{panier.length} ligne(s) dans le panier</p>
 <button type="button" onClick={ajouterJuste}>Ajouter (juste)</button>
 <button type="button" onClick={ajouterFaux}>Ajouter (faux)</button>
 </div>
 );
}