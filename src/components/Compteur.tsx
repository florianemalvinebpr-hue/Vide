import { useState } from "react";
export function Compteur() {
 const [valeur, setValeur] = useState(0);
 return (
 <div>
 <strong>{valeur}</strong>
 <button type="button" onClick={() => setValeur(valeur + 1)}>+</button>
 </div>
 );
}
