# Au Petit Village – Projet Angular

Petit projet d'exercice où j'ai dû utiliser du routing, un service pour récupérer les données, et des pipes pour trier/rechercher les produits. J'ai aussi fait une page produit avec `ActivatedRoute` et un peu de responsive.

## Comment lancer le projet
1. Avoir Node installé.
2. Installer Angular CLI si besoin : `npm install -g @angular/cli`
3. Dans le dossier, faire : `npm install`
4. Lancer : `npm start` (ou `ng serve`)  
   → ensuite ouvrir http://localhost:4200

## Structure du projet
- **app.routes.ts** : les 3 routes (accueil, produit/:id, à-propos)
- **/home** : page principale avec catalogue + recherche + tri
- **/product** : page avec les détails du produit choisi
- **/about** : petit texte
- **/services/products.service.ts** : les données + méthode pour récupérer 1 produit
- **/header** et **/footer** : affichés sur toutes les pages
- **/pipes** : `sortByPrice` et `filterByName`

## Notes
- Pour la police j’ai mis Poppins (à la base ça devait être Bubbleboddy mais elle ne fonctionne pas partout).
- Couleurs utilisées : `#FF00D3`, `#FFD000`, `#151217`, `#DA008E`
- Les images sont juste des placeholders libres de droit.


