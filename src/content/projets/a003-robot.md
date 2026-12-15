---
# Projet A003. En-tête : la ligne de la liste (titre d'un mot, description d'une phrase) et la page du projet (nom complet, lien).
# Sous l'en-tête : le dessin ASCII entre ``` ```, puis le texte de la page du projet (Markdown : un paragraphe par ligne vide, ## pour un sous-titre).
slug: robot   # adresse de la page : /projets/robot/
code: A003
titre: Robot
nom: "Contrôler un robot à distance via des applications communicantes"
description: "Application Python client/serveur (TCP) pour piloter un robot Raspberry Pi, avec pilote automatique. À deux."
tags: dev / python · tcp
fichier: robot.py
---
```ascii
   .--------.
  [|  o  o  |]   ))) tcp
   |  ____  |
   '--------'
   (o)    (o)
```

En équipe de deux, nous avons développé une application client/serveur en Python (POO) pour télécommander un robot Raspberry Pi via le protocole TCP.

Ce projet a nécessité la conception d'une interface graphique sous Tkinter pour le contrôle des mouvements, l'intégration d'un mode pilote automatique avec évitement d'obstacles et la réalisation de scans d'environnement.

Nous avons également assuré la persistance des données au format JSON et la visualisation cartographique des obstacles via la librairie Matplotlib.
