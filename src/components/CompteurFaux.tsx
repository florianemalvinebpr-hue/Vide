export function CompteurFaux() {
 let valeur = 0;
 function ajouterUn(): void {
 valeur = valeur + 1;
 console.log("valeur dans la console :", valeur);
 }
 return (
 <div>
 <strong>{valeur}</strong>
 <button type="button" onClick={ajouterUn}>+</button>
 </div>
 );
}
