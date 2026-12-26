import type { LignePanier, Produit } from "./types.ts";

// Ces fonctions ne modifient jamais le tableau reçu : elles en renvoient un nouveau.

export function ajouterAuPanier(panier: LignePanier[], produit: Produit): LignePanier[] {
  const quantiteActuelle = quantiteDans(panier, produit.id);
  if (quantiteActuelle >= produit.stock) {
    return panier;
  }
  if (quantiteActuelle === 0) {
    return [...panier, { produit, quantite: 1 }];
  }
  return panier.map((ligne) =>
    ligne.produit.id === produit.id ? { ...ligne, quantite: ligne.quantite + 1 } : ligne,
  );
}

export function changerQuantite(
  panier: LignePanier[],
  idProduit: number,
  ecart: number,
): LignePanier[] {
  const ligne = panier.find((ligne) => ligne.produit.id === idProduit);
  if (!ligne) {
    return panier;
  }

  const nouvelleQuantite = Math.min(ligne.produit.stock, ligne.quantite + ecart);
  if (nouvelleQuantite <= 0) {
    return retirerDuPanier(panier, idProduit);
  }

  return panier.map((ligne) =>
    ligne.produit.id === idProduit ? { ...ligne, quantite: nouvelleQuantite } : ligne,
  );
}

export function retirerDuPanier(panier: LignePanier[], idProduit: number): LignePanier[] {
  return panier.filter((ligne) => ligne.produit.id !== idProduit);
}

export function nombreArticles(panier: LignePanier[]): number {
  return panier.reduce((total, ligne) => total + ligne.quantite, 0);
}

export function totalPanier(panier: LignePanier[]): number {
  return panier.reduce((total, ligne) => total + ligne.produit.prix * ligne.quantite, 0);
}

export function quantiteDans(panier: LignePanier[], idProduit: number): number {
  const ligne = panier.find((ligne) => ligne.produit.id === idProduit);
  return ligne ? ligne.quantite : 0;
}