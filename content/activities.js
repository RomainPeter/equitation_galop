// Jeux « Trier » et « Dans le bon ordre ».
export const sorts = [
  { id: 'tri_aides', galop: 1, title: 'Naturelle ou artificielle ?', src: 'GUIDE1', say: 'Range chaque aide. Les aides naturelles viennent de ton corps. Les aides artificielles sont des objets.',
    bins: ['Naturelle', 'Artificielle'], items: [['Les jambes', 0], ['Les mains', 0], ['La voix', 0], ['L’assiette', 0], ['La cravache', 1], ['Les éperons', 1], ['La chambrière', 1]] },
  { id: 'tri_materiel', galop: 1, title: 'Selle, filet ou licol ?', src: 'GUIDE1', say: 'À quel équipement appartient chaque pièce ?',
    bins: ['Selle', 'Filet', 'Licol'], items: [['Le pommeau', 0], ['Le troussequin', 0], ['L’étrivière', 0], ['Le quartier', 0], ['Le mors', 1], ['Le frontal', 1], ['Les rênes', 1], ['L’anneau d’attache', 2], ['L’alliance', 2]] },
  { id: 'tri_securite', galop: 1, title: 'Prudent ou pas ?', src: 'PROG', say: 'Ce geste est-il prudent près d’un poney ?',
    bins: ['Prudent', 'Pas prudent'], items: [['Parler doucement en arrivant', 0], ['Courir derrière un poney', 1], ['Enrouler la longe autour de la main', 1], ['Demander avant d’entrer au manège', 0], ['Garder les distances', 0], ['Crier dans l’écurie', 1], ['Attacher son casque', 0]] },
  { id: 'tri_robes', galop: 3, title: 'Famille du bai ou de l’alezan ?', src: 'ROBES', say: 'Dans quelle famille range-t-on chaque robe ?',
    bins: ['Famille du bai', 'Famille de l’alezan'], items: [['Bai', 0], ['Isabelle', 0], ['Souris', 0], ['Alezan', 1], ['Alezan brûlé', 1], ['Café au lait', 1], ['Palomino', 1]] },
  { id: 'tri_repas', galop: 2, title: 'Fourrage ou concentré ?', src: 'GUIDE2', say: 'Les fourrages sont la base. Les concentrés complètent.',
    bins: ['Fourrage', 'Concentré'], items: [['Le foin', 0], ['L’herbe', 0], ['La paille', 0], ['L’avoine', 1], ['L’orge', 1], ['Les granulés', 1]] },
  { id: 'tri_logements', galop: 2, title: 'Dehors ou à l’abri ?', src: 'PROG', say: 'Où vit le poney dans chaque logement ?',
    bins: ['Dehors', 'À l’abri'], items: [['Le pré', 0], ['Le paddock', 0], ['Le box', 1], ['La stalle', 1], ['La stabulation', 1]] },
  { id: 'tri_trot', galop: 3, title: 'Marchée ou sautée ?', src: 'GUIDE1', say: 'Une allure sautée a un moment où aucun pied ne touche le sol.',
    bins: ['Marchée', 'Sautée'], items: [['Le pas', 0], ['Le trot', 1], ['Le galop', 1]] },
];

export const orders = [
  { id: 'ordre_pansage', galop: 1, title: 'Le pansage', src: 'USAGE', say: 'Touche les étapes du pansage dans le bon ordre.',
    steps: ['Attacher le poney', 'Passer l’étrille sur les muscles', 'Passer le bouchon', 'Passer la brosse douce', 'Curer les pieds'] },
  { id: 'ordre_seller', galop: 2, title: 'Seller', src: 'USAGE', say: 'Dans quel ordre mets-tu la selle ?',
    steps: ['Brosser le dos', 'Poser le tapis', 'Poser la selle', 'Attacher la sangle doucement', 'Resserrer avant de monter'] },
  { id: 'ordre_brider', galop: 2, title: 'Mettre le filet', src: 'USAGE', say: 'Mets le filet dans le bon ordre.',
    steps: ['Passer les rênes sur l’encolure', 'Enlever le licol', 'Présenter le mors', 'Passer la têtière derrière les oreilles', 'Boucler la sous-gorge et la muserolle'] },
  { id: 'ordre_desseller', galop: 1, title: 'Après la séance', src: 'PROG', say: 'Qu’est-ce qu’on fait après avoir monté ?',
    steps: ['Desseller', 'Enlever le filet', 'Laver le mors', 'Ranger à la sellerie'] },
  { id: 'ordre_saut', galop: 3, title: 'Le saut', src: 'GUIDE3', say: 'Remets le saut dans l’ordre.',
    steps: ['L’abord', 'La battue d’appel', 'La phase ascendante', 'Le planer', 'La descente', 'La réception'] },
  { id: 'ordre_pas', galop: 3, title: 'Les pieds au pas', src: 'ALLURES', say: 'Au pas, dans quel ordre se posent les pieds, en commençant par le postérieur droit ?',
    steps: ['Postérieur droit', 'Antérieur droit', 'Postérieur gauche', 'Antérieur gauche'] },
  { id: 'ordre_galop', galop: 3, title: 'Le galop à droite', src: 'ALLURES', say: 'Au galop à droite, dans quel ordre ?',
    steps: ['Postérieur gauche', 'Diagonal gauche', 'Antérieur droit', 'Suspension'] },
];

// Photos pour le jeu des paires : [image, nom]
export const pairs = [
  { id: 'paires_robes', galop: 1, title: 'Les robes', items: [['coat:bai', 'Bai'], ['coat:alezan', 'Alezan'], ['coat:noir', 'Noir'], ['coat:gris', 'Gris'], ['coat:pie', 'Pie'], ['coat:tachete', 'Tacheté']] },
  { id: 'paires_outils', galop: 2, title: 'Le pansage', items: [['tool:curry', 'Étrille'], ['tool:brush', 'Bouchon'], ['tool:softbrush', 'Brosse douce'], ['tool:pick', 'Cure-pied']] },
  { id: 'paires_races', galop: 3, title: 'Les races', items: [['breed:shetland', 'Shetland'], ['breed:fjord', 'Fjord'], ['breed:haflinger', 'Haflinger'], ['breed:percheron', 'Percheron'], ['breed:camargue', 'Camargue'], ['breed:arabe', 'Pur-sang arabe']] },
  { id: 'paires_disciplines', galop: 2, title: 'Les disciplines', items: [['disc:dressage', 'Dressage'], ['disc:cso', 'Saut d’obstacles'], ['disc:attelage', 'Attelage'], ['disc:horseball', 'Horse-ball'], ['disc:endurance', 'Endurance'], ['disc:cross', 'Cross']] },
  { id: 'paires_aliments', galop: 2, title: 'Les aliments', items: [['food:grass', 'Herbe'], ['food:hay', 'Foin'], ['food:straw', 'Paille'], ['food:grain', 'Avoine'], ['food:pellets', 'Granulés'], ['food:carrot', 'Carotte']] },
];

// Jeu « La piste » : deux cavaliers se rencontrent.
export const crossings = [
  { say: 'Toi au pas à main gauche, un autre au pas à main droite. Qui garde la piste ?', options: ['Moi', 'L’autre'], answer: 0, why: 'À allure égale, priorité à main gauche.' },
  { say: 'Toi au pas, un autre arrive au galop sur la piste. Que fais-tu ?', options: ['Je passe à l’intérieur', 'Je garde la piste'], answer: 0, why: 'L’allure la plus rapide garde la piste.' },
  { say: 'Toi au trot à main droite, un autre au trot à main gauche. Qui passe à l’intérieur ?', options: ['Moi', 'L’autre'], answer: 0, why: 'Tu es à main droite : tu t’écartes vers l’intérieur.' },
  { say: 'Tu veux t’arrêter pour régler un étrier. Où vas-tu ?', options: ['Au centre', 'Sur la piste'], answer: 0, why: 'La piste reste libre pour ceux qui travaillent.' },
  { say: 'Vous vous croisez. Quelle épaule passe du côté de l’autre ?', options: ['La gauche', 'La droite'], answer: 0, why: 'On se croise épaule gauche contre épaule gauche.' },
];
