import { formatPrix } from "../outils.ts";


export function Essai() {
 const nom = "Boubou brodé";
 const prix = 25000;

 return (
  <div>
              {/* Règle 1 : les accolades insèrent du TypeScript */}
   
    <p>{nom} coûte {prix} F CFA</p>
    <p>Avec livraison : {prix + 2000}</p>
    <p className="prix">{formatPrix(prix)}</p>
    <label htmlFor="quantite"> Quantité : </label>
    <input id="quantite" type="number" />
    <br />
    <span style={{ backgroundColor: "crimson", color: "white" }}>Promo</span>
  </div>
 );
}
