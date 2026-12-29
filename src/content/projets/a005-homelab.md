---
# Projet A005. En-tête : la ligne de la liste (titre d'un mot, description d'une phrase) et la page du projet (nom complet, lien).
# Sous l'en-tête : le dessin ASCII entre ``` ```, puis le texte de la page du projet (Markdown : un paragraphe par ligne vide, ## pour un sous-titre).
slug: homelab   # adresse de la page : /projets/homelab/
code: A005
titre: Homelab
nom: "Un serveur de musique privé pour ma famille"
description: "Un Raspberry Pi qui sert de la musique à ma famille avec Plex, accessible seulement par Tailscale. Projet personnel."
tags: homelab / docker · vpn
fichier: docker-compose.yml
---
```ascii
 [tel]   [tel]   [tel]
     \     |     /
      (tailscale)
           |
 .----raspberry pi-----.
 | [plex]  [tailscale] |
 '---------------------'
```

Chez moi, un Raspberry Pi héberge la musique de ma famille. Chacun l'écoute depuis son téléphone avec Plexamp, l'application d'écoute de Plex.

Plex et Tailscale tournent chacun dans leur conteneur Docker. Tailscale est installé sur chaque téléphone : seules les personnes autorisées ont accès au serveur.

## Pourquoi Tailscale

D'autres solutions existaient. J'ai choisi celle qui correspondait au temps que je m'étais accordé et à mes compétences du moment.

## Le plus difficile

Séparer les flux. Je voulais qu'un autre conteneur sorte obligatoirement par NordVPN, sur un port précis, sans que Plex emprunte ce chemin. C'est en écrivant ces règles de routage que j'ai rencontré le plus de complications.

La séparation fonctionne aujourd'hui, grâce à une exception pour Plex : sans elle, les utilisateurs ne pouvaient plus accéder au serveur.
