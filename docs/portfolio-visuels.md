# Visuels du portfolio

## Galeries des projets

Chaque galerie commence par `hero.webp`, qui montre l’accueil du projet. Les vues suivantes illustrent chacune une fonctionnalité. Pour un élément précis, comme la palette de Clik, cadrer la capture sur l’outil et le résultat de son utilisation. Le format conseillé est de 8:5. La galerie conserve les proportions des images.

Les visuels sont servis depuis `apps/web/public/portfolio/<slug>/<image>.webp`. Leur ordre et leurs légendes sont définis dans [project-features.ts](../apps/web/src/components/portfolio/project-features.ts) et les [catalogues français et anglais](../apps/web/messages). Les captures conservent la langue de l’interface d’origine.

| Projet | Origine des visuels |
| --- | --- |
| Toma Stack | Accueil, services, connexion, édition et palette de commandes de [Toma Stack](https://github.com/Thomas97417/toma-stack), avec un [espace de travail de démonstration](../apps/web/public/portfolio/toma-stack/workspace.webp). |
| Clik | Accueil interactif, atelier 3D, choix de couleur, vue de dessus, galerie et défi sur [clik.build](https://clik.build/). |
| Trame | Accueil, choix du format, scénario et essai guidé de « La Cité d’Apex » exécutés localement. Les [illustrations de l’atelier](https://github.com/Thomas97417/easy-comics/tree/main/apps/web/public/comic/atelier) montrent les cases, les calques et la publication. |
| Fugace | Accueil et réception sur [fugace.link](https://fugace.link/). Les trois étapes du partage sont cadrées séparément à partir des composants de démonstration du site. |
| Metadata Reader | Captures locales de [Metadata Reader](https://github.com/Thomas97417/metadata-reader) avec les [trois exemples du site](https://github.com/Thomas97417/metadata-reader/tree/master/public/artwork). L’[accueil](../apps/web/public/portfolio/metadata-reader/hero.webp) montre le voilier de DreamShaper XL. Les vues du Studio couvrent l’import, les réglages, le JSON, la vérification d’une copie et l’export ZIP. |
| KSCAN | Accueil, recherche, offre, profil d’entreprise et présentation publique de la comparaison avec le CV et du suivi des candidatures sur [KSCAN](https://kscan.io/fr). |
| The Page | Le texte collectif constitue l’accueil de [The Page](https://github.com/Thomas97417/the-page). Les composants de lecture, de rédaction et de sélection du pays sont exécutés localement avec cinquante mots de démonstration, sans achat. |

## Couvertures et profil

Les couvertures ont été créées avec l’outil intégré ImageGen, puis exportées en WebP à 1 120 × 840 pixels avec Sharp (qualité 87). La grille et les fiches réutilisent les mêmes fichiers. Le symbole orange est un [SVG](../apps/web/public/portfolio/mark.svg).

L’[avatar de Thomas](../apps/web/public/portfolio/thomas.jpg) est une copie locale de sa [photo de profil GitHub](https://github.com/Thomas97417). La grille, la liste et la fiche de profil utilisent le même fichier.

Les consignes d’origine sont reproduites ci-dessous en anglais. Chaque image a été générée séparément sur fond opaque.

## [toma-stack](../apps/web/public/portfolio/toma-stack.webp)

```text
Use case: stylized-concept. A single high-end product artwork, landscape 4:3, edge
to edge, NO text. A sculptural developer stack icon, three perfectly parallel
floating thick rounded-square slabs in an isometric exploded stack, top-center of
the image to bottom-center, on a beautiful deep near-black subtly grainy charcoal
studio background. Each slab is exactly the same shape and size, separated by a
distinct narrow air gap. Very clean, precise, slightly top down, symmetrical over a
corner view. Top slab is translucent glowing vivid tangerine orange satin frosted
acrylic with subtle rim light and glossy glass clear polished rounded edges, second
is transparent vivid glowing red-orange glass, third slab at bottom is dark smoked
obsidian glass / dark brushed shiny titanium reflecting orange light. Crisp bevel
highlights, bright orange light glows through the layers and lights up adjacent
edges, subtle caustic reflection on ground. The silhouette is compact and iconic
like a 3D version of a layers icon, fills roughly 58% of canvas width and 75% of
canvas height with comfortable breathing space around the whole object. All objects
centered. Designer industrial minimalist tech art, tactile and refined, extremely
realistic raytracing, Octane or Redshift materials, subtle soft film grain. No
additional objects. No text, logo marks, shapes printed on the slabs, symbols,
branding, borders, framing, typography, UI, characters or line art.
```

## [clik](../apps/web/public/portfolio/clik.webp)

```text
Use case: stylized-concept. Bright playful premium product art for a digital
brick-building workshop. Single full bleed landscape 4:3 studio shot. On a
continuous flat warm golden sunflower yellow seamless studio backdrop and floor
stands a beautiful miniature chunky joyful retro racing car built entirely from
shiny interlocking toy construction bricks with circular studs, main body vivid
bright red, small ivory central racing stripe, bright blue transparent windshield,
black chunky rubber tires with creamy white center hubs, round headlights, cute
small rear spoiler made of bricks. A quirky and artfully designed minimalist classic
1980s blocky toy racer. Elevated three quarter front view, front pointed toward
lower left. Centered hero, generous yellow margin on all sides. Car occupies about
64% image width. Two small loose toy bricks (one blue 1x2 and one red 1x1) sit
casually nearby as if placed by hand, well within frame. Bold sharp silhouette of a
real buildable toy, clearly visible brick studs. Expensive playful art direction,
realistic molded plastic with tiny seams, crisp edges, softbox glossy highlights,
sunlit from top left, natural soft directional cast shadows and warm ambient
occlusion, photoreal Octane render. Bright yellow top to bottom. No white
background, no letters, no text, no numbers, no logos or labels on any part, no
frame, no person, no package, no base plate.
```

## [easy-comics](../apps/web/public/portfolio/easy-comics.webp)

```text
Use case: illustration-story. A single gorgeous vintage Japanese action manga panel
as a full-bleed illustration. Landscape 4:3 format. Striking dynamic close-up
profile portrait, an original young adult woman motorcycle courier, looking
intensely to the right, stylish short wildly windblown black hair sweeping left,
large retro racing goggles pushed up above her forehead, billowing vivid scarlet red
scarf flowing out of the image to the left behind her, black biker jacket collar at
the very bottom. Right-facing confident determined eye with piercing expression, her
face and eye are the focal point near the upper middle of the frame. Close dramatic
crop, only head and shoulders, top of hair cut by top edge, diagonal dynamic
perspective. Background is warm ivory printed paper with graphic black ink speed
lines sweeping left and a few fine halftone screentone patterns. Strictly limited
screenprinted palette of rich black India ink, warm ivory, and bold vibrant
vermilion red as spot color only (scarf and some speed streaks). Exquisite
hand-inked line quality, expressive highlights, loose brush dry ink textures, deep
graphic black shapes, detailed vintage Japanese comics craftsmanship, printed
halftone texture clearly visible. Sophisticated, iconic. Fill right to left to the
edges. No words, no lettering, no typography, no text, no kanji, no speech bubble,
no logos, no watermark, no frame, no panel border, no UI.
```

## [private-cloud](../apps/web/public/portfolio/private-cloud.webp)

```text
Use case: stylized-concept. A surreal tactile 3D editorial artwork for file sharing,
iconic simple composition. Full bleed landscape aspect ratio 4:3. A single chunky
translucent vivid azure-cobalt BLUE glass file folder with rounded corners and a
raised tab at back left, slightly open and tilted dynamically in midair, floating
weightless above a light pastel periwinkle sky-blue studio ground. A very fluffy
little white real cumulus cloud is being stored inside and billows out of the top of
the folder into the air, a lovely tactile contrast. The cloud has 3 or 4 voluptuous
soft round airy puffs like a classic cloud silhouette but the wispy edges, white
sun-kissed light and incredible fine soft detail of a real white cloud. Slightly
above, three quarter front view so that the folder shape is immediately clear. Front
folder panel is richly saturated blue thick translucent glossy acrylic, softly
bevelled edges, beautiful deep blue refractions and caustics, small white specular
glints, partly reveals the soft white cloud inside. Single composition centered,
fills 58% of canvas width and 70% of height with generous clean pastel blue margin
around all sides. Diffuse subtle shadow below. Soft directional lighting from upper
left. Bright, playful, expensive photoreal Octane render, minimalist and impeccably
art directed. Blue background to all edges. No other objects, no sheet of paper, no
symbols, no logos or interface, no lettering or text, no frame.
```

## [metadata-reader](../apps/web/public/portfolio/metadata-reader.webp)

```text
Use case: stylized-concept. A single tactile 3D editorial illustration for an
image metadata reader. Full bleed landscape 4:3 product still life on a smooth
pastel lilac seamless studio background. A single slightly counterclockwise
tilted instant photo print with a tactile ivory paper border floats just above
the surface. The print shows a striking dreamy landscape of deep violet
mountain ridges receding into coral pink mist, a bright apricot setting sun
and a peach sky. In front of it, a large magnifying glass with a chunky glossy
translucent deep violet acrylic rim and a short matching handle pointing
diagonally down to the right hovers over the photo. The crystal clear circular
lens reveals a magnified mosaic of distinct square pixels in the same sunset
colors where the mountain meets the sky. The rest of the photo is sharp and
smooth. A beautifully simple, compact silhouette, recognizable at thumbnail
size. Entire print and magnifier in frame as a centered group, filling about
70% of the width and 78% of the height. Almost straight-on view from slightly
above, soft shadows below, softbox light from upper left, polished bevels,
subtle glass caustics, photoreal Octane render. Generous lilac margin on all
sides. No words, letters, numbers, logos, UI, people, hands or extra objects.
```

## [kscan](../apps/web/public/portfolio/kscan.webp)

Le [logo de KSCAN](https://kscan.io/Logo_kscan.png) a servi de référence pour la forme et les couleurs.

```text
Use case: style-transfer. Create a full-bleed landscape 4:3 portfolio cover
for KSCAN, a recruitment platform. Use the supplied flat logo as the exact
silhouette reference for a freestanding studio sculpture. Reproduce its three
separate components in their original positions and proportions. A continuous
chunky turquoise bent stroke with a vertical base and a long, rounded, rising
diagonal, a separate short rounded stroke at bottom right, and one vivid
tangerine orange sphere suspended above the bend at upper left. Keep the gaps
open. Translate both cyan pieces into thick, beautifully translucent aqua cast
glass with satin faces, polished rounded edges and intense teal refractions.
Give the orange sphere a gently textured glossy ceramic finish. Straight-on
view turned just enough to see the sculptural depth. Float the whole mark a
little above a smooth pale mint studio floor on a matching seamless mint
background. Soft shadows and bright cyan caustics on the floor, sunlight
from upper left, restrained specular highlights. Premium tactile product
photography, photorealistic ray tracing. The emblem is centered, takes up
about 74% of the image height and has ample space all around. Keep the
background opaque to every edge. No additional text, objects, frames,
watermarks, platforms, supporting rods or interface.
```

## [the-page](../apps/web/public/portfolio/the-page.webp)

```text
Use case: ads-marketing. Create a landscape 4:3 aspect ratio, full bleed, Swiss
typographic editorial artwork. The whole canvas IS softly warm off-white ivory
uncoated paper that has been neatly folded several times and reopened. Straight-on
flat lay close-up macro from directly above. Light from upper left catches the fine
tooth and slight ripples in the pressed paper and the natural shadows and highlights
on the folds. One distinctive vertical fold crease just left of center, a second
further right, and one intersecting horizontal fold slightly below center. Subtly
worn paper texture. Printed directly across the middle in very large jet-black,
closely kerned, elegantly weighty high-contrast classic Times Roman serif book type
with a large black full stop, the single lowercase phrase "the page." Exactly this
text, single horizontal line. Text is straight, precisely centered both horizontally
and vertically and takes up about 73% of the entire image width. Slight distortion
of printed letters as they hit the creases. Premium designer typographic poster
identity, rich matte black ink. Only the paper as surface, flat to all four edges,
no margins or outside visible. Photograph, tactility, natural highlights and
shadows, crisp and minimalist. No other text or marks, no extra illustrations, no
rules or lines, no icons, no edges, no mockup background, no border, no UI.
```
