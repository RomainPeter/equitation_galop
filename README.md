# Équi — Mes Galops 1, 2 et 3

Application d'apprentissage des connaissances des Galops 1, 2 et 3 (cheval et poney), pensée pour une enfant sur tablette : consignes lues à voix haute, gros boutons, photos, jeux. Elle fonctionne hors ligne, sans compte, sans publicité et sans envoi de données.

Application indépendante, non officielle. Elle ne délivre aucun Galop et ne remplace pas l'enseignant : les gestes s'apprennent et se valident au club.

Site : <https://romainpeter.github.io/equitation_galop/>

## Contenu

| | Chapitres | Notions |
|---|---|---|
| Galop 1 | 15 | 139 |
| Galop 2 | 20 | 115 |
| Galop 3 | 19 | 117 |
| **Total** | **54** | **371** |

- **Apprendre** : une leçon courte, puis la question correspondante, avec la correction expliquée.
- **Séance du jour** : 10 notions, mêlant les révisions arrivées à échéance et des nouveautés (répétition espacée). Elle suit le Galop préparé, choisi pour chaque enfant dans l'espace adulte (onglet « Réglages ») ; visiter un autre Galop ne le change pas.
- **Examen blanc** : 30 questions réparties sur tous les chapitres d'un Galop, correction à la fin, sans chronomètre.
- **8 jeux** : explorer les photos, trier, remettre dans l'ordre, paires, reconnaître le pas, le trot et le galop à l'oreille, poser les quatre pieds, figures de manège, priorités en carrière.
- **Galops Poneys** : correspondance indicative avec les Galops Poneys de Bronze, d'Argent et d'Or.
- **Espace adulte** (appui long de 2 secondes) : suivi, profils pour plusieurs enfants, voix et sons, texte agrandi, gestes à faire valider au club, sauvegarde, sources et crédits.

## Installer sur la tablette

1. Ouvrir le site dans Edge ou Chrome, avec Internet.
2. Menu du navigateur, puis « Ajouter à l'écran d'accueil » ou « Installer l'application ».
3. Dans l'espace adulte, onglet « À propos », attendre « Prête hors ligne ».

La voix est celle de la tablette : vérifier qu'une voix française est installée dans les réglages Android (« Synthèse vocale »).

### Mettre à jour

L'application télécharge la nouvelle version en arrière-plan et affiche « Une nouvelle version est prête ». Toucher « Mettre à jour ».

Depuis la première version, qui n'affiche pas ce message : ouvrir l'application avec Internet, la fermer complètement, puis la rouvrir.

## Progression et sauvegarde

La progression reste dans le navigateur de l'appareil. La progression de la première version est reprise automatiquement, et l'ancienne sauvegarde n'est pas modifiée. Effacer les données du navigateur efface la progression : exporter un fichier de temps en temps (espace adulte, onglet « Sauvegarde »).

## Développement

Site statique sans étape de compilation : HTML, CSS et modules JavaScript, sans dépendance à l'exécution.

```sh
npm install        # uniquement pour les tests dans le navigateur (Playwright)
npm run serve      # http://127.0.0.1:8766
npm run build      # régénère sw.js (à faire après toute modification)
npm test           # contenu, logique, sauvegarde, hors ligne
npm run e2e        # parcours complet dans Edge ou Chrome (quelques minutes)
```

`npm run e2e` ouvre trois formats d'écran (tablette portrait et paysage, téléphone) et contrôle chaque notion, les jeux, les examens, l'espace adulte, la reprise de l'ancienne sauvegarde et le mode hors ligne serveur coupé. `npm run e2e -- --quick` n'ouvre qu'une notion sur neuf. Pour ajouter le contrôle d'accessibilité, installer `axe-core`.

### Organisation

| Dossier | Rôle |
|---|---|
| `content/` | cartes (`galop1.js`, `galop2.js`, `galop3.js`), jeux, savoir-faire, zones à toucher, sources |
| `js/` | navigation, séances, jeux, écrans, sauvegarde, voix |
| `assets/` | photos, crédits, polices |
| `tools/` | hors ligne, photos, icônes, serveur, parcours navigateur |
| `tests/` | contrôles automatiques |

### Ajouter ou corriger une notion

Une carte est une ligne : identifiant, titre, leçon, question, bonne réponse, mauvaises réponses, options.

```js
['sens_02', 'Derrière lui', 'Juste derrière lui, le poney ne voit pas. On le prévient.',
 'Où le poney ne voit-il pas bien ?', 'Juste derrière lui', ['Sur son côté gauche', 'Sur son côté droit'],
 { src: 'GUIDE2', img: 'breed:fjord', why: 'Explication facultative.' }],
```

- Ne jamais changer l'identifiant d'une carte existante : la progression y est attachée.
- `src` renvoie à une entrée de `content/sources.js`.
- Puis `npm run build` et `npm test`.

### Ajouter une photo

Ajouter son sujet et son titre Wikimedia Commons dans `tools/photo-picks.json`, puis `python tools/fetch_photos.py` (modules `requests` et `Pillow`). Seules les licences libres sont acceptées ; auteur, licence et source sont enregistrés dans `assets/photos/credits.json` et affichés dans l'application.

## Sources

- [FFE, programme officiel des Galops 1 à 7](https://www.ffe.com/media/8850/download)
- Guides fédéraux FFE, extraits : [Galop 1](https://www.ffe.com/system/files/presse/guides-federaux/GALOP_1_GUIDE_FEDERAL_EXTRAITS.pdf), [Galop 2](https://www.ffe.com/system/files/presse/guides-federaux/GALOP_2_GUIDE_FEDERAL_EXTRAITS.pdf), [Galop 3](https://www.ffe.com/system/files/presse/guides-federaux/GALOP_3_GUIDE_FEDERAL_EXTRAITS.pdf)
- [FFE, règlement des Galops Poneys](https://www.ffe.com/media/8835/download)
- [IFCE équipédia](https://equipedia.ifce.fr)

La source de chaque notion est affichée sous la leçon (« Pour l'adulte »).

## Limites connues

- Le programme officiel nomme les notions sans toujours en donner la formulation : les leçons sont rédigées pour un enfant et méritent une relecture par un enseignant.
- Les notions marquées « usage courant en club » sont des conventions qui peuvent varier d'un club à l'autre.
- Certaines images sont dessinées (abreuvoir, figures de manège) ; les contre-sanglons n'ont pas de photo.
- La qualité de la voix dépend de l'appareil.

## Licences

Photos : licences libres détaillées dans `assets/photos/credits.json`. Polices Andika et Fredoka : SIL Open Font License (textes dans `assets/fonts/`).
