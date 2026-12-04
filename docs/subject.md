# Subject and challenges

What the juries judge. Every agent reads this before its first issue.

## The national subject (as given)

> **Ça marche. — Le musée vivant des réussites de l'Humanité**
>
> Nuit de l'Info 2026 (20e édition). Tu as été projeté en 2046, tu en
> reviens, et tu dois imaginer un musée des réussites de l'Humanité entre 2006
> et 2046. Ce musée doit être ouvert et accessible à tous, et servir à
> transmettre et inspirer.

Our team's brief, built on it (the app is called **Munch**, D-022):

> **Le problème réel : l'éco-anxiété.** Une enquête internationale menée
> auprès de 10 000 jeunes de 16 à 25 ans (France incluse) montre que 75 %
> d'entre eux trouvent le futur effrayant. En France, selon une étude publiée
> par l'ADEME, 16,6 millions de personnes de 15 à 64 ans commenceraient à
> développer des symptômes de détresse psychologique liés à l'environnement,
> d'intensité faible ou moyenne. Beaucoup de gens se détournent de
> l'actualité parce qu'elle les plombe et les laisse impuissants. Ce qui
> manque, ce ne sont pas des « bonnes nouvelles », mais des preuves que ça
> marche et l'envie de suivre ce qui se construit.
>
> **Pitch :** « Contre l'éco-anxiété, pas des bonnes nouvelles : des preuves
> que ça marche. »

Sources for the brief's figures (the editorial rule applies to us too):

- 75 %: Hickman, Marks, Pihkala et al., "Climate anxiety in children and
  young people and their beliefs about government responses to climate
  change: a global survey", _The Lancet Planetary Health_ 5(12), Dec. 2021
  ([PubMed 34895496](https://pubmed.ncbi.nlm.nih.gov/34895496/)). 10,000
  people aged 16–25 in ten countries, 1,000 in France.
- 16,6 millions: ADEME, _Éco-anxiété en France_, final report, March 2025,
  p. 32 ([PDF on vie-publique.fr](https://www.vie-publique.fr/files/rapport/pdf/298255.pdf)).
  Online survey of 998 people aged 15–64, extrapolated to 42 million. When
  quoting it, keep its limits: the 16.6 million are the « peu » (25 %) and
  « moyennement » (15 %) éco-anxieux, whose mental health the report says is
  not immediately threatened (its own table adds up to 16.8 million). The
  higher levels are about 4.2 million (10 %), of whom 420,000 are at risk of
  a related disorder.

## The app

A mobile web app that tells humanity's successes as **wraps**: full-screen
stories in the manner of Spotify Wrapped. One wrap per theme, covering
2006 → 2046 in two halves:

1. **Ce qu'on a réussi (2006 → 2026):** real victories, with strong figures.
2. **Ce qui se prépare (2026 → 2046):** real projects under way, to follow.

### Features

1. **First launch: choose your themes.** "Qu'est-ce qui te fait vibrer ?":
   one or more of Océans, Énergie, Santé, Nature, Climat, Espace,
   Alimentation, Villes. No account: stored in localStorage, changeable at
   any time.
2. **Home.** The wrap of the day (from the preferred themes), every wrap by
   theme with favourites marked, and a streak of days to make people come
   back.
3. **The wrap (the heart of the app).** Full-screen stories: tap right to go
   on, left to go back, a progress bar. Slides alternate huge figures
   ("2/3", "2023", "30 %"); "En savoir plus" buttons that open a panel with
   context and sources; an "Et maintenant ?" switch from past to future;
   projects to follow, with a button to save them. The last slide sums the
   wrap up in 3 figures, with "Partager" and "Wrap suivant".
4. **Mon musée.** Saved projects (localStorage), with a "Nouvelle étape"
   alert when a followed project moves forward.

### Editorial rule

**No figure without a source.** Every wrap also says what remains to be
done, to avoid naive positivity. Enforced by a unit test over the content
(D-010), not by review alone.

### Design: cute-alism, after Spotify Wrapped

- **Cute-alism:** brutalism's raw, assumed structure, softened by round,
  endearing shapes.
- **Wrapped:** flat bright colours that change on every slide, huge
  figures, very bold serif titles, bouncy entrance animations.
- **Cute:** round shapes and dots, decorative circles, pill buttons, small
  ticks and colour dots.
- **Brutal:** big blocks of colour, strong contrasts, massive type, frank
  layouts, no gradients.
- **Palette:** night-blue background, coral, bright blue, lime green,
  lavender. Each theme has its colour.
- **Mobile first:** a vertical screen, usable with one hand, in 60 seconds.
- **Accessible:** high contrast, large touch targets, readable text.
- **Inspirations:** Spotify Wrapped (format, figures, sharing); Instagram
  Stories (tap navigation, progress bar).

## Our reading of it

- **Who:** people aged 16–25 (and anyone) who avoid the news because it
  leaves them powerless. They open it on a phone, for a minute, maybe on
  the jury's phone. The test: someone who has never seen it opens the app,
  picks a theme, plays one wrap to the end and saves a project, in about
  60 seconds, with one hand, without explanation.
- **What makes or breaks it:** the wrap player (feel: taps, progress,
  bounce, colour) and the content (true, sourced, honest about what's left
  to do). Everything else is a frame around them.
- **Credibility is the product.** A wrong or unsourced figure undoes the
  pitch. Content issues research real facts and cite each one; the content
  test fails on a figure without a source.
- **Scope for 8 a.m.**, in order:
  1. _Must:_ onboarding, home (wrap of the day, all wraps), the wrap player
     with every slide kind, "En savoir plus", saving projects, Mon musée,
     at least 4 complete wraps.
  2. _Should:_ all 8 themes, streak, "Nouvelle étape" alerts, share (Web
     Share API, link fallback), installable (PWA manifest).
  3. _Could:_ a share image per wrap, offline.
- **"Nouvelle étape"** without a server: each project carries dated
  milestones in the content; a milestone whose date has passed and that the
  user hasn't seen yet is a new step (D-010).

## Challenges we're going for

None chosen yet. Add one line each here, and a `challenge:<name>` label
(`gh label create`) for the issues that serve it. A challenge done well
beats three half-done.

| Challenge | Partner | What it asks | Label |
| --------- | ------- | ------------ | ----- |

## Deliverables and deadlines

To fill in from the organisers' rules: what is submitted, where, by when
(repo link, deployed URL, video, team page). A deployed URL needs a hosting
decision (D-012, issue #22).
