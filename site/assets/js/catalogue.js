/* ==========================================================================
   Catalogue Maison Valmonte — la seule liste à modifier pour les produits.
   La grille, les filtres, le zoom produit et le panier se construisent à partir d'ici.

   Ajouter une pièce : copier un bloc, changer ses valeurs, et déposer ses photos
   dans assets/produits/<dossier>/ en les nommant comme sa « ref » :
     <dossier>/<ref>.jpg                   grande photo (zoom)
     <dossier>/vignettes/<ref>.jpg         petite photo (grille, panier), facultative
     <dossier>/presentation-<ref>.jpg      mise en situation (-2, -3… s'il y en a plusieurs), facultative
   type : 'tableau' = œuvre unique montrée en entier sur un mur ; 'affiche' = même présentation, plusieurs exemplaires ; 'photo' = photo d'objet.
   statut : 'disponible' ou 'vendu'.   prix : en euros, ou null pour afficher « Prix sur demande ».
   ========================================================================== */

/* Coordonnées de la maison, utilisées par le panier */
window.BOUTIQUE = {
  telephone: '',        // numéro appelé depuis le panier, au format international, ex. '+33612345678'
  telephoneAffiche: ''  // le même, tel qu'il s'affiche, ex. '06 12 34 56 78'
};

window.CATALOGUE = {
  categories: [
    { id: 'objets', nom: 'Objets' },
    { id: 'vases', nom: 'Vases' },
    { id: 'luminaires', nom: 'Luminaires' },
    { id: 'mobilier', nom: 'Mobilier' },
    { id: 'art', nom: 'Art mural' },
    { id: 'affiches', nom: 'Affiches' }
  ],

  produits: [
    /* ---- Affiches (A3 ou A1) ---- */
    {
      ref: 'affiche-leopard', nom: "Léopard dans un arbre",
      categorie: 'affiches', type: 'affiche', statut: 'disponible', prix: null, // prix à confirmer
      photo: 'affiches/affiche-leopard-valmonte.jpg', vignette: 'affiches/vignettes/affiche-leopard-valmonte.jpg',
      description: "Un léopard descend le long d'un tronc, en noir et blanc sur fond blanc, sous le titre Valmonte. Affiche disponible au format A3 ou A1.",
      details: [['Formats', 'A3 ou A1']]
    },
    {
      ref: 'affiche-dalmatien', nom: "Dalmatien en sweat noir",
      categorie: 'affiches', type: 'affiche', statut: 'disponible', prix: null, // prix à confirmer
      photo: 'affiches/affiche-dalmatien-valmonte.jpg', vignette: 'affiches/vignettes/affiche-dalmatien-valmonte.jpg',
      description: "Un dalmatien encapuchonné, langue au vent : un portrait en noir et blanc plein d'humour, sous le titre Valmonte. Affiche disponible au format A3 ou A1.",
      details: [['Formats', 'A3 ou A1']]
    },
    {
      ref: 'affiche-911-golf', nom: "Porsche 911 verte au golf",
      categorie: 'affiches', type: 'affiche', statut: 'disponible', prix: null, // prix à confirmer
      photo: 'affiches/affiche-911-golf.jpg', vignette: 'affiches/vignettes/affiche-911-golf.jpg',
      description: "Une 911 vert profond, sac de golf sur le toit, sous un grand ciel bleu peint en matière. Affiche disponible au format A3 ou A1.",
      details: [['Formats', 'A3 ou A1']]
    },
    {
      ref: 'affiche-911-montagne', nom: "Porsche 911 en montagne",
      categorie: 'affiches', type: 'affiche', statut: 'disponible', prix: null, // prix à confirmer
      photo: 'affiches/affiche-911-montagne.jpg', vignette: 'affiches/vignettes/affiche-911-montagne.jpg',
      description: "Une 911 vue de dos sur une route enneigée, face aux sommets. Affiche disponible au format A3 ou A1.",
      details: [['Formats', 'A3 ou A1']]
    },
    {
      ref: 'affiche-356', nom: "Porsche 356 n°60",
      categorie: 'affiches', type: 'affiche', statut: 'disponible', prix: null, // prix à confirmer
      photo: 'affiches/affiche-356.jpg', vignette: 'affiches/vignettes/affiche-356.jpg',
      description: "Une 356 argent au numéro 60, portée par deux rubans bordeaux. Affiche disponible au format A3 ou A1.",
      details: [['Formats', 'A3 ou A1']]
    },
    {
      ref: 'affiche-911-rouge', nom: "Porsche 911 rouge minimaliste",
      categorie: 'affiches', type: 'affiche', statut: 'disponible', prix: null, // prix à confirmer
      photo: 'affiches/affiche-911-rouge.jpg', vignette: 'affiches/vignettes/affiche-911-rouge.jpg',
      description: "Une 911 rouge posée sur une diagonale noir et blanc : une composition épurée. Affiche disponible au format A3 ou A1.",
      details: [['Formats', 'A3 ou A1']]
    },
    {
      ref: 'affiche-ferrari-308', nom: "Ferrari 308 au palmier",
      categorie: 'affiches', type: 'affiche', statut: 'disponible', prix: null, // prix à confirmer
      photo: 'affiches/affiche-ferrari-308.jpg', vignette: 'affiches/vignettes/affiche-ferrari-308.jpg',
      description: "Une 308 rouge devant une façade blanche, un palmier et un ciel turquoise. Affiche disponible au format A3 ou A1.",
      details: [['Formats', 'A3 ou A1']]
    },
    {
      ref: 'affiche-le-mans', nom: "Circuit de la Sarthe, 24 Heures du Mans",
      categorie: 'affiches', type: 'photo', statut: 'disponible', prix: null, // prix à confirmer
      photo: 'affiches/affiche-le-mans.jpg', vignette: 'affiches/vignettes/affiche-le-mans.jpg',
      description: "Le tracé du circuit du Mans, ses caractéristiques et son histoire, sur fond bleu nuit. Photo de l'affiche encadrée en situation. Affiche disponible au format A3 ou A1.",
      details: [['Formats', 'A3 ou A1']]
    },

    /* ---- Tableaux d'Arome (textes de présentation provisoires) ---- */
    {
      ref: 'arome-la-chute-du-roi', nom: 'La chute du roi', artiste: 'Arome',
      categorie: 'art', type: 'tableau', statut: 'disponible', prix: 6800,
      photo: 'arome/arome-la-chute-du-roi.jpg', vignette: 'arome/vignettes/arome-la-chute-du-roi.jpg',
      description: "Un crâne bleu aux dents serrées fait face à un roi couronné d'or. Entre « Death » et « Life », Arome met en scène la fragilité du pouvoir dans une explosion de rouge et de jaune.",
      details: [['Artiste', 'Arome'], ['Œuvre', 'Originale, signée']]
    },
    {
      ref: 'arome-ocean-de-fleurs', nom: 'Océan de fleurs', artiste: 'Arome',
      categorie: 'art', type: 'tableau', statut: 'disponible', prix: 5900,
      photo: 'arome/arome-ocean-de-fleurs.jpg', vignette: 'arome/vignettes/arome-ocean-de-fleurs.jpg',
      description: "« Perdu dans un océan de fleurs » : un visage rêveur, une fleur à la main, au milieu d'une prairie bleue où la pluie croise le soleil.",
      details: [['Artiste', 'Arome'], ['Œuvre', 'Originale, signée']]
    },
    {
      ref: 'arome-supporte-moi', nom: 'Supporte-moi', artiste: 'Arome',
      categorie: 'art', type: 'tableau', statut: 'disponible', prix: 7500,
      photo: 'arome/arome-supporte-moi.jpg', vignette: 'arome/vignettes/arome-supporte-moi.jpg',
      description: "Deux visages qui se tiennent l'un l'autre, une main posée sur les yeux. Sur la toile brute, le bleu électrique répond à l'orange : une œuvre sur le soutien et l'abandon.",
      details: [['Artiste', 'Arome'], ['Œuvre', 'Originale, signée']]
    },
    {
      ref: 'arome-titans', nom: 'Titans', artiste: 'Arome',
      categorie: 'art', type: 'tableau', statut: 'disponible', prix: 4700,
      photo: 'arome/arome-titans.jpg', vignette: 'arome/vignettes/arome-titans.jpg',
      description: "« Urbain Brain », « Titan City » : deux géants s'interpellent au-dessus des immeubles, un papillon bleu entre eux. La ville comme un cri.",
      details: [['Artiste', 'Arome'], ['Œuvre', 'Originale, signée']]
    },
    {
      ref: 'arome-le-bain', nom: 'Le bain', artiste: 'Arome',
      categorie: 'art', type: 'tableau', statut: 'disponible', prix: 3900,
      photo: 'arome/arome-le-bain.jpg', vignette: 'arome/vignettes/arome-le-bain.jpg',
      description: "Une baigneuse auréolée s'abandonne dans une baignoire sur pieds, sous la pluie bleue de la douche. « Clean, clean, clean » : une scène d'intimité ironique, d'un trait vif sur fond blanc.",
      details: [['Artiste', 'Arome'], ['Œuvre', 'Originale, signée']]
    },
    {
      ref: 'arome-umbrella', nom: 'Umbrella', artiste: 'Arome',
      categorie: 'art', type: 'tableau', statut: 'disponible', prix: 5200,
      photo: 'arome/arome-umbrella.jpg', vignette: 'arome/vignettes/arome-umbrella.jpg',
      description: "Un parapluie rouge et blanc tendu sous un ciel de nuages qui ruissellent, face à deux crânes. L'humour noir d'Arome, en plein ciel bleu.",
      details: [['Artiste', 'Arome'], ['Œuvre', 'Originale, signée']]
    },
    {
      ref: 'arome-please', nom: 'Please', artiste: 'Arome',
      categorie: 'art', type: 'tableau', statut: 'disponible', prix: 2500,
      photo: 'arome/arome-please.jpg', vignette: 'arome/vignettes/arome-please.jpg',
      description: "Un visage couronné, bouche ouverte, auréolé de traits jaunes. Sur le côté, un mot griffonné : « Please ». Un portrait brut et direct.",
      details: [['Artiste', 'Arome'], ['Œuvre', 'Originale, signée']]
    },

    /* ---- Luminaires (texte de présentation provisoire) ---- */
    {
      ref: 'lampe-1920', nom: 'Lampe 1920',
      categorie: 'luminaires', type: 'photo', statut: 'disponible', prix: null, // prix à confirmer
      photo: 'luminaires/lampe-1920.jpg', vignette: 'luminaires/vignettes/lampe-1920.jpg',
      presentations: ['luminaires/presentation-lampe-1920.jpg'],
      description: "Une lampe de table au charme des années 1920 : dôme d'opaline crème cerclé de laiton, colonne de bois sombre, cheminée de verre. Allumée, elle diffuse une lumière douce et dorée.",
      details: [['Matières', 'Laiton, bois, opaline et verre']]
    },
    {
      ref: 'lampe-buche', nom: 'Lampe Bûche',
      categorie: 'luminaires', type: 'photo', statut: 'disponible', prix: null, // prix à confirmer
      photo: 'luminaires/lampe-buche.jpg', vignette: 'luminaires/vignettes/lampe-buche.jpg',
      description: "Un pied taillé dans un tronc de bois brut, aux veines profondes et aux formes laissées libres, coiffé d'un abat-jour de lin naturel. Une lampe sculpture, chaleureuse, qui fait entrer la matière du bois au cœur de la pièce.",
      details: [['Matières', 'Bois massif, lin et laiton']]
    }
  ]
};
