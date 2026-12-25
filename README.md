# Wardrax

Jeu de stratégie en temps réel en 3D, pour téléphone à l'horizontale. En ligne : https://tech-strike.vercel.app

- `public/` : le jeu prêt à servir (page, images, musiques dans `public/music/`)
- `sources/` : le code avant assemblage (`logic.py` assemble les fichiers à partir de `base.html`)

## En ligne à plusieurs

Jusqu'à 4 joueurs, avec un code de 4 lettres. L'hôte calcule la partie ; les échanges passent en direct entre téléphones (WebRTC) quand c'est possible, sinon par la messagerie temps réel Supabase (canaux `wardrax-CODE`, aucune donnée enregistrée). Code dans `sources/net.js`, contenu et modules dans `sources/more*.js`.
