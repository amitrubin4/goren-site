/* Goren — translations (Hebrew is the page's own markup; English and French below). */
(() => {
  "use strict";
  const LANGS = ["he", "en", "fr"];
  const NB = " "; // French spacing before : ; ! ?

  const en = {
    "meta.title": "Goren — Galilean Kitchen",
    "meta.desc": "Goren — a chef's restaurant in the Upper Galilee. Seasonal cooking from the garden, a wood-fired oven and local wine.",
    skip: "Skip to content",
    brand: "Goren",
    "logo.aria": "Goren — back to top",
    "nav.aria": "Main navigation",
    "drawer.aria": "Mobile navigation",
    "nav.story": "Our story",
    "nav.menu": "Menu",
    "nav.chef": "The chef",
    "nav.spaces": "The place",
    "nav.visit": "Visit",
    "cta.book": "Book a table",
    "burger.open": "Open menu",
    "burger.close": "Close menu",

    "hero.eyebrow": "Chef's restaurant · Upper Galilee",
    "hero.title": "A meal<br>that begins <em>in the soil</em>",
    "hero.lead": "Seasonal cooking from our own garden, a wood-fired oven lit since morning, and wine from the vineyard just past the fence. One long table, and all the time in the world.",
    "hero.menuBtn": "See the seasonal menu",
    "facts.open": "<span>Open</span>Wed–Sat · until 23:00",
    "facts.addr": "<span>Address</span>4 Derech HaKramim, Upper Galilee",
    "facts.phone": "Phone",
    scroll: "Scroll down",

    "story.alt": "Artichokes, tomatoes, figs, za'atar, olives and sourdough bread on a wooden table",
    "story.cap": "This morning's harvest, ready for the kitchen",
    "story.eyebrow": "Our story",
    "story.title": "What grows here<br>ends up on the plate.",
    "story.p1": "Goren was born in an old stone house on the hillside that was once the village threshing floor — a <em>goren</em> in Hebrew. What began as a small vegetable patch beside the kitchen has grown, over the years, into twelve dunams (about three acres) of vegetables, herbs, olive trees and a young vineyard.",
    "story.p2": "The menu follows what the land gives. In winter that means artichokes, wild mallow and root vegetables; in summer, tomatoes, figs and grapes. Whatever we don't grow ourselves comes from farmers, shepherds and makers who live a short drive away.",
    "stats.d1": "dunams of garden and vineyard",
    "stats.d2": "radius of our suppliers",
    "stats.d3": "long one, for every guest",
    "stats.s2": " km",
    "stats.s3": " table",

    "menu.eyebrow": "Winter menu",
    "menu.title": "The season at the table",
    "menu.sub": "Dishes change almost every week. Here are a few favorites from this winter.",
    "d1.alt": "Charred eggplant with tahini, pomegranate and herbs",
    "d1.name": "Fire-roasted eggplant",
    "d1.desc": "Raw tahini, pomegranate, olive oil from our own harvest",
    "d2.alt": "Cherry tomato, fig and labneh salad",
    "d2.name": "Tomatoes & figs",
    "d2.desc": "Goat's milk labneh, wild herbs, toasted seeds",
    "d3.alt": "Roast lamb shoulder with smoked freekeh and shallots",
    "d3.name": "Wood-oven lamb shoulder",
    "d3.desc": "12 hours in the oven, smoked freekeh, shallots and za'atar",
    "d4.alt": "Semolina cake with orange blossom syrup and goat's milk ice cream",
    "d4.name": "Warm semolina cake",
    "d4.desc": "Orange blossom syrup, goat's milk ice cream, pistachio",

    "tabs.aria": "Menu categories",
    "tabs.start": "Starters",
    "tabs.main": "Mains",
    "tabs.sweet": "Desserts",
    "tabs.wine": "Wine",
    "s1.name": "Sourdough from the oven",
    "s1.desc": "Smoked butter, sea salt, olive oil",
    "s2.desc": "Raw tahini, pomegranate, olive oil",
    "s3.desc": "Goat's milk labneh, wild herbs",
    "s4.name": "Roasted artichoke",
    "s4.desc": "Preserved lemon, garlic confit, breadcrumbs",
    "s5.name": "Sea fish sashimi",
    "s5.desc": "Garden sorrel, green oil, chili",
    "m1.desc": "Smoked freekeh, shallots, za'atar",
    "m2.name": "Market fish over the embers",
    "m2.desc": "Roasted roots, herb butter",
    "m3.name": "Oven-roasted chicken thighs",
    "m3.desc": "Grapes, dried rose petals, hand-rolled couscous",
    "m4.name": "Pumpkin gnocchi",
    "m4.desc": "Sage, walnuts, aged sheep's cheese",
    "w1.desc": "Orange blossom, goat's milk ice cream, pistachio",
    "w2.name": "Figs in honey",
    "w2.desc": "Sheep's yogurt, thyme, almonds",
    "w3.name": "Chocolate & olive oil",
    "w3.desc": "Sea salt, crème fraîche, citrus",
    "v1.name": "Estate white · 2025",
    "v1.desc": "Roussanne and Viognier, mineral and fresh",
    "v2.name": "Rosé · 2025",
    "v2.desc": "Grenache, wild strawberry and flowers",
    "v3.name": "Cellar red · 2023",
    "v3.desc": "Old-vine Carignan, spice and dark fruit",
    "carte.note": "Prices in Israeli shekels (₪); wine by the glass / bottle. We happily adapt dishes for vegetarians, vegans and allergies — just tell us when you book.",

    "quote.aria": "Our philosophy",
    "quote.text": "“We don't decide what to cook.<br>The garden decides. We just listen.”",
    "quote.cite": "From Goren's kitchen",

    "chef.eyebrow": "The chef",
    "chef.name": "Yoav Shahar",
    "chef.p1": "After a decade in kitchens in Tel Aviv, Lyon and San Sebastián, Yoav came back to the Galilee with a single question: what does a kitchen look like when it starts in the garden rather than with a supplier?",
    "chef.p2": "The answer is Goren. The wood oven burns from early morning, the bread proofs overnight, and the menu is rewritten every day on a chalkboard, based on what was picked that morning.",
    "chef.alt": "Chef Yoav Shahar in the stone kitchen, with the wood-fired oven behind him",

    "spaces.eyebrow": "The place",
    "spaces.title": "Three spaces, one spirit",
    "g1.cap": "The Stone Hall · 40 guests around the wood-fired oven",
    "g1.alt": "Stone hall with arches and a wood-fired oven",
    "g1.label": "<strong>The Stone Hall</strong>40 guests around the wood-fired oven",
    "g2.cap": "The Terrace · one long table facing the sunset",
    "g2.alt": "Terrace with a long table and olive trees facing the Galilee hills",
    "g2.label": "<strong>The Terrace</strong>A long table facing the sunset",
    "g3.cap": "The Cellar · wine tastings for small groups",
    "g3.alt": "Vaulted wine cellar with wooden barrels",
    "g3.label": "<strong>The Cellar</strong>Wine tastings for small groups",
    "g4.cap": "The Garden · harvest walk on Saturday mornings",
    "g4.alt": "Garden terraces and vineyard at sunrise",
    "g4.label": "<strong>The Garden</strong>Harvest walk on Saturday mornings",
    "e1.name": "Chef's dinner",
    "e1.desc": "Seven courses led by the garden, with wine pairings from the cellar.",
    "e1.price": "₪380 per guest",
    "e2.name": "Morning in the garden",
    "e2.desc": "A harvest walk with the chef, followed by breakfast on the terrace.",
    "e2.price": "₪220 per guest",
    "e3.name": "Private event",
    "e3.desc": "The whole place to yourselves, up to 60 guests, with a menu made for you.",
    "e3.price": "By arrangement",

    "voices.aria": "What our guests say",
    "r1.text": "“A meal you remember for years. The lamb from the oven, the light on the terrace, and the feeling that someone truly thought about every detail.”",
    "r1.by": "Noa L. · Tel Aviv",
    "r2.text": "“We came for lunch and stayed until sunset. The chef came out to tell us about every dish, and the estate wine was a lovely surprise.”",
    "r2.by": "Uri & Gal · Haifa",
    "r3.text": "“We celebrated Dad's sixtieth birthday here. A walk in the garden, a long meal, and the semolina cake to finish. Perfect.”",
    "r3.by": "Michal R. · Jerusalem",
    "dots.aria": "Choose a review",
    "dots.1": "Review 1",
    "dots.2": "Review 2",
    "dots.3": "Review 3",

    "reserve.title": "Save yourself<br>a seat at the table",
    "reserve.p": "We take bookings up to two months ahead. For groups larger than eight, or for a private event, give us a call.",
    "hours.1": "<strong>Wed–Thu</strong>12:00–23:00",
    "hours.2": "<strong>Fri–Sat</strong>09:00–23:00",
    "hours.3": "<strong>Sun–Tue</strong>Closed — harvest days",
    "f.date": "Date",
    "f.dateErr": "Choose a date (we're open Wed–Sat)",
    "f.time": "Time",
    "f.timePick": "Choose a time",
    "f.guests": "Number of guests",
    "f.less": "Fewer guests",
    "f.more": "More guests",
    "f.name": "Full name",
    "f.nameErr": "What should we call you?",
    "f.phone": "Phone",
    "f.phoneErr": "An Israeli phone number, e.g. 050-0000000",
    "f.notes": "Anything we should know? <small>(optional)</small>",
    "f.notesPh": "Allergies, a birthday, a high chair…",
    "f.submit": "Send booking request",
    "f.fine": "This is a sample site, so the form doesn't send any information anywhere.",
    "f.thanks": "Thank you,",
    "f.bang": "!",
    "f.again": "Make another booking",

    "footer.tag": "Galilean kitchen · garden · vineyard",
    "footer.howH": "Getting here",
    "footer.how": "4 Derech HaKramim<br>Upper Galilee<br>Free parking at the entrance",
    "footer.hoursH": "Hours",
    "footer.hours": "Wed–Thu · 12:00–23:00<br>Fri–Sat · 09:00–23:00<br>Sun–Tue · Closed",
    "footer.talkH": "Get in touch",
    "social.ig": "Instagram",
    "social.fb": "Facebook",
    "social.wa": "WhatsApp",
    "footer.base": "© 2026 Goren. A sample site only: the business, names and prices are fictional. Images and video were created with ImagineArt.",
    "footer.top": "Back to top ↑",

    "lb.aria": "Enlarged image",
    "lb.close": "Close",
    "lb.prev": "Previous image",
    "lb.next": "Next image",

    locale: "en-GB",
    done: (g, date, time) =>
      `We've saved a request for a table for ${g === 1 ? "one" : g} on ${date} at ${time}. For a real booking, we'd get back to you to confirm.`,
  };

  const fr = {
    "meta.title": "Goren — Cuisine de Galilée",
    "meta.desc": "Goren — restaurant de chef en Haute-Galilée. Cuisine de saison du potager, four à bois et vin local.",
    skip: "Aller au contenu",
    brand: "Goren",
    "logo.aria": "Goren — retour en haut",
    "nav.aria": "Navigation principale",
    "drawer.aria": "Navigation mobile",
    "nav.story": "Notre histoire",
    "nav.menu": "La carte",
    "nav.chef": "Le chef",
    "nav.spaces": "Le lieu",
    "nav.visit": "Infos",
    "cta.book": "Réserver une table",
    "burger.open": "Ouvrir le menu",
    "burger.close": "Fermer le menu",

    "hero.eyebrow": "Restaurant de chef · Haute-Galilée",
    "hero.title": "Un repas<br>qui naît <em>de la terre</em>",
    "hero.lead": "Une cuisine de saison née de notre potager, un four à bois allumé dès le matin et le vin de la vigne, juste derrière la clôture. Une seule grande table, et tout le temps du monde.",
    "hero.menuBtn": "Découvrir la carte",
    "facts.open": "<span>Ouvert</span>mer–sam · jusqu'à 23h",
    "facts.addr": "<span>Adresse</span>4, Derech HaKramim, Haute-Galilée",
    "facts.phone": "Téléphone",
    scroll: "Faire défiler",

    "story.alt": "Artichauts, tomates, figues, zaatar, olives et pain au levain sur une table en bois",
    "story.cap": "La récolte du matin, prête pour la cuisine",
    "story.eyebrow": "Notre histoire",
    "story.title": "Ce qui pousse ici<br>finit dans l'assiette.",
    "story.p1": "Goren est née dans une vieille maison de pierre à flanc de colline, qui fut autrefois l'aire de battage du village — <em>goren</em> en hébreu. Le petit potager d'à côté de la cuisine est devenu, au fil des ans, douze dounams (1,2&nbsp;hectare) de légumes, d'herbes aromatiques, d'oliviers et une jeune vigne.",
    "story.p2": "La carte suit ce que donne la terre. En hiver, ce sont les artichauts, la mauve sauvage et les racines&nbsp;; en été, les tomates, les figues et le raisin. Ce que nous ne cultivons pas nous-mêmes vient d'agriculteurs, de bergers et d'artisans installés à quelques minutes de route.",
    "stats.d1": "dounams de potager et de vigne",
    "stats.d2": "rayon de nos fournisseurs",
    "stats.d3": "longue, pour tous les convives",
    "stats.s2": NB + "km",
    "stats.s3": NB + "table",

    "menu.eyebrow": "Carte d'hiver",
    "menu.title": "La saison à table",
    "menu.sub": "Des plats qui changent presque chaque semaine. Voici quelques coups de cœur de cet hiver.",
    "d1.alt": "Aubergine brûlée au tahini, grenade et herbes",
    "d1.name": "Aubergine à la braise",
    "d1.desc": "Tahini brut, grenade, huile d'olive de notre récolte",
    "d2.alt": "Salade de tomates cerises, figues et labneh",
    "d2.name": "Tomates et figues",
    "d2.desc": "Labneh de chèvre, herbes sauvages, graines grillées",
    "d3.alt": "Épaule d'agneau rôtie, freekeh fumé et échalotes",
    "d3.name": "Épaule d'agneau au four à bois",
    "d3.desc": "12 heures au four, freekeh fumé, échalotes et zaatar",
    "d4.alt": "Gâteau de semoule, sirop à la fleur d'oranger et glace au lait de chèvre",
    "d4.name": "Gâteau de semoule tiède",
    "d4.desc": "Sirop à la fleur d'oranger, glace au lait de chèvre, pistache",

    "tabs.aria": "Catégories de la carte",
    "tabs.start": "Entrées",
    "tabs.main": "Plats",
    "tabs.sweet": "Desserts",
    "tabs.wine": "Vins",
    "s1.name": "Pain au levain du four",
    "s1.desc": "Beurre fumé, sel de mer, huile d'olive",
    "s2.desc": "Tahini brut, grenade, huile d'olive",
    "s3.desc": "Labneh de chèvre, herbes sauvages",
    "s4.name": "Artichaut rôti",
    "s4.desc": "Citron confit, ail confit, chapelure",
    "s5.name": "Sashimi de poisson de mer",
    "s5.desc": "Oseille du potager, huile verte, piment",
    "m1.desc": "Freekeh fumé, échalotes, zaatar",
    "m2.name": "Poisson du marché sur la braise",
    "m2.desc": "Racines rôties, beurre aux herbes",
    "m3.name": "Hauts de cuisse de poulet au four",
    "m3.desc": "Raisins, pétales de rose séchés, couscous roulé main",
    "m4.name": "Gnocchis de potiron",
    "m4.desc": "Sauge, noix, fromage de brebis affiné",
    "w1.desc": "Fleur d'oranger, glace au lait de chèvre, pistache",
    "w2.name": "Figues au miel",
    "w2.desc": "Yaourt de brebis, thym, amandes",
    "w3.name": "Chocolat et huile d'olive",
    "w3.desc": "Sel de mer, crème fraîche, agrumes",
    "v1.name": "Blanc du domaine · 2025",
    "v1.desc": "Roussanne et viognier, minéral et frais",
    "v2.name": "Rosé · 2025",
    "v2.desc": "Grenache, fraise des bois et fleurs",
    "v3.name": "Rouge de la cave · 2023",
    "v3.desc": "Carignan de vieilles vignes, épices et fruits noirs",
    "carte.note": "Prix en shekels (₪)&nbsp;; vins au verre / à la bouteille. Nous adaptons volontiers les plats pour les végétariens, les végans et les allergies&nbsp;: dites-le-nous en réservant.",

    "quote.aria": "Notre philosophie",
    "quote.text": "«&nbsp;Ce n'est pas nous qui décidons quoi cuisiner.<br>C'est le potager. Nous, on écoute.&nbsp;»",
    "quote.cite": "Dans la cuisine de Goren",

    "chef.eyebrow": "Le chef",
    "chef.name": "Yoav Shahar",
    "chef.p1": "Après dix ans en cuisine à Tel-Aviv, Lyon et Saint-Sébastien, Yoav est revenu en Galilée avec une seule question&nbsp;: à quoi ressemble une cuisine qui commence au potager plutôt que chez le fournisseur&nbsp;?",
    "chef.p2": "La réponse, c'est Goren. Le four à bois brûle dès le matin, le pain lève toute la nuit, et la carte est réécrite chaque jour à la craie, selon la cueillette du matin.",
    "chef.alt": "Le chef Yoav Shahar dans la cuisine en pierre, devant le four à bois",

    "spaces.eyebrow": "Le lieu",
    "spaces.title": "Trois espaces, une même âme",
    "g1.cap": "La salle de pierre · 40 convives autour du four à bois",
    "g1.alt": "Salle en pierre voûtée avec un four à bois",
    "g1.label": "<strong>La salle de pierre</strong>40 convives autour du four à bois",
    "g2.cap": "La terrasse · une longue table face au coucher du soleil",
    "g2.alt": "Terrasse avec une longue table et des oliviers face aux collines de Galilée",
    "g2.label": "<strong>La terrasse</strong>Une longue table face au couchant",
    "g3.cap": "La cave · dégustations en petits groupes",
    "g3.alt": "Cave voûtée avec des fûts en bois",
    "g3.label": "<strong>La cave</strong>Dégustations en petits groupes",
    "g4.cap": "Le potager · cueillette guidée le samedi matin",
    "g4.alt": "Terrasses du potager et vigne au lever du soleil",
    "g4.label": "<strong>Le potager</strong>Cueillette guidée le samedi matin",
    "e1.name": "Le dîner du chef",
    "e1.desc": "Sept plats dictés par le potager, avec accords mets et vins de la cave.",
    "e1.price": "380&nbsp;₪ par personne",
    "e2.name": "Matinée au potager",
    "e2.desc": "Cueillette avec le chef, suivie d'un petit-déjeuner sur la terrasse.",
    "e2.price": "220&nbsp;₪ par personne",
    "e3.name": "Événement privé",
    "e3.desc": "Le lieu rien que pour vous, jusqu'à 60 invités, avec un menu sur mesure.",
    "e3.price": "Sur demande",

    "voices.aria": "Ce que disent nos convives",
    "r1.text": "«&nbsp;Un repas dont on se souvient des années. L'agneau du four, la lumière sur la terrasse, et le sentiment que chaque détail a vraiment été pensé.&nbsp;»",
    "r1.by": "Noa L. · Tel-Aviv",
    "r2.text": "«&nbsp;Venus pour déjeuner, nous sommes restés jusqu'au coucher du soleil. Le chef est venu nous présenter chaque plat, et le vin du domaine nous a agréablement surpris.&nbsp;»",
    "r2.by": "Ouri et Gal · Haïfa",
    "r3.text": "«&nbsp;Nous avons fêté ici les soixante ans de papa. Une balade au potager, un long repas et, pour finir, le gâteau de semoule. Parfait.&nbsp;»",
    "r3.by": "Michal R. · Jérusalem",
    "dots.aria": "Choisir un avis",
    "dots.1": "Avis 1",
    "dots.2": "Avis 2",
    "dots.3": "Avis 3",

    "reserve.title": "Gardez-vous<br>une place à table",
    "reserve.p": "Nous prenons les réservations jusqu'à deux mois à l'avance. Pour les groupes de plus de huit personnes, ou pour un événement privé, appelez-nous.",
    "hours.1": "<strong>Mer–jeu</strong>12h–23h",
    "hours.2": "<strong>Ven–sam</strong>9h–23h",
    "hours.3": "<strong>Dim–mar</strong>Fermé, jours de récolte",
    "f.date": "Date",
    "f.dateErr": "Choisissez une date (ouvert du mercredi au samedi)",
    "f.time": "Heure",
    "f.timePick": "Choisissez une heure",
    "f.guests": "Nombre de convives",
    "f.less": "Moins de convives",
    "f.more": "Plus de convives",
    "f.name": "Nom complet",
    "f.nameErr": "Comment devons-nous vous appeler" + NB + "?",
    "f.phone": "Téléphone",
    "f.phoneErr": "Un numéro israélien, par ex. 050-0000000",
    "f.notes": "Quelque chose à nous signaler&nbsp;? <small>(facultatif)</small>",
    "f.notesPh": "Allergies, anniversaire, chaise haute…",
    "f.submit": "Envoyer la demande",
    "f.fine": "Ceci est un site d'exemple&nbsp;: le formulaire n'envoie aucune information.",
    "f.thanks": "Merci,",
    "f.bang": "&nbsp;!",
    "f.again": "Nouvelle réservation",

    "footer.tag": "Cuisine de Galilée · potager · vigne",
    "footer.howH": "Venir",
    "footer.how": "4, Derech HaKramim<br>Haute-Galilée<br>Parking gratuit à l'entrée",
    "footer.hoursH": "Horaires",
    "footer.hours": "Mer–jeu · 12h–23h<br>Ven–sam · 9h–23h<br>Dim–mar · Fermé",
    "footer.talkH": "Nous contacter",
    "social.ig": "Instagram",
    "social.fb": "Facebook",
    "social.wa": "WhatsApp",
    "footer.base": "© 2026 Goren. Site d'exemple uniquement&nbsp;: l'établissement, les noms et les prix sont fictifs. Images et vidéo créées avec ImagineArt.",
    "footer.top": "Retour en haut ↑",

    "lb.aria": "Image agrandie",
    "lb.close": "Fermer",
    "lb.prev": "Image précédente",
    "lb.next": "Image suivante",

    locale: "fr-FR",
    done: (g, date, time) =>
      `Nous avons enregistré une demande de table pour ${g === 1 ? "une personne" : g + " personnes"} le ${date} à ${time.replace(":", "h")}. Pour une vraie réservation, nous vous recontacterions pour confirmer.`,
  };

  /* Hebrew: read the original markup once, plus the strings that only live in JS. */
  const he = {
    "burger.open": "פתיחת תפריט",
    "burger.close": "סגירת תפריט",
    locale: "he-IL",
    done: (g, date, time) =>
      `שמרנו בקשה לשולחן ${g === 1 ? "לסועד אחד" : "ל־" + g + " סועדים"} ב${date} בשעה ${time}. בהזמנה אמיתית היינו חוזרים אליכם לאישור.`,
  };
  he["meta.title"] = document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  he["meta.desc"] = metaDesc.content;
  // The inline head script may already have flipped <html> to ltr; the markup itself is always Hebrew.
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (!(k in he)) he[k] = el.innerHTML;
  });
  const attrPairs = (el) => el.dataset.i18nAttr.split(";").map((p) => p.split(":").map((s) => s.trim()));
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    attrPairs(el).forEach(([attr, k]) => { if (!(k in he)) he[k] = el.getAttribute(attr) || ""; });
  });

  const DICT = { he, en, fr };
  let lang = "he";
  const t = (k) => (DICT[lang][k] != null ? DICT[lang][k] : he[k] != null ? he[k] : k);

  const apply = (next, { save = true } = {}) => {
    if (!LANGS.includes(next)) next = "he";
    lang = next;
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "he" ? "rtl" : "ltr";
    document.title = t("meta.title");
    metaDesc.content = t("meta.desc");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = t(el.dataset.i18n);
      if (el.innerHTML !== v) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      attrPairs(el).forEach(([attr, k]) => {
        // aria-label / alt / placeholder take plain text, so turn &nbsp; back into a real character.
        el.setAttribute(attr, String(t(k)).replace(/&nbsp;/g, NB));
      });
    });
    document.querySelectorAll(".lang [data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    if (save) {
      try { localStorage.setItem("goren-lang", lang); } catch (e) {}
      const url = new URL(location.href);
      lang === "he" ? url.searchParams.delete("lang") : url.searchParams.set("lang", lang);
      history.replaceState(history.state, "", url);
    }
    root.classList.remove("i18n-pending");
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  };

  document.querySelectorAll(".lang [data-lang]").forEach((b) =>
    b.addEventListener("click", () => { if (b.dataset.lang !== lang) apply(b.dataset.lang); })
  );

  // Same choice the inline head script made: ?lang= first, then the saved choice.
  let start = new URLSearchParams(location.search).get("lang");
  if (!LANGS.includes(start)) { try { start = localStorage.getItem("goren-lang"); } catch (e) { start = null; } }
  apply(LANGS.includes(start) ? start : "he", { save: false });

  window.i18n = { t, get lang() { return lang; }, set: apply };
})();
