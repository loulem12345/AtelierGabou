# L'atelier de Gaby

Deux façons pour Gaby de trouver des idées de bricolage (carton, récup, expériences, cartes…).
Les deux lisent le même tableau Google de maman (onglets Vidéos, Fiches, Défis, Dessins) :
ajouter ou cacher une ligne dans le tableau suffit, sans toucher au code.

| Dossier | Quoi | Pour |
|---|---|---|
| `livre/` | **Le grand livre des activités** : un livre qu'on feuillette, avec sommaire, chapitres, une activité par page, fiches pas à pas, défi du jour, « Mes préférées » et carnet de créations | la tablette (à l'horizontale) |
| `atelier/` | **L'atelier de Gaby** : l'appli « j'ai 15 minutes / choisis un thème », sans défilement infini | le téléphone |

## Mise en ligne (Netlify)

Chaque dossier est un site Netlify à part, relié à ce dépôt GitHub :
- *Base directory* : `livre` (ou `atelier`)
- *Build command* : vide
- *Publish directory* : `livre` (ou `atelier`)

À chaque modification poussée sur `main`, Netlify remet le site en ligne tout seul.

## Ce qui reste sur l'appareil

Les pages vues, aimées, faites, écartées et les photos du carnet restent sur la tablette ou le téléphone
(navigateur), elles ne sont envoyées nulle part.
