// Zones à toucher sur les photos, en pourcentage de la largeur et de la hauteur.
// zone : groupe affiché agrandi [x1, y1, x2, y2] pour les petites parties.
const HEAD = [58, 0, 100, 48];
const FORE = [40, 52, 72, 98];
const HIND = [8, 45, 40, 98];
export const SCENES = {
  horse: { img: 'scene:horse', label: 'Cheval de profil', points: {
    tete: [86, 21, 7], criniere: [66.5, 24, 6], encolure: [74, 35, 6], naseaux: [90.5, 30, 4, HEAD], poitrail: [69.5, 52, 4],
    epaule: [63, 43, 5], membres_anterieurs: [57, 72, 8], sabots: [55, 93, 6], garrot: [60, 27, 4], dos: [50, 30.5, 5],
    rein: [39, 29.5, 4.5], ventre: [45, 55, 6], cotes: [48, 43, 6], flanc: [36, 43, 5], hanche: [30, 33, 4.5],
    croupe: [23, 31, 5], queue: [17, 52, 5], membres_posterieurs: [23, 73, 9],
    genou: [56.3, 73.5, 3.5, FORE], canon: [55.6, 80.5, 3.2, FORE], boulet: [54.4, 86.3, 2.4, FORE], paturon: [54.6, 89.6, 1.8, FORE],
    couronne: [55, 91.6, 1.3, FORE], sabot: [55.6, 93.7, 2.2, FORE], jarret: [22.7, 69.5, 3.5, HIND],
    toupet: [84, 6, 3.5, HEAD], nuque: [80, 9.5, 3, HEAD], chanfrein: [89.3, 22, 3.5, HEAD], ganache: [82.5, 26.5, 3.5, HEAD],
    gorge: [79.5, 28.5, 3, HEAD], coude: [57.5, 58, 3.5], avantbras: [57.2, 65, 3.5], sangle: [54.5, 53, 3.5], grasset: [29, 49.5, 3.5],
    cuisse: [25, 45, 5], fesse: [17.5, 41.5, 3.5],
  },
  // Surfaces supplémentaires [x, y, rayon] acceptées pour les parties étendues ou présentes en plusieurs exemplaires.
  also: {
    tete: [[84, 14, 5], [86, 23, 5], [89, 29, 4.5], [91, 33, 3]],
    encolure: [[78, 19, 4], [75, 27, 4.5], [72, 36, 4.5], [70, 43, 4]],
    criniere: [[65, 29, 3.5], [69, 25, 3.5], [72, 21, 3.5], [75, 17, 3.5], [78, 13, 3]],
    queue: [[17, 42, 3.5], [17, 50, 3.5], [18, 58, 3.5], [18.5, 70, 3], [18.5, 80, 3]],
    membres_anterieurs: [[57.5, 58, 4], [57.2, 65, 3.5], [56.3, 73.5, 3.5], [55.6, 80.5, 3], [54.4, 86, 3], [55, 92, 3], [63.5, 62, 3], [62, 68, 3], [61, 74, 3], [60.7, 81, 3], [61, 87, 3], [62.5, 92, 3]],
    membres_posterieurs: [[25, 58, 4], [24, 65, 3.5], [23, 71, 3], [23, 77, 3], [24, 83, 3], [25, 89, 3], [27, 93, 3], [18, 72, 2.5], [16.5, 78, 2.5], [16, 85, 2.5], [17, 92, 2.5]],
    sabots: [[62.5, 92.8, 3.5], [27, 93.2, 3.5], [17, 92.8, 3.5]],
    sabot: [[62.5, 92.8, 2.4]],
    genou: [[61.2, 73.5, 2.5]],
    canon: [[60.6, 80.5, 2.2]],
    boulet: [[61, 86, 2]],
    paturon: [[61.7, 89, 1.6]],
    couronne: [[62.2, 90.8, 1.2]],
    jarret: [[18, 70.5, 2.5]],
  } },
  saddle: { img: 'scene:saddle', label: 'Selle sur son support', points: {
    siege: [40, 27, 7], pommeau: [66, 20.5, 5], troussequin: [25, 12.5, 6], quartier: [73, 66, 9], etriviere: [61.3, 45, 3.5], etrier: [61.3, 66, 7],
  } },
  saddlehorse: { img: 'scene:saddle-horse', label: 'Selle sur le cheval', points: { sangle: [42.8, 86, 6], tapis: [62, 72, 8] } },
  bridle: { img: 'scene:bridle', label: 'Cheval avec son filet', points: {
    tetiere: [51.5, 21, 3.5], frontal: [56, 30.5, 4], montant: [56.3, 49.5, 4], sous_gorge: [48.8, 52, 4], muserolle: [65.5, 56.5, 4], mors: [63.8, 71.5, 4],
  } },
  reins: { img: 'scene:reins', label: 'Cheval avec ses rênes', points: { renes: [55, 67, 9] } },
  halter: { img: 'scene:halter', label: 'Cheval avec son licol', points: {
    tetiere: [66, 26.5, 5], montant: [56, 61.5, 5], muserolle: [21, 66, 6], sous_gorge: [57, 73, 4.5], alliance: [45, 80.5, 4], anneau: [46.5, 89.5, 4],
  } },
  hoof: { img: 'scene:hoof', label: 'Dessous du pied', points: {
    paroi: [13, 52, 6], sole: [27, 62, 7], fourchette: [45, 48, 7], lacune: [33, 45, 5], pince: [44, 79, 7], talon: [22, 33, 7],
  } },
};
