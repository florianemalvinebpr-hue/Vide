export function ListeTailles() {
 const tailles = ["S", "M", "L", "XL"];
 return (
 <ul>
 {tailles.map((taille) => (
 <li key={taille}>{taille}</li>
 ))}
 </ul>
 );
}