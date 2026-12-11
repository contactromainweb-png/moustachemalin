# Moustache Malin — cahier des charges du site

> Fichier de référence pour Claude Code. À placer à la racine du projet sous le nom `CLAUDE.md`.
> Claude Code le lit automatiquement à chaque session : toutes les décisions ci-dessous s'appliquent par défaut.

---

## 1. Le projet en bref

- **Nom** : Moustache Malin — **domaine** : moustachemalin.fr
- **Quoi** : site éditorial français d'affiliation sur l'équipement pour chat (litières autonettoyantes, fontaines, distributeurs, arbres à chat, griffoirs, chatières, gamelles).
- **Promesse** : « Le bon équipement pour un chat heureux, sans se tromper. »
- **Cible** : propriétaires de chat en France, 25-45 ans, souvent en appartement, majoritairement sur mobile.
- **Revenus** : liens affiliés Amazon Partenaires (amazon.fr), puis programmes directs de marques.
- **Propriétaire** : débutant en code. Explique chaque étape simplement, donne les commandes exactes à taper, et vérifie toi-même que tout fonctionne avant de dire que c'est fini.

## 2. Règles non négociables

### Honnêteté et conformité
- Les avis sont **basés sur la recherche**, principalement les fiches techniques des fabricants. Chaque comparatif l’annonce en haut : “Nous n’avons pas testé physiquement ces produits : ce comparatif repose sur les fiches techniques des fabricants.” Les retours d’acheteurs ne sont mentionnés que dans un comparatif où ils ont réellement été analysés.
- **Jamais** de faux témoignages, faux avis clients, fausses notes ou faux « testé par notre équipe ».
- **Jamais** de copie d'avis clients Amazon, même reformulés.
- **Pas de schema.org `Review` / `AggregateRating`** avec des notes inventées.
- **Mention Amazon obligatoire** sur chaque page qui contient un lien affilié, près des liens : « En tant que Partenaire Amazon, Moustache Malin réalise un bénéfice sur les achats remplissant les conditions requises. » Elle figure aussi dans le footer.
- **Prix** : ne jamais écrire un prix Amazon en dur dans une page. Bouton « Voir le prix sur Amazon ». Les prix et images dynamiques viendront plus tard via l'API Creators d'Amazon (accessible après 10 ventes en 30 jours) : prévoir un composant prêt à être branché, mais désactivé par défaut.
- **Images produits** : ne pas télécharger ni héberger les images d'Amazon. En attendant l'API, les fiches produit affichent une photo d'ambiance libre de droits ou un visuel neutre, avec le nom du produit.
- **Liens affiliés** : attribut `rel="sponsored nofollow noopener"` et `target="_blank"`.

### Photos et vidéos
- Uniquement des sources libres pour usage commercial : **Pexels, Unsplash, Pixabay**.
- Chaque média utilisé est listé dans `content/credits.json` (fichier, auteur, source, URL, licence).
- Pas de visuel montrant un produit de marque identifiable pour illustrer un autre produit.
- Style recherché : **photos et vidéos réelles, vivantes, chaleureuses**. Les photos restent les héroïnes. Trois exceptions dessinées, et seulement celles-là : la Kira dessinée (§11), les **illustrations génériques d'appareils** dans les fiches produits et les **schémas explicatifs** (§11 quater). Aucune d'elles ne reproduit un produit de marque reconnaissable ni n'est présentée comme une photo.
- **Niveau luxe, net partout** (tout le site : accueil, rubriques, articles, guides) :
  - Toujours télécharger la **taille originale** (« Original » sur Pexels, « Full size » sur Unsplash), jamais les aperçus. Privilégier Unsplash et Pexels.
  - **Photos : 3 000 px de large minimum à la source** (4 000 px et plus pour le plein écran et les gros plans). **Vidéos : 4K à la source** si possible, 1920 px minimum.
  - **Rejeter** : flou de bougé, mise au point ratée (sur un gros plan, l'œil parfaitement net), bruit visible, surexposition, filigrane, marque visible, rendu « IA », photo sombre ou terne, cadrage banal de banque d'images.
  - **Contrôle à 100 %** de chaque fichier avant de le garder : si les poils et les moustaches ne sont pas nets, on jette.
  - Ambiance commune : lumière naturelle, tons lumineux et chauds, couleurs qui vont avec le bleu nuit, l'orange et la lavande. Légère correction d'exposition ou de balance des blancs si besoin, sans filtre lourd.
  - **Ne jamais agrandir** une image au-delà de sa taille d'origine. Plusieurs tailles par image via `next/image` (640 à 3840 px) avec des `sizes` corrects ; AVIF/WebP, **qualité 80** (pas moins sur les poils).
  - Vidéos : H.264 (WebM si utile) en 1920 et 2560 px, débit suffisant pour un pelage net ; le téléphone garde une image fixe.
  - Chats détourés : détourage propre autour des poils et des moustaches, sinon on change de photo.
  - Dans le rapport de chaque lot : chaque média avec sa résolution source, sa résolution affichée maximale et son poids final ; signaler toute image affichée plus grand que sa source.

### 2 bis. Images officielles de marques
- **Exception** à la règle « Pexels, Unsplash, Pixabay ou photos maison » : seules les marques qui ont donné une **autorisation écrite**, listées dans `content/marques.json` avec le service de la marque et la date de l'autorisation (les e-mails servent de preuve et restent hors du dépôt). Aujourd'hui : PETKIT et Neakasa, 18 nov. 2026.
- **Jamais** de recadrage, de montage, de collage, de texte ajouté, de filtre ni de fond changé. Seuls le redimensionnement et la conversion en WebP sont permis. Affichage en `object-fit: contain`, jamais `cover`. Composant : `ImageMarque` (fichiers dans `public/marques/<marque>/`, 800 px au plus sur une fiche, 1 200 px au plus ailleurs).
- **Crédit visible sous chaque image**, au texte exact demandé par la marque (« Image : PETKIT », « Image : Neakasa »), et une entrée dans `content/credits.json` (champ `marque`, page et adresse d'origine).
- Une image de marque ne s'affiche que sur la fiche ou la page du produit de cette marque (et dans la liste de `/credits-photos/`) : jamais sur une autre marque, dans une épingle Pinterest, sur l'accueil ni en image d'en-tête d'article. `scripts/controle-marques.mjs` (postbuild) le vérifie.
- **Même version que la fiche**, sinon pas d'image : en cas de doute, la fiche garde `IllustrationAppareil`. Champ `image` du JSON produit.
- Rejeter les visuels avec un texte promotionnel, un badge ou le logo d'un autre site.
- **Bouton « Voir chez … »** (`BoutonMarque`) : sous le bouton Amazon, en contour, seulement si `marques.json` contient un lien `https://` pour le slug de la fiche.
- Toujours pas d'image Amazon, ni de schema `Product`, `Review` ou `AggregateRating`, ni de prix en dur.

### Performance (Google et mobile d'abord)
- Objectifs Core Web Vitals sur mobile : **LCP < 2,5 s, INP < 200 ms, CLS < 0,1**.
- Toutes les pages sont générées statiquement (SSG).
- La vidéo et les animations ne bloquent **jamais** l'affichage du texte : chargement différé (lazy) après le contenu principal, et uniquement quand la section entre dans l'écran.
- Respect de `prefers-reduced-motion` : version sans animation lourde.
- Mobile et appareils faibles : version allégée automatique (DPR plafonné, moins de particules, vidéo remplacée par une image si besoin).
- Pas de modèles 3D (pas d'objets modélisés). WebGL (Three.js) est autorisé **uniquement sur l'accueil et les vitrines**, pour des effets appliqués à de **vraies photos** : photo qui se désintègre en particules, transition en mosaïque de pixels, déformation au scroll, formes abstraites en particules. Chargement après l'affichage du texte, uniquement quand la section approche. Les articles n'embarquent jamais WebGL.
- Les animations au scroll (GSAP) sont chargées uniquement sur l'accueil et les pages vitrines ; les articles n'ont que des apparitions légères en CSS.

## 3. Stack technique

- **Next.js** (dernière version stable, App Router) + **TypeScript**
- **Tailwind CSS**
- **MDX** pour les articles (contenu dans `content/`)
- **WebGL** : Three.js, uniquement sur l'accueil et les vitrines, pour des effets sur de vraies photos (particules, mosaïque, déformation) ; jamais de modèles 3D ni dans les articles
- **Animations au scroll** : **GSAP** + ScrollTrigger, **Lenis** pour le scroll fluide (vitrines uniquement), aussi sur mobile en version allégée
- **Images** : `next/image` (formats AVIF/WebP, tailles responsives)
- **Hébergement** : **Netlify** (compte existant du propriétaire, à côté de ses projets clients), déploiement automatique depuis **GitHub**. Utiliser l'adaptateur officiel Next.js de Netlify.
- **Analyse** : Google Search Console ; statistiques sans cookie à choisir plus tard (outil gratuit), pour éviter un bandeau cookies lourd
- Budget : 0 € hors nom de domaine. Ne propose aucun service payant sans le signaler clairement.

## 4. Structure du site

```
/                                   Accueil (vitrine animée)
/litieres/                          Rubrique
/litieres/litiere-autonettoyante/   Comparatif pilier
/fontaines/
/fontaines/fontaine-a-eau-chat/
/repas/
/repas/distributeur-croquettes-chat/
/griffer-grimper/
/griffer-grimper/arbre-a-chat/
/sorties/
/sorties/chatiere/
/guides/                            Guides problème (ex. /guides/mon-chat-ne-boit-pas/)
/quiz/                              Quiz « Quel équipement pour mon chat ? »
/a-propos/                          Qui sommes-nous + méthode de sélection
/methode/                           Comment nous comparons (transparence)
/mentions-legales/
/confidentialite/
/affiliation/                       Explication de l'affiliation Amazon
```

URLs en français, minuscules, avec tirets, sans accents.

## 5. Types de pages

### Comparatif (modèle principal — c'est lui qui rapporte)
1. Titre H1 avec le mot-clé principal + date de mise à jour visible
2. Encadré « Notre méthode » (avis basé sur la recherche) + mention Amazon
3. **Résumé rapide** : 3 choix maximum (« Le meilleur globalement », « Le meilleur petit budget », « Pour plusieurs chats ») avec bouton Amazon
4. **Tableau comparatif** (responsive, lisible sur mobile : cartes empilées)
5. Fiche détaillée par produit : pour qui, points forts, points faibles, entretien, consommables à racheter, bouton Amazon
6. **Guide d'achat** : critères de choix, erreurs à éviter
7. **FAQ** (schema.org `FAQPage`)
8. Liens vers les guides et comparatifs liés (maillage interne)

### Guide problème
- Répond à une question (« Mon chat ne boit pas »), structure claire, ton rassurant.
- Pour tout sujet de santé : encadré « En cas de doute, consultez votre vétérinaire ». Aucun conseil médical.
- Renvoie vers le comparatif adapté avec un encadré produit.
- **Chaque nouveau guide problème contient un `CalloutLink` et un `NotreChoix`** (1 ou 2 produits de son comparatif pilier, placé juste après le CalloutLink ou après la partie qui en parle). `NotreChoix` affiche le nom, « Pour qui » (JSON produit), le bouton Amazon et le lien vers les avis clients, avec la mention Amazon dessous ; aucun prix, aucune note ; un ASIN inconnu fait échouer le build.

### Rubrique
- Introduction courte, cartes vers les articles, photo ou vidéo d'ambiance.

### Vitrines animées (4 pages seulement)
- **Vitrines animées (photos et vidéos réelles, pas de modèles 3D)** : accueil, vitrine litière, vitrine fontaine, quiz. Les effets reposent sur de vraies photos et vidéos de chats : zoom au scroll, particules et mosaïques WebGL tirées des photos, révélations par masque, galeries horizontales, vidéo qui avance avec le défilement.
- **Quiz** : 5 questions animées, résultat avec 2 ou 3 recommandations.
- Aucun visuel (photo, effet, illustration) ne reproduit un produit de marque.

## 6. Composants à créer

- `AffiliateButton` : lien Amazon formaté (tag partenaire dans une variable d'environnement `NEXT_PUBLIC_AMAZON_TAG`), `rel` correct, suivi des clics.
- `AmazonDisclosure` : la mention obligatoire.
- `MethodNote` : l'encadré « avis basé sur la recherche ».
- `ProductCard`, `TopPicks`, `ComparisonTable`, `ProsCons`, `FAQ` (avec schema), `VetNotice`, `RelatedArticles`, `Breadcrumbs` (avec schema), `UpdatedDate`, `CalloutLink` (encadré qui renvoie d'un guide vers un comparatif : `href`, `title`, `text`).
- Liens internes vers des pages pas encore écrites : ne pas casser le build ; les masquer tant que la page cible n'existe pas.
- `ProductData` : les produits sont décrits dans `content/products/*.json` (nom, ASIN, catégorie, caractéristiques, points forts/faibles, consommables). Les articles MDX les appellent par ASIN, pour pouvoir changer un lien partout en une fois.
- `NewsletterForm` : prêt à brancher sur un outil gratuit (à choisir plus tard), désactivé par défaut.

## 7. SEO

- `metadata` Next.js sur chaque page (title ≤ 60 caractères, description ≤ 155), Open Graph.
- `sitemap.xml` et `robots.txt` générés automatiquement.
- schema.org : `Organization`, `WebSite`, `Article`, `BreadcrumbList`, `FAQPage`, `ItemList` sur les comparatifs.
- Un seul H1 par page, hiérarchie H2/H3 propre, textes alternatifs sur toutes les images.
- Maillage interne : chaque guide renvoie vers au moins un comparatif ; chaque comparatif vers ses consommables et 2 articles liés.

## 8. Design

- Ambiance : lumineuse, moderne, énergique, très contrastée. Les photos de vrais chats sont les héroïnes, en grand format. Référence d'esprit : romainweb.fr (grande photo plein écran, titres très gras, fond clair, une couleur forte, un accent vif, sections qui se construisent au scroll), sans copier ses couleurs ni sa police.
- Palette : fond blanc cassé (environ #FAF7F2), couleur forte **bleu nuit** (environ #14213D) pour les titres, le header et les grandes sections pleines, accent **orange vif** (environ #FF7A1A) pour les boutons Amazon et les appels à l'action, avec texte bleu nuit sur l'orange (vérifier le contraste). Un gris chaud pour le texte secondaire. Plus de brun ni de caramel.
- Troisième couleur : **lavande lumineuse** (environ #B9A6FF), en grands aplats de fond pour certaines sections, en cartes en verre dépoli et en surlignage. Sur l'accueil, les fonds de section **changent de couleur au fil du scroll** (blanc cassé → orange → lavande → bleu nuit), avec des transitions douces. Toujours vérifier les contrastes (texte bleu nuit sur orange et sur lavande).
- Typographie : titres dans une grotesque très grasse et expressive (proposition : Bricolage Grotesque, Google Fonts), texte dans une sans-serif très lisible (proposition : DM Sans). Titres de l'accueil énormes (jusqu'à 7 à 9 rem sur ordinateur). Les mots mis en valeur dans les titres passent en **serif italique élégante** (proposition : Instrument Serif italique, Google Fonts), souvent en orange ou en lavande. Exemple : « Un chat *heureux* tient à peu de choses ».
- Thème clair par défaut. Le mode sombre reste possible mais secondaire (fond bleu nuit, pas brun).
- Mascotte possible plus tard : « Moustache », utilisée dans les vidéos courtes.
- Accessibilité : contrastes suffisants, navigation au clavier, tailles de texte ≥ 16 px.

### Skills et outils installés : quand les utiliser

Utilise-les systématiquement aux moments indiqués. Ils améliorent la qualité, mais **ne remplacent jamais les règles de ce fichier** : thème clair par défaut, photos réelles de chats, performance mobile, pas de modèles 3D (WebGL seulement sur l'accueil et les vitrines).

| Outil | Rôle | Quand |
| --- | --- | --- |
| **Taste** (`design-taste-frontend`, `high-end-visual-design`) | Direction visuelle haut de gamme, anti « look IA » | Au début de chaque nouveau type de page (accueil, rubrique, comparatif, guide). Viser une ambiance lumineuse, moderne et contrastée (bleu nuit et orange vif sur blanc cassé) : pas de style brutaliste ni sombre par défaut. |
| **Impeccable** (`/impeccable shape`, `craft`, `typeset`, `colorize`, `polish`, `audit`, `critique`) | Structurer, construire puis peaufiner l'interface | `shape` avant de coder une page, `craft` pour la construire, `polish` à la fin de chaque étape, `audit` avant chaque mise en ligne. |
| **Emil Kowalski** (`emil-design-eng`) | Qualité des animations et micro-interactions (timing, easing, retours au survol et au clic) | Pour toutes les animations : boutons, cartes, apparitions au scroll, et le rythme des vitrines animées (étape 5). Toujours avec une version `prefers-reduced-motion`. |
| **Playwright** (MCP) | Ouvrir le site dans un vrai navigateur, faire des captures, tester en taille mobile (390 px) et ordinateur | À la fin de chaque étape : captures mobile et ordinateur, vérification des liens, de la mention Amazon et de l'absence d'erreurs dans la console. Montre-moi les captures. |

## 9. Ordre de construction

Travaille étape par étape. À la fin de chaque étape : lance le site en local, vérifie qu'il n'y a pas d'erreur, puis explique-moi en quelques phrases ce qui a été fait et comment le voir.

1. **Initialisation** : projet Next.js + TypeScript + Tailwind + MDX, dépôt GitHub, premier déploiement sur Netlify (nouveau site distinct des projets clients).
2. **Socle** : layout, header, footer (mention Amazon), pages légales, `/a-propos`, `/methode`, `/affiliation`.
3. **Modèles** : comparatif, guide, rubrique + tous les composants de la section 6, avec un faux produit d'exemple.
4. **Premier vrai contenu** : le comparatif « litière autonettoyante » et le guide « mon chat ne boit pas » (textes fournis séparément).
5. **Accueil vitrine** : photos et vidéos de chats animées au scroll (GSAP), versions allégées mobile et mouvement réduit.
6. **SEO technique** : sitemap, robots, schemas, metadata ; contrôle Lighthouse mobile.
7. **Mise en ligne** : branchement du domaine moustachemalin.fr sur Netlify, déclaration dans Google Search Console.
8. Plus tard : vitrines litière et fontaine, quiz, API Amazon, newsletter.

## 10. Définition de « terminé »

- Le site se lance sans erreur et la commande de build passe.
- Score Lighthouse mobile ≥ 90 en performance sur les articles (≥ 75 sur les vitrines animées).
- Mention Amazon présente sur toutes les pages avec liens affiliés.
- Aucun prix en dur, aucune image Amazon hébergée, aucun faux avis.
- Chaque média a sa ligne dans `content/credits.json`.

## 11. Confiance, maillage et SEO

### Auteur et confiance (E-E-A-T)
- Chaque article affiche **« Par Romain »** (lien vers `/a-propos/`) et **« Mis à jour le … »** sous le titre.
- Données structurées : `Person` pour l'auteur (nom, page, `sameAs` vers ses profils publics quand il les donnera), reliée à `Article` et à `Organization`.
- Jamais de faux témoignage, de note inventée, de badge de confiance ni de logo « Vu dans… ».

### Encadré « En bref »
- En haut de chaque article (après le titre et la méthode), un encadré de 3 à 4 phrases courtes qui répondent directement à la question. Champ `enBref` dans le frontmatter MDX. Il sert aux lecteurs pressés et aux résumés des moteurs IA.

### Maillage interne (grappes)
- Chaque comparatif est le **pilier** d'une grappe. Chaque article satellite (guide, « X ou Y », avis produit, consommables, outil) contient au moins un lien vers son pilier, avec un texte de lien descriptif (ex. « notre comparatif des litières autonettoyantes »), jamais « cliquez ici ».
- Chaque pilier liste ses satellites dans une section « Pour aller plus loin » (masquée tant qu'il n'en a aucun), suivis de ses voisins (frontmatter `voisins:`, slugs d'articles de la même rubrique ou d'une rubrique proche ; jamais le comparatif litières par défaut). **4 liens au plus** : au-delà, le build échoue. Un seul bloc de liens en bas de page : pas de « À lire aussi » dans un comparatif qui a « Pour aller plus loin ».
- Comparatif avec plus de 4 satellites : champ `plusLoin:` (4 slugs au plus, dans l'ordre voulu) ; « Pour aller plus loin » affiche alors exactement ces liens.
- Chaque satellite absent de `plusLoin` doit avoir un lien dans le corps du comparatif : sinon `scripts/controle-liens.mjs` fait échouer le build et nomme la page.
- Aucune page sans lien entrant. Le build lance un contrôle automatique (`scripts/controle-liens.mjs`) qui liste les pages orphelines et les liens internes cassés, et échoue s'il trouve un lien cassé.
- Le frontmatter de chaque article indique `pilier:` (le slug de son comparatif) pour générer ces liens automatiquement.

### Fraîcheur
- Chaque comparatif est revérifié une fois par mois (produits toujours en vente, références, caractéristiques). La date « Mis à jour le » ne change que si le contenu a réellement été vérifié ou modifié.

### Pinterest (préparation)
- Chaque article en ligne (comparatif, avis, guide, outil) a une image verticale 1000 × 1500 px (photo d'en-tête + titre court + logo), **fabriquée automatiquement avant chaque build** par `scripts/pins.mjs` dans `public/pins/<slug>.jpg` (dossier non suivi par git, moins de 300 Ko par image). Rien à déclarer : le chemin se déduit du slug.
- Champs facultatifs du frontmatter : `pinTitre` (titre court, sinon la partie du titre avant « : ») et `pinCadrage` (point de la photo gardé, ex. `"15% 50%"`, sinon la `position` de la photo).
- L'image est servie par `<link rel="image_src">` et `data-pin-media` sur la photo d'en-tête, et dans le flux RSS (`enclosure` + `media:content`). `og:image` reste la photo d'en-tête horizontale.

### Textes à valider
- Les passages marqués **[À VALIDER PAR ROMAIN]** ne sont jamais publiés tels quels : ils restent hors du site tant que Romain ne les a pas complétés.

### La voix de Kira
- **Qui est Kira.** La chatte de Romain : un peu plus d'un an, fofolle, très joueuse, « un vrai petit chien » qui rapporte ses jouets aux pieds de Romain. Elle adore boire l'eau qui coule du robinet. Elle passe un temps fou dans sa litière à tout recouvrir soigneusement. Romain lui rapporte un jouet à chaque course. Kira a eu un arbre à chat d’entrée de gamme, sur lequel elle joue avec les pompons. Kira ne sort pas : c'est une chatte d'intérieur.
- **Son rôle.** Mascotte et personnalité du site. **Romain conseille, Kira donne le sourire.**
- **Règles d'or**
  1. **Kira ne dit que des choses vraies sur elle.** On n'invente aucune habitude, aucun goût, aucune anecdote. Une nouvelle info sur Kira doit venir de Romain.
  2. **Kira ne donne jamais d'avis sur un produit qu'elle n'a pas utilisé.** Jamais « j'adore cette litière » ni « j'ai testé ». Si un jour Romain achète un produit et que Kira l'utilise vraiment, ce sera un vrai test, présenté comme tel.
  3. **Kira ne donne aucun conseil de santé.**
  4. **Court** : 1 à 3 phrases maximum par encadré, un seul encadré par article. Cette règle du « un seul Mot de Kira par article » vise le `KiraNote` (sa photo et ses vrais faits). La Kira dessinée des éléments interactifs (`BulleKira` : profil, quiz, tests) ne compte pas : elle peut apparaître une fois par élément interactif, avec les textes validés du pack de nuit 7.
  5. **Ton** : première personne, espiègle, un peu diva, tendre avec « son humain ». Pas de langage bébé, pas d'emojis.
  6. Signature visuelle : petite photo ronde de Kira (fournie par Romain) + « Le mot de Kira ».
- **Où Kira parle :** un encadré par article (composant `KiraNote`, placé après l'introduction), l'accueil (un encadré juste après les cartes « Mon problème, c'est… », texte de Romain), la page 404, le **mini-jeu de la balle (page 404 et page de la bande)** (Kira dessinée, une bulle par jeu, textes validés du pack 9 : réactions au jeu, jamais de nouvelle habitude, tous dans `src/lib/jeu-balle.ts`), les messages de confirmation (newsletter : `/newsletter/merci/`, formulaire), la newsletter (signée « Romain et Kira »), les réseaux sociaux.
- **Où Kira ne parle pas :** les comparatifs eux-mêmes (tableaux, fiches, avis), les encadrés de méthode, de santé ou d'affiliation, les mentions légales.
- **Photo** : tant que Romain ne l'a pas fournie, un rond neutre la remplace. Pour l'ajouter : déposer la photo dans `public/media/` et renseigner `KIRA.photo` dans `src/lib/site.ts`.

### La bande de Kira (les chats de la famille de Romain)
- **Traits réels, donnés par Romain** (rien d'autre n'est inventé) :
  - **Sucette** dort toujours roulée en boule sur le même fauteuil ; très discrète.
  - **Black Pearl** (une femelle) lèche quand on la caresse.
  - **Rebelle** est peu sociable et n'en fait qu'à sa tête.
  - **Imotep** est « le chat du quartier » ; il miaule pour sortir.
  - **Chichoune** est câline et joueuse ; elle monte sur la table pour réclamer des caresses.
  - Sucette, Black Pearl et Imotep sortent (fait donné par Romain le 15 nov.).
- **Vocabulaire de Romain :** dans le texte visible, il parle en « je » : « ma copine » (jamais « compagne »), « mon père », « ma sœur ». Les textes alternatifs restent à la 3e personne (« la copine de Romain »).
- Les cousins ne parlent pas : seule Kira a une voix. Leurs photos ne sont jamais présentées comme des photos de Kira.
- **Une légende visible n'est jamais une copie du texte alternatif.** L'alt décrit la photo pour les lecteurs d'écran ; la légende dit autre chose (un trait réel ci-dessus, ou un conseil lié à l'article).

## 11 bis. Flux RSS par rubrique (Pinterest)
- Chaque nouveau contenu doit avoir son image `/pins/<slug>.jpg` et apparaître dans le flux RSS de sa rubrique (correspondance rubrique → flux → tableau Pinterest : Litières → Litières pour chat ; Fontaines → Fontaines à eau pour chat ; Repas → Distributeurs de croquettes pour chat ; Griffer-grimper → Arbres à chat et griffoirs ; Guides, Outils, Sorties → Conseils pour chat).
- Les flux : `/litieres/feed.xml`, `/fontaines/feed.xml`, `/repas/feed.xml`, `/griffer-grimper/feed.xml`, `/conseils/feed.xml` (Guides, Outils, Sorties). `/feed.xml` reste le flux général de tout le site.
- Tableau « Kira et la bande » : `/kira/feed.xml`, une image `/pins/` pour la page `/la-bande-de-kira/`, une pour Kira et une par cousin (`EPINGLES_BANDE`, `src/lib/bande.ts`). L'élément de la page renvoie vers `/la-bande-de-kira/`, ceux des chats vers leur ancre (`#kira`, `#sucette`, `#black-pearl`, `#rebelle`, `#imotep`, `#chichoune`).
- Générés au build par `src/lib/flux.ts` (RSS 2.0, UTF-8) : titre, URL canonique (link et guid), date de publication (`publishedAt`, sinon `updatedAt`), meta description, image en `enclosure` et `media:content`. Un contenu sans image `/pins/` en est écarté, avec un avertissement au build qui nomme la page.
- Chaque page de rubrique annonce son flux dans le `<head>` (`<link rel="alternate" type="application/rss+xml">`).

## 11 ter. Épingles fraîches (2 visuels Pinterest de plus par article)
- Chaque article en ligne a, en plus de son épingle d'origine, une liste `epingles:` de **2 éléments** dans son frontmatter : `variante` (`question` ou `retenir`), `accroche` (12 mots au plus), `motSerif` (facultatif), `points` (variante `retenir` : 3 points de 6 mots au plus), `fond` (`creme` ou `lavande`, variante `retenir`), `photo`, `cadrage` (facultatif), `ancre`, `publication` (AAAA-MM-JJ), `titre` et `description` (2 phrases au plus) pour le flux.
- Images fabriquées par `scripts/pins.mjs` : `/pins/<slug>-question.jpg` (grande photo + accroche sur le bleu nuit) et `/pins/<slug>-retenir.jpg` (fond crème ou lavande, petite photo, 3 points numérotés). Le build échoue si une règle est enfreinte : nombre de mots, photo non créditée, photo d'en-tête de l'article, même photo pour les 2 épingles, photo de la famille de Romain, titre ou description identiques à ceux de l'article ou entre eux, prix, note ou « testé ».
- Textes : seulement des faits présents dans l'article ; aucune marque visible sur les photos.
- Chaque épingle entre dans le flux de sa rubrique (§ 11 bis) le jour de sa `publication`, avec un lien vers une ancre qui existe (`#selection`, `#tableau-comparatif`, `#comment-choisir-…`, `#faq`, `#en-bref`) : le guid est donc unique. `scripts/controle-epingles.mjs` (postbuild) vérifie les ancres, les images (≤ 300 Ko) et l'unicité des guid.
- Calendrier : `node scripts/calendrier-epingles.mjs AAAA-MM-JJ` réécrit toutes les dates à partir du jour donné (2 épingles, puis 1, en alternance ; comparatifs d'abord ; pas deux fois de suite le même tableau quand c'est possible). Sans date, il affiche le calendrier actuel.
- Une épingle datée avant le jour de départ est déjà sur Pinterest : le calendrier ne la modifie jamais et la liste à part (« gardées ») ; seules les épingles à venir et les nouvelles (`publication: ""`) sont reprogrammées.
- Le site étant statique, un build fait entrer les épingles du jour : `.github/workflows/build-quotidien.yml` regarde chaque jour vers 6 h (Paris) si au moins une épingle a `publication` égale à la date du jour à Paris ; seulement dans ce cas, il appelle le crochet de build Netlify « Build quotidien des épingles », rangé dans le secret GitHub `NETLIFY_BUILD_HOOK` (sinon : « aucune épingle aujourd'hui », pas de build). Lancé à la main (Run workflow), il appelle le crochet sans condition.
- `pubDate` des épingles fraîches : 3 h UTC le jour de `publication` (avant le build de 6 h à Paris, été comme hiver), pour ne jamais être dans le futur quand Pinterest lit le flux. Les articles et le flux Kira restent à 8 h UTC. Date du build : `EPINGLES_AUJOURDHUI`, calculée dans `next.config.ts` (on peut la forcer pour un essai : `EPINGLES_AUJOURDHUI=2026-12-01 npm run build`).
- Planche de contrôle : `/exemples/epingles/` (noindex, hors plan du site).
- Le flux `/kira/feed.xml` et les épingles d'origine ne sont pas concernés.

## 11 quater. Habillage des articles
- La commission n'est jamais un critère de sélection ni de classement.
- **Fiches produits** : `IllustrationAppareil` (SVG inline au trait, choisi d'après la catégorie et les specs) à la place du visuel vide, sauf si la fiche a une image officielle autorisée (§2 bis). Générique : aucune forme de marque, aucun logo, aucun texte de marque dans le dessin ; légende « Illustration, pas une photo du produit ». Format 4:3, 2 Ko au plus par variante. Produit d'exemple ou catégorie inconnue : la patte du site.
- **Pictogrammes** (`PictosProduit`) sur toutes les catégories : seulement des mots tirés des specs, une spec absente n'affiche rien. Bruit toujours sur une échelle de 20 à 60 dB.
- **Bandes** : au build, `plugins/remark-bandes.mjs` met chaque section `##` d'un article (comparatif, guide, avis, duel, outil) dans une `<Bande>` pleine largeur, fonds a / b alternés, c (lavande) pour « Comment choisir… ». Ce qui précède le premier `##` reste sans bande ; les ancres ne bougent pas. Dans une bande b ou c, `--field` est redéfini pour que les blocs restent visibles. Aucune animation sur les fonds. Jamais dans les pages légales, `/methode/`, `/affiliation/` ni les rubriques.
- **Sommaire** : à partir de 1280 px, colonne collante à droite (un seul `<nav aria-label="Sommaire">` par page), avec un lien « Recevoir la lettre » vers `#lettre`. En dessous de 1280 px : inchangé.
- **Schémas** (`Schema`) : uniquement à partir de phrases déjà présentes dans l'article, aucun chiffre ni règle en plus. Mots en vrai texte SVG, `<title>` et `<desc>`, 6 Ko au plus, clair et sombre. Fontaine générique ; chat en silhouette simple, jamais Kira.
- **Kira séparatrice** (`KiraSeparateur`, décorative, 56 px) : 2 au plus par article, entre deux bandes, jamais à côté d'un `KiraNote`, d'un `VetNotice`, d'une fiche ou d'un encadré produit, d'un bouton Amazon, du tableau comparatif, d'un quiz ou d'un test.
- **Photos du corps** : 3 à 5 par article (sans la photo d'en-tête), une toutes les 2 ou 3 sections, en lien avec la section. Jamais à côté d'un schéma, test, quiz ou tableau ; jamais deux fois la même sur une page. Formats `Photo`, `PhotoMoyenne`, `PhotoLarge` (21:9, 1 par article au plus) et `PhotoDuo` (2 × 3:4). Toujours en chargement différé, jamais dans le premier écran.
- **Fin de lecture** : `FinDeLecture` envoie une fois par page l'événement Umami `fin-de-lecture` (page et type d'article seulement), listé sur `/confidentialite/`.

## 11 quinquies. Le carnet
- **Stockage** : `src/lib/carnet.ts`, localStorage, clé `mm-carnet`, `version: 1`, même lecture prudente que le profil. **Rien n'est retenu sans profil** (`majCarnet` ne fait rien) et **rien ne part vers Umami** ni ailleurs. Jamais de prénom dans le carnet. « Oublier » et « Tout effacer » effacent le profil et le carnet.
- **Contenu** : équipement coché, listes cochées (`listes[id]`), articles lus jusqu'au bout (`lus`, 100 au plus, via `FinDeLecture`), quiz et tests faits, valeurs retenues dans 3 outils (combien de litières, combien d'eau, autonomie du distributeur), visite de la bande.
- **Jauge** : les 7 essentiels de la partie « L'équipement indispensable dès le premier jour » du guide arrivée, et rien d'autre. **Badges** calculés à partir du carnet (`src/lib/badges.ts`), jamais stockés.
- **Listes à mémoire** : `ListeSignes memoire="…"`, chaque case a un `id` ; les `id` (et la prop `equipement`, qui relie des cases à la jauge) doivent être ceux de `src/lib/listes.ts`, sinon le build échoue. Le plan anti-griffes (`PlanGuide`) y est aussi.
- **Page `/carnet/`** : noindex, hors plan du site, hors flux, sans épingle, **aucun lien Amazon** ; lien d'entrée dans le pied de page.
- **Kira** : seulement les textes validés par Romain (pack 8b, partie 0).
