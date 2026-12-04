![Munch, le musée vivant des réussites, 2006 → 2046](docs/visuels/banniere.png)

# Munch

**Contre l’éco-anxiété, pas des bonnes nouvelles : des preuves que ça marche.**

[Essayer Munch](https://meuch-2026.vercel.app) · Nuit de l’Info 2026, sujet national « Ça marche. Le musée vivant des réussites de l’Humanité »

## Le problème

- 75 % des 16–25 ans interrogés dans dix pays trouvent le futur effrayant ([The Lancet Planetary Health, 2021](https://pubmed.ncbi.nlm.nih.gov/34895496/), 10 000 jeunes, dont 1 000 en France).
- En France, 16,6 millions de personnes de 15 à 64 ans commenceraient à développer des symptômes de détresse psychologique liés à l’environnement, d’intensité faible ou moyenne ([ADEME, 2025, p. 32](https://www.vie-publique.fr/files/rapport/pdf/298255.pdf)).

Beaucoup se détournent de l’actualité, qui les laisse impuissants. Il leur manque des preuves qu’agir marche, et l’envie de suivre ce qui se construit.

## Notre réponse

Un musée qui se visite en stories, sur téléphone, en une minute et d’une seule main.

![Quatre écrans de Munch : accueil, chiffre, projet à suivre, carte de fin](docs/visuels/apercu.png)

- **Huit thèmes** : Océans, Énergie, Santé, Nature, Climat, Espace, Alimentation, Villes.
- **Un wrap par thème**, en deux temps : ce qu’on a réussi (2006 → 2026), puis ce qui se prépare (2026 → 2046).
- **Un wrap du jour** tiré de tes thèmes, et une série de jours.
- **Mon musée** : les projets que tu suis, avec leur prochaine étape.
- **Une carte à partager** à la fin de chaque wrap.
- **Sans compte** : tes choix restent dans ton navigateur.

## Notre règle éditoriale

- Pas de chiffre sans source : un test automatique le vérifie.
- Chaque wrap dit aussi ce qui reste à faire.
- Les photos sont sous licence libre et créditées sur la diapo.

## Accessibilité

Navigation au clavier, boutons d’au moins 44 px, contrastes vérifiés, animations coupées si le système le demande. Mise en page pensée pour le téléphone, adaptée à l’ordinateur.

## Technique

Next.js 16 (App Router, React 19), TypeScript, Tailwind CSS v4, shadcn/ui, Vitest. Installable sur l’écran d’accueil.

## Lancer le projet

Il faut Node 22.13 ou plus et pnpm.

```sh
pnpm install   # installe aussi les hooks git
pnpm dev       # http://localhost:3026
pnpm check     # lint, types, format et tests
pnpm build     # build de production
```

La production est déployée depuis la branche `release`, avec `pnpm release`.

## Pour contribuer

- Méthode de travail : [AGENTS.md](AGENTS.md)
- Sujet et défis : [docs/subject.md](docs/subject.md)
- Décisions : [docs/decisions.md](docs/decisions.md)
- Tâches : les issues GitHub
- Première configuration du dépôt : `sh scripts/github-setup.sh`
