# FloraDesk

Petite application web pour gérer l'inventaire d'une pépinière (plantes d'intérieur, aromatiques, arbres fruitiers...). Elle remplace le suivi sur papier : on voit le stock, les alertes et la météo au même endroit.

Écrite en HTML, CSS et JavaScript pur, sans framework.

- Démo : [lien à ajouter]
- Jira : [lien à ajouter]

## Ce que fait l'application

- Charge les plantes depuis `plants.json` et les affiche en cartes
- Ajouter, modifier et supprimer une plante (avec confirmation avant suppression)
- Badge "Stock critique" quand la quantité est de 5 ou moins
- KPIs : nombre de références, quantité totale, valeur du stock en DH
- Recherche par nom, filtre par catégorie, tri par nom, prix ou quantité
- Météo d'une ville (API Open-Meteo) avec un conseil d'arrosage
- Messages clairs pour le  chargement, les erreurs et les listes vides

## Lancer le projet

```bash
git clone [url du repo]
cd floradesk
npx  serve .
```

Il faut passer par un serveur local (Live Server, `npx serve`...) : ouvrir `index.html` directement ne marche pas, car `fetch` est bloqué sur `file://`.

## Organisation du code

```
index.html
plants.json
css/style.css
js/
  main.js         événements
  api.js          appels fetch (JSON + météo)
  render.js       affichage dans le DOM
  validation.js   Regex des formulaires
```

J'ai séparé les données, les appels API et l'affichage pour garder des fonctions courtes et faciles à relire.

## Choix techniques

- Les plantes sont gardées dans un tableau en mémoire, et le DOM est redessiné à chaque changement.
- Formulaires validés par Regex, avec un message d'erreur sous chaque champ.
- Page responsive (mobile, tablette, desktop), balises sémantiques, labels sur les champs et navigation au clavier.

## Git

Branches `main` et `develop`, commits conventionnels (`feat:`, `fix:`, `docs:`), répartis sur les 5 jours.

## Bonus

- [ ] localStorage (inventaire + dernière ville)
- [ ] Déploiement en ligne

## Auteur

Said, YouCode
