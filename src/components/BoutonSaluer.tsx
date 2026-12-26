export function BoutonSaluer() {
 function direBonjour(): void {
 console.log("Bonjour !");
 }
 function saluer(prenom: string): void {
 console.log(`Bonjour ${prenom} !`);
 }
 return (
 <div>
 <button type="button" onClick={direBonjour}>Dire bonjour</button>
 <button type="button" onClick={() => saluer("Awa")}>Saluer Awa</button>
 </div>
 );
}