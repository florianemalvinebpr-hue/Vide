type BadgeProps = {
 texte: string;
 couleur?: string; // ? : facultative
};
export function Badge({ texte, couleur = "#4f8ef7" }: BadgeProps) {
 return (
 <span className="badge" style={{ backgroundColor: couleur }}>
 {texte}
 </span>
 );
}