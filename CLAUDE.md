# CLAUDE.md — Portfolio de Maël Sohier

Refonte de `maelsohier.github.io`. ASCII = langage d'illustration (pas un faux terminal), sobre et professionnel, avec une touche **trail** et une partie **photo**. Priorité de contenu : cursus et projets, puis trail, puis photo. Maël travaille sous **Fedora + VS Code** ; il a des bases de code (réseau et télécoms) et apprend le web design.

## Règles
- Réponds en **français**. Maël donne la direction. **Demande avant de changer** ce qui est listé en « Décisions ».
- Rendu **professionnel**, jamais « généré par IA » ni « fait par un débutant » : une idée forte par partie, finitions soignées, pas d'effets gadgets.
- **N'invente rien** sur son parcours (libellés `[formation]`, `[projet]`, `[à compléter]`). Ne génère **jamais** de visage ; ne modifie pas le portrait.
- **Teste dans un vrai navigateur** avant de dire que c'est fini (`python3 -m http.server`, puis http://localhost:8000), en clair et en sombre, desktop et mobile. Dis ce que tu as vérifié.
- Améliorations ciblées, pas de réécriture complète. Une proposition cohérente, une seule question à la fin.

## Fichiers
- `index.html` : **source de vérité**, page unique (~1,3 Mo : le portrait est intégré en base64 dans le CSS, deux longues lignes `data:image/png;base64,…` → ne pas les lire ni les modifier). Cherche **`EDIT:`** : chaque endroit à remplir est annoté.
- `photos/` : `01.jpg` et `02.jpg` (copies web optimisées, originaux dans `../archives/photos-originaux/`) ; `03.jpg` à `06.jpg` manquantes (un cadre explique la photo manquante). Anciennes versions : `../archives/versions/`.
- `docs/` : maquettes Figma de Maël (3 palettes), image source du portrait, captures du rendu 3D validé.

## Décisions (ne pas changer sans demande)
- **Style** : très grand nom ; titres Inter 800 contre annotations JetBrains Mono ; libellés `[ … ]`, chemins `~/portfolio > …`.
- **Palettes** : mono, bleu, bordeaux, chacune clair/sombre (`data-palette`, `data-theme` sur `<html>`). Toutes restent disponibles (pastilles + clair/sombre, avec bordure et coche ✓ sur le choix actif). Trail : **vert jade** (#008f5d clair / #2fe3a0 sombre), jamais kaki.
- **Immersif (validé déc. 2026)** : **sombre par défaut** (le choix du visiteur est mémorisé) ; un seul effet fort par partie, porté par le défilement ; grain + vignette très légers (`body::after`). Chaque effet a un repli statique (mouvement réduit, écran trop bas, librairie absente).
- **Pas de séparateurs pleine largeur** ; **chaque partie a une forme différente**.
- **Porte d'entrée** (`#gate`) : chargement ~1,7 s, on « monte la crête » en défilant (ou clic / Entrée), la porte se relève. Une fois par onglet (`sessionStorage 'ms-gate'`). Ne pas la retirer.
- **Accueil, dans l'ordre** : nom + portrait ASCII · Cursus en **carrousel** · Projets en **liste index mise en scène** (fixée à l'écran, le projet actif s'allume et son dessin ASCII se trace ; repli : liste simple avec aperçu au survol ; Signal/Trame/Index fictifs) · Photo en **pellicule sombre** (le défilement fait avancer le film, la photo active passe du N&B à la couleur) · À propos en **paragraphe qui s'allume mot à mot** · Trail = **aperçu 3D** (relief + trace qui se dessine) qui est seulement un lien · Contact en **grande phrase** révélée ligne par ligne, puis les icônes des réseaux.
- **Portrait vivant** : les caractères s'écartent autour du curseur et se rassemblent à l'entrée (canvas `.pimg canvas`). L'image source n'est jamais modifiée ; le masque CSS d'origine sert de repli.
- **Terrain ASCII** (canvas `#f`) : courbes de niveau en caractères, creusées autour des `.q` et de tous les textes (liste `qs`), réagit au curseur. Discret.
- **Trace de l'accueil** : tracé irrégulier au milieu de la page, fin, derrière le texte, dessiné au défilement (`#mt`, `build()`, `upd()`), découpé en tronçons pour rester fluide.
- **Page trail** : vue séparée sur `#trail` (`route()`, `#trailv`), hors du flux principal. **Relief 3D plein écran** (Three.js) : courbes de niveau jade, trace en tube qui avance au défilement, caméra qui suit puis dézoome à la fin, 3 repères (`[course]`, `[sortie]`, `[objectif]`), profil d'altitude synchronisé. Tracé d'illustration (un GPX réel pourra remplacer `#gp`). Sans WebGL : repli sur la carte 2D.
- **Repères UX validés** : bouton « contact » fixe dans le menu ; erreurs qui expliquent la cause ; position conservée au retour de la page trail ; choix sélectionnés évidents (bordure + coche) ; lignes courtes. Futurs champs de formulaire : libellé **au-dessus**, erreurs explicites.

## Librairies (CDN jsDelivr, versions fixées, empreintes SRI)
GSAP 3.15.1 + ScrollTrigger (apparitions, inertie de la trace), Lenis 1.3.30 (défilement fluide, synchronisé avec ScrollTrigger, démarre après la porte), Three.js 0.187.0 (module + importmap). Tout respecte `prefers-reduced-motion` et le site reste utilisable si une librairie ne charge pas. Maël accepte Node/npm si c'est utile : prochaines pistes possibles **Vite** puis **Astro** — demander avant de migrer.

## Pièges
- Ne jamais enregistrer la page depuis un navigateur ou un hébergeur (Cloudflare injecte `cdn-cgi`, `rocket-loader`, `type="…-text/javascript"` qui **cassent le JS**). Éditer `index.html` source.
- Le relief (`th()`) est compressé en douceur : ne pas réintroduire d'écrêtage, sinon les zones plates s'affichent en aplats gris.

- Les scènes (`.stg` projets, `.reel` photo) allongent la page : tout ce qui se recalcule à chaque image doit rester léger. Après un changement de hauteur, émettre `resize`.

## À demander à Maël
Vraie trace GPX ? Vraies photos ? Cursus, projets réels, e-mail, liens. Palette finale ou choix laissé au visiteur. Lettres « MAËL » en 3D sur l'accueil (piste proposée, non validée).
