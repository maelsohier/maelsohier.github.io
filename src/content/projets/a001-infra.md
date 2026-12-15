---
# Projet A001. En-tête : la ligne de la liste (titre d'un mot, description d'une phrase) et la page du projet (nom complet, lien).
# Sous l'en-tête : le dessin ASCII entre ``` ```, puis le texte de la page du projet (Markdown : un paragraphe par ligne vide, ## pour un sous-titre).
slug: infra   # adresse de la page : /projets/infra/
code: A001
titre: Infra
nom: "Infrastructure sécurisée"
description: "Deux sites d'entreprise reliés par un cœur OSPF, tunnels IPSec, ACL Cisco et accès Stormshield. À quatre."
tags: réseaux / ospf · ipsec
fichier: inter-sites.cfg
---
```ascii
 [site A]          [site B]
    |                  |
  (R1)====ipsec====(R2)
     \               /
      +---(ospf)----+
```

En équipe de quatre, nous avons réalisé une architecture interconnectant deux sites d'entreprise via un cœur de réseau OSPF.

Ce projet a mobilisé des compétences en routage dynamique, en filtrage par ACL sur routeurs Cisco 2600, et en sécurisation des flux inter-sites via des tunnels IPSec.

Nous avons également assuré la mise en œuvre de services critiques (DNS, DHCP, HTTP/SSH/FTP) et la gestion des accès via des solutions Stormshield.
