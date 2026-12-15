---
# Projet A004. En-tête : la ligne de la liste (titre d'un mot, description d'une phrase) et la page du projet (nom complet, lien).
# Sous l'en-tête : le dessin ASCII entre ``` ```, puis le texte de la page du projet (Markdown : un paragraphe par ligne vide, ## pour un sous-titre).
slug: decouverte   # adresse de la page : /projets/decouverte/
code: A004
titre: Découverte
nom: "Outil de découverte réseau automatisé"
description: "Outil Python qui cartographie un réseau avec Nmap et déduit le rôle de chaque équipement. En équipe."
tags: dev / python · nmap
fichier: discovery.py
lien: https://github.com/camillesaquet9-dev/network-discovery-tool
lienTexte: code
---
```ascii
        [firewall]
            |
        [router]----[webserver]
         /    \
    [host]    [host]
```

En équipe, nous avons conçu un outil d'exploration réseau en Python capable de cartographier de manière autonome une infrastructure complexe.

Ce projet a mobilisé des compétences avancées en scripting pour orchestrer des scans Nmap multicouches, permettant l'identification des services et l'inférence automatique du rôle des équipements (parmi 11 types fonctionnels comme ROUTER, FIREWALL ou WEBSERVER).

Nous avons intégré des fonctionnalités de détection de pivots pour l'exploration de réseaux isolés ainsi qu'une interface web moderne sous Flask pour la visualisation interactive de la topologie.

Enfin, nous avons assuré l'exportation des résultats vers des formats standards tels que JSON, XML (Verefoo) et GraphML.
