import { useState } from "react";
export function CompteurPlusTrois() {
 const [valeur, setValeur] = useState(0);
 function plusTroisFaux(): void {
 setValeur(valeur + 1);
 setValeur(valeur + 1);
 setValeur(valeur + 1);
 }
 function plusTroisJuste(): void {
 setValeur((ancienne) => ancienne + 1);
 setValeur((ancienne) => ancienne + 1);
 setValeur((ancienne) => ancienne + 1);
 }
 return (
 <div>
 <strong>{valeur}</strong>
 <button type="button" onClick={plusTroisFaux}>+3 (faux)</button>
 <button type="button" onClick={plusTroisJuste}>+3 (juste)</button>
 </div>
 );
}
