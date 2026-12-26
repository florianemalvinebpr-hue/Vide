export function ChampEcho() {
 return (
 <input
 type="search"
 placeholder="Tapez quelque chose"
 onChange={(evenement) => console.log(evenement.target.value)}
 />
 );
}