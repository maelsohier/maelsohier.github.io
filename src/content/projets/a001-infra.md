---
# Projet A001 (repris de l'ancien portfolio). Le dessin ASCII s'écrit tel quel sous la ligne ---.
code: A001
titre: Infra
description: "Deux sites d'entreprise reliés par un cœur OSPF, tunnels IPSec, ACL Cisco et accès Stormshield. À quatre."
tags: réseaux / ospf · ipsec
fichier: inter-sites.cfg
---
 [site A]          [site B]
    |                  |
  (R1)====ipsec====(R2)
     \               /
      +---(ospf)----+
