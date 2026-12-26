import { formatPrix } from "../outils.ts";
type FicheProps = {
 nom: string;
 prix: number;
};
export function Fiche({ nom, prix }: FicheProps) {
 return (
 <p>
 {nom} : {formatPrix(prix)}
 </p>
 );
}
