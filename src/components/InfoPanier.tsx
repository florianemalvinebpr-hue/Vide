type InfoPanierProps = {
 nombreArticles: number;
};
export function InfoPanier({ nombreArticles }: InfoPanierProps) {
 return (
 <div>
 {nombreArticles === 0 && <p>Votre panier est vide.</p>}
 <p>Panier : {nombreArticles} article(s)</p>
 </div>
 );
}