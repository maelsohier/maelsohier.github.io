# CLAUDE.md — Portfolio de Maël Sohier

Refonte de `maelsohier.github.io`. ASCII = langage d'illustration (pas un faux terminal), sobre et professionnel, avec une touche **trail** et une partie **photo**. Priorité de contenu : cursus et projets, puis trail, puis photo. Maël travaille sous **Fedora + VS Code** ; il a des bases de code (réseau et télécoms) et apprend le web design.

## Règles
- Réponds en **français**. Maël donne la direction. **Demande avant de changer** ce qui est listé en « Décisions ».
- Rendu **professionnel**, jamais « généré par IA » ni « fait par un débutant » : une idée forte par partie, finitions soignées, pas d'effets gadgets.
- **N'invente rien** sur son parcours (libellés `[formation]`, `[projet]`, `[à compléter]`). Ne génère **jamais** de visage ; ne modifie pas le portrait.
- **Teste dans un vrai navigateur** avant de dire que c'est fini (`npm run dev`, puis http://localhost:4321 ; et le site final : `npm run build && npm run preview`, même adresse), en clair et en sombre, desktop et mobile. Dis ce que tu as vérifié.
- **Design (validé le 15 déc. 2026, vaut pour tout le projet)** : oser sortir un peu de la DA avec des motifs (trame de points, vagues, flux de bits…) et des animations, inspirés de ahmetbugra.com, sybiosme.com, Premotio (onepagelove), dark.design, darkmodedesign.com ; éviter tout ce qui ressemble à un « bloc posé » sur le fond. Toujours lisible, fluide (dessiner seulement ce qui est visible) et avec un repli en mouvement réduit.
- Améliorations ciblées, pas de réécriture complète. Une proposition cohérente, une seule question à la fin.

## Fichiers (projet Astro, migré déc. 2026)
- `npm install` une fois, puis `npm run dev` (aperçu qui se recharge seul), `npm run build` (site final dans `dist/`, à ne jamais éditer), `npm run preview` (sert `dist/`). Astro 7 lance `dev`/`preview` en arrière-plan : `npx astro dev stop` / `npx astro preview stop` pour les arrêter.
- `src/pages/index.astro` assemble l'accueil ; `src/pages/projets/[slug].astro` crée une page par projet (`/projets/infra/`…) ; la partie anglaise est sur l'accueil (`English.astro`, `#english` : globe `src/js/globe.js`, vidéo YouTube chargée seulement au clic ; `public/english-profile.html` redirige l'ancienne adresse vers `/#english`). `src/layouts/Base.astro` contient `<head>` (avec le petit script anti-flash du thème, `is:inline`, qui doit y rester) et charge `src/main.js` sur l'accueil, `src/sous-page.js` (palettes et clair/sombre seulement, pas de porte) sur les autres pages. `EnTete` prend `racine="/"` hors de l'accueil.
- `src/components/` : une partie par fichier (Porte, EnTete, Accueil, Etudes, Experiences, Projets, English, Photo, APropos, LienTrail, Contact, PiedDePage, PageTrail). Cherche **`EDIT:`** : chaque endroit à remplir est annoté.
- **Contenu** dans `src/content/` (champs vérifiés par `src/content.config.js`, erreurs en français) : `projets/*.md` (en-tête ; dessin ASCII dans un bloc ``` ``` ; puis le texte de la page du projet), `etudes/*.md` (cartes du carrousel, dessin sous l'en-tête), `experiences.yaml` (alternance ou stage, ordre = numéro de l'id), `photos.yaml`, `liens.yaml` (url vide = lien grisé ; `cv_fr`, `cv_en`). Les dessins sont relus tels quels par `src/lib/dessin.js` pour garder les espaces. PDF dans `public/documents/`. Le titre « N projets fictifs » se calcule seul (`fictif: true`).
- `src/assets/photos/` : `01.jpg` et `02.jpg` (copies de travail, originaux dans `../archives/photos-originaux/`), déclinées en WebP à 6 largeurs par `astro:assets` ; `03.jpg` à `06.jpg` manquantes (un cadre l'explique, la construction le signale).
- `src/style.css` : tout le CSS. `src/assets/portrait.png` : le portrait ASCII (utilisé comme masque CSS, ne pas le modifier).
- `src/main.js` charge, dans l'ordre : `src/js/site.js` (cœur : terrain, thème, page trail 2D, trace, carrousel, porte… parties qui partagent des variables), `projets.js`, `pellicule.js`, `animations.js`, `defilement.js`, puis `trail3d.js` à part (Three.js, chargé après le reste). `src/js/gsap.js` enregistre ScrollTrigger une seule fois : importer GSAP depuis ce fichier.
- Les parties communiquent par quelques variables globales (`window.__th`, `__lenis`, `__smp`, `__trailPts`, `__trail3d`, `__lh`) et l'événement `trail-ready`.
- `docs/` : maquettes Figma de Maël (3 palettes), image source du portrait, captures du rendu 3D validé. Anciennes versions : `../archives/versions/`.

## Décisions (ne pas changer sans demande)
- **Style** : très grand nom ; titres Inter 800 contre annotations JetBrains Mono ; libellés `[ … ]`, chemins `~/portfolio > …`.
- **Palettes** : mono, bleu, bordeaux, chacune clair/sombre (`data-palette`, `data-theme` sur `<html>`). Toutes restent disponibles (pastilles + clair/sombre, avec bordure et coche ✓ sur le choix actif). Trail : **vert jade** (#008f5d clair / #2fe3a0 sombre), jamais kaki.
- **Immersif (validé déc. 2026)** : **palette mono (noir) en sombre par défaut** (demandé par Maël le 15 déc. 2026 ; le choix du visiteur est mémorisé) ; un seul effet fort par partie, porté par le défilement ; grain + vignette très légers (`body::after`). Chaque effet a un repli statique (mouvement réduit, écran trop bas, librairie absente).
- **Pas de séparateurs pleine largeur** ; **chaque partie a une forme différente**.
- **Porte d'entrée** (`#gate`) : chargement ~1,7 s, on « monte la crête » en défilant (ou clic / Entrée), la porte se relève. Une fois par onglet (`sessionStorage 'ms-gate'`). Ne pas la retirer.
- **Accueil, dans l'ordre** : nom + portrait ASCII · Études en **carrousel** · Expériences en **journal** façon `git log` (fond animé visible derrière les lignes, pas de zone creusée ; repère ALTERNANCE plein / STAGE en contour, demandé par Maël le 15 déc. 2026 ; on dit « alternance », jamais « apprentissage ») · Projets en **liste index mise en scène** (fixée à l'écran, le projet actif s'allume et son dessin ASCII se trace ; repli : liste simple avec aperçu au survol ; titres d'un mot, la description tient en 4 lignes sur mobile, lien facultatif à la fin) · Photo en **pellicule sombre** (le défilement fait avancer le film, la photo active passe du N&B à la couleur) · À propos en **paragraphe qui s'allume mot à mot** · English : **globe en trame de points** qui tourne (satellite en orbite, accélère au défilement), vidéo et CV en anglais (demandé par Maël le 15 déc. 2026 : une partie, pas une page ; **pas de bouton EN/FR** dans le menu, ça ferait croire à une traduction) · Trail = **aperçu 3D** (relief + trace qui se dessine) qui est seulement un lien · Contact en **grande phrase** révélée ligne par ligne, puis les icônes des réseaux.
- **Portrait fixe** : l'animation des caractères autour du curseur a été essayée puis retirée (trop lourde). Ne pas la remettre.
- **Terrain ASCII** (canvas `#f`) : courbes de niveau en caractères, réagit au curseur. Discret. **Transparence (validée le 15 déc. 2026)** : les blocs de texte ne creusent plus le terrain, il reste visible derrière eux (lisible grâce au halo de `main`). Seuls les `.q` (nom, portrait, aperçu du trail) le creusent, avec un bord en **rivage ondulé** (`~` qui bougent lentement), jamais un rectangle net.
- **Trace de l'accueil** : tracé irrégulier au milieu de la page, fin, derrière le texte, dessiné au défilement (`#mt`, `build()`, `upd()`), découpé en tronçons pour rester fluide.
- **Page trail** : vue séparée sur `#trail` (`route()`, `#trailv`), hors du flux principal. **Relief 3D plein écran** (Three.js) : courbes de niveau jade, trace en tube qui avance au défilement, caméra qui suit puis dézoome à la fin, 3 repères (`[course]`, `[sortie]`, `[objectif]`), profil d'altitude synchronisé. Tracé d'illustration (un GPX réel pourra remplacer `#gp`). Sans WebGL : repli sur la carte 2D.
- **Repères UX validés** : bouton « contact » fixe dans le menu ; erreurs qui expliquent la cause ; position conservée au retour de la page trail ; choix sélectionnés évidents (bordure + coche) ; lignes courtes. Futurs champs de formulaire : libellé **au-dessus**, erreurs explicites.

## Librairies (npm, versions figées dans `package.json`)
Astro 7.5.1 (outil de construction, inclut Vite ; demande Node ≥ 22.23.4), GSAP 3.15.1 + ScrollTrigger (apparitions, inertie de la trace), Lenis 1.3.30 (défilement fluide, synchronisé avec ScrollTrigger, démarre après la porte), Three.js 0.187.0 (relief 3D, fichier séparé chargé après le reste). Elles sont intégrées au site construit : plus de CDN. Tout respecte `prefers-reduced-motion`. Les polices viennent encore de Google Fonts.
**Feuille de route (validée le 15 déc. 2026)** : Vite ✓ → Astro ✓ → **lettres** « MAËL » en 3D sur l'accueil. La mise en ligne devra publier `dist/` (GitHub Action), à régler après Astro.

## Pièges
- Ne jamais enregistrer la page depuis un navigateur ou un hébergeur (Cloudflare injecte `cdn-cgi`, `rocket-loader`, `type="…-text/javascript"` qui **cassent le JS**). Éditer les sources (`src/`), jamais `dist/`.
- Les fichiers de `src/js/` sont des modules : mode strict (toute variable doit être déclarée).
- `compressHTML: false` (astro.config.mjs) garde les espaces entre balises : le rendu en dépend.
- Lenis garde la hauteur de la page en mémoire : après un changement de hauteur brutal (accueil ↔ page trail), passer par `jump()` (qui appelle `__lenis.resize()`), sinon le défilement est bloqué à l'ancienne hauteur.
- Le relief (`th()`) est compressé en douceur : ne pas réintroduire d'écrêtage, sinon les zones plates s'affichent en aplats gris.

- Les scènes (`.stg` projets, `.reel` photo) allongent la page : tout ce qui se recalcule à chaque image doit rester léger. Après un changement de hauteur, émettre `resize`.

## Contenu
Cursus, 4 projets réels, LinkedIn, GitHub, e-mail et CV (EN) repris de l'ancien site le 15 déc. 2026 (PDF dans `public/documents/`, mêmes adresses qu'avant). Maël ajoute **lui-même** le reste (Instagram, photos 03 à 06, textes de l'accueil et d'À propos, trace GPX) : ne pas les lui demander, garder les repères `EDIT:`. À demander un jour : palette finale ou choix laissé au visiteur.
