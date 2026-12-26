type BienvenueProps = {
 prenom: string, nom: string, age: number;
};
export function Bienvenue({ prenom, nom, age }: BienvenueProps) {
 return (
  <h2>
   Bonjour {prenom} {nom}, vous avez {age} ans. Je vous souhaites le  bienvenue sur la mini-boutique !
  </h2>
 );
}

