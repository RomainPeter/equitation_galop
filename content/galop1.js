// Galop 1 « Devenir cavalier », et notions anticipées du Galop 2 déjà présentes dans la v1.
// Les identifiants sont ceux de la v1 : la progression enregistrée est conservée.
export const chapters = [
  { id: "corps", galop: 1, title: "Le corps du cheval", icon: "horse", theme: "cheval", src: "GUIDE1", cards: [
    ["corps_01","La tête","La tête porte notamment les yeux, les oreilles, la bouche et les naseaux.","Trouve la tête sur le cheval.","La tête",["La crinière","L’encolure","Les naseaux"],{"spot":["horse","tete"]}],
    ["corps_02","La crinière","La crinière est l’ensemble des longs crins qui suivent le dessus de l’encolure.","Trouve la crinière sur le cheval.","La crinière",["La tête","L’encolure","Les naseaux"],{"spot":["horse","criniere"]}],
    ["corps_03","L’encolure","L’encolure relie la tête au corps.","Trouve l’encolure sur le cheval.","L’encolure",["La tête","La crinière","Les naseaux"],{"spot":["horse","encolure"]}],
    ["corps_04","Les naseaux","Les naseaux sont les ouvertures du nez.","Trouve les naseaux sur le cheval.","Les naseaux",["La tête","La crinière","L’encolure"],{"spot":["horse","naseaux"]}],
    ["corps_05","Le poitrail","Le poitrail est à l’avant du thorax, entre les épaules et au-dessus des membres de devant.","Trouve le poitrail sur le cheval.","Le poitrail",["La tête","La crinière","L’encolure"],{"spot":["horse","poitrail"]}],
    ["corps_06","L’épaule","L’épaule est sur le côté de l’avant du corps, à la jonction avec un membre antérieur.","Trouve l’épaule sur le cheval.","L’épaule",["La tête","La crinière","L’encolure"],{"spot":["horse","epaule"]}],
    ["corps_07","Les membres antérieurs","Les antérieurs sont les deux membres de devant.","Trouve les membres antérieurs sur le cheval.","Les membres antérieurs",["La tête","La crinière","L’encolure"],{"spot":["horse","anterieurs"]}],
    ["corps_08","Les sabots","Les sabots sont les enveloppes dures à l’extrémité des membres. Le cheval en a quatre.","Trouve les sabots sur le cheval.","Les sabots",["La tête","La crinière","L’encolure"],{"spot":["horse","sabots"]}],
    ["corps_09","Le garrot","Le garrot se trouve entre l’encolure et le dos, au-dessus des épaules.","Trouve le garrot sur le cheval.","Le garrot",["La tête","La crinière","L’encolure"],{"spot":["horse","garrot"]}],
    ["corps_10","Le dos","Le dos est sur le dessus du corps, derrière le garrot.","Trouve le dos sur le cheval.","Le dos",["La tête","La crinière","L’encolure"],{"spot":["horse","dos"]}],
    ["corps_11","Le rein","La région du rein se situe sur le dessus du corps, entre le dos et la croupe.","Trouve le rein sur le cheval.","Le rein",["La tête","La crinière","L’encolure"],{"spot":["horse","rein"]}],
    ["corps_12","Le ventre","Le ventre est la partie inférieure du tronc.","Trouve le ventre sur le cheval.","Le ventre",["La tête","La crinière","L’encolure"],{"spot":["horse","ventre"]}],
    ["corps_13","Les côtes","La région des côtes est sur les côtés du thorax, derrière l’épaule.","Trouve les côtes sur le cheval.","Les côtes",["La tête","La crinière","L’encolure"],{"spot":["horse","cotes"]}],
    ["corps_14","Le flanc","Le flanc est le côté du corps entre les dernières côtes et la hanche.","Trouve le flanc sur le cheval.","Le flanc",["La tête","La crinière","L’encolure"],{"spot":["horse","flanc"]}],
    ["corps_15","La hanche","La hanche est un repère de l’arrière-main, sur le côté à l’avant de la croupe.","Trouve la hanche sur le cheval.","La hanche",["La tête","La crinière","L’encolure"],{"spot":["horse","hanche"]}],
    ["corps_16","La croupe","La croupe est sur le dessus de l’arrière du corps, avant la queue.","Trouve la croupe sur le cheval.","La croupe",["La tête","La crinière","L’encolure"],{"spot":["horse","croupe"]}],
    ["corps_17","La queue","La queue porte les longs crins situés à l’arrière du cheval.","Trouve la queue sur le cheval.","La queue",["La tête","La crinière","L’encolure"],{"spot":["horse","queue"]}],
    ["corps_18","Les membres postérieurs","Les postérieurs sont les deux membres de derrière.","Trouve les membres postérieurs sur le cheval.","Les membres postérieurs",["La tête","La crinière","L’encolure"],{"spot":["horse","posterieurs"]}],
  ]},
  { id: "robes", galop: 1, title: "Les trois robes de base", icon: "coat", theme: "cheval", src: "JARDY", cards: [
    ["robes_01","Noir","La robe noire présente des poils et des crins noirs.","Touche le cheval noir.","Noir",["Alezan","Bai"],{"img":"coat:noir"}],
    ["robes_02","Alezan","Un cheval alezan a des poils et des crins dans des tons fauves ou roux. Il n’a pas les crins et extrémités noirs caractéristiques du bai.","Touche le cheval alezan.","Alezan",["Noir","Bai"],{"img":"coat:alezan"}],
    ["robes_03","Bai","Le bai a le corps brun ou fauve, avec la crinière, la queue et le bas des membres noirs.","Touche le cheval bai.","Bai",["Noir","Alezan"],{"img":"coat:bai"}],
    ["robes_04","Bai ou alezan ?","Pour distinguer un bai d’un alezan, observe aussi la crinière, la queue et le bas des membres. Ne regarde pas seulement le corps.","Le corps est brun et les crins sont noirs. Quelle est la robe ?","Bai",["Alezan","Noir"]],
    ["robes_05","Robe et race","La robe décrit la couleur des poils et des crins. Ce n’est pas le nom d’une race.","Que décrit le mot « robe » ?","La couleur des poils et des crins",["Le nom de la race","La taille du poney","La longueur de la crinière"],{"src":"PROG"}],
  ]},
  { id: "allures", galop: 1, title: "Pas, trot et galop", icon: "steps", theme: "equitation", src: "GUIDE1", cards: [
    ["allures_01","Les trois allures","Les trois allures principales sont le pas, le trot et le galop. Une allure est une façon de se déplacer.","Quelle liste contient les trois allures principales ?","Pas, trot, galop",["Pas, trot, arrêt","Marche, course, saut","Trot, galop, saut"],{"img":"gait:all"}],
    ["allures_02","Le pas","Le pas est une allure marchée à quatre temps. Il n’y a pas de phase où tous les pieds quittent le sol.","Quelle allure est marchée à quatre temps ?","Le pas",["Le trot","Le galop"],{"img":"gait:pas"}],
    ["allures_03","Le trot","Le trot est une allure sautée à deux temps. Il comporte des phases de suspension.","Quelle allure est sautée à deux temps ?","Le trot",["Le pas","Le galop"],{"img":"gait:trot"}],
    ["allures_04","Le galop","Le galop usuel est une allure sautée à trois temps, avec une phase de suspension.","Quelle allure compte habituellement trois temps ?","Le galop",["Le pas","Le trot"],{"img":"gait:galop"}],
    ["allures_05","La suspension","Une phase de suspension est un moment où aucun pied ne touche le sol. Le trot et le galop en comportent.","Pendant la suspension, combien de pieds touchent le sol ?","Aucun",["Un seul","Deux","Quatre"],{"img":"gait:all"}],
    ["allures_06","Une transition","Une transition est un passage d’une allure à une autre, ou entre l’arrêt et une allure. Par exemple : passer du pas au trot.","Passer du pas au trot, c’est…","Une transition",["Une volte","Une suspension","Un doubler"],{"img":"gait:all"}],
  ]},
  { id: "licol", galop: 1, title: "Le licol et la longe", icon: "halter", theme: "materiel", src: "JARDY", cards: [
    ["licol_01","La têtière","La têtière passe derrière les oreilles et maintient le licol.","Trouve la têtière sur le licol.","La têtière",["La muserolle","Le montant","La sous-gorge"],{"spot":["halter","tetiere"]}],
    ["licol_02","La muserolle","La muserolle entoure le nez du cheval.","Trouve la muserolle sur le licol.","La muserolle",["La têtière","Le montant","La sous-gorge"],{"spot":["halter","muserolle"]}],
    ["licol_03","Le montant","Un montant relie des parties du licol sur le côté de la tête.","Trouve le montant sur le licol.","Le montant",["La têtière","La muserolle","La sous-gorge"],{"spot":["halter","montant"]}],
    ["licol_04","La sous-gorge","La sous-gorge passe sous la gorge.","Trouve la sous-gorge sur le licol.","La sous-gorge",["La têtière","La muserolle","Le montant"],{"spot":["halter","sousgorge"]}],
    ["licol_05","L’alliance","L’alliance relie sous la tête la muserolle à la partie située vers la gorge.","Trouve l’alliance sur le licol.","L’alliance",["La têtière","La muserolle","Le montant"],{"spot":["halter","alliance"]}],
    ["licol_06","L’anneau d’attache","L’anneau d’attache permet de fixer la longe au licol.","Trouve l’anneau d’attache sur le licol.","L’anneau d’attache",["La têtière","La muserolle","Le montant"],{"spot":["halter","anneau"]}],
    ["licol_07","La longe","La longe est la corde fixée au licol pour mener le cheval et, dans les conditions montrées par l’enseignant, l’attacher.","Que fixe-t-on au licol pour mener le cheval ?","Une longe",["Une rêne","Une étrivière","Une sangle"],{"img":"obj:longe"}],
    ["licol_08","Licol et filet","Le licol courant n’a pas de mors. Le filet classique présenté ici comporte un mors et des rênes. Ce sont deux équipements différents.","Quel équipement présenté ici n’a pas de mors ?","Le licol",["Le filet classique","Les deux ont forcément un mors"]],
  ]},
  { id: "selle", galop: 1, title: "La selle", icon: "saddle", theme: "materiel", src: "JARDY", cards: [
    ["selle_01","Le siège","Le siège est la partie sur laquelle le cavalier s’assoit.","Trouve le siège sur la selle.","Le siège",["Le pommeau","Le troussequin","Le quartier"],{"spot":["saddle","siege"]}],
    ["selle_02","Le pommeau","Le pommeau est la partie avant de la selle.","Trouve le pommeau sur la selle.","Le pommeau",["Le siège","Le troussequin","Le quartier"],{"spot":["saddle","pommeau"]}],
    ["selle_03","Le troussequin","Le troussequin est la partie arrière relevée de la selle.","Trouve le troussequin sur la selle.","Le troussequin",["Le siège","Le pommeau","Le quartier"],{"spot":["saddle","troussequin"]}],
    ["selle_04","Le quartier","Les quartiers sont les grandes pièces de cuir sur les côtés de la selle.","Trouve le quartier sur la selle.","Le quartier",["Le siège","Le pommeau","Le troussequin"],{"spot":["saddle","quartier"]}],
    ["selle_05","L’étrivière","L’étrivière est la courroie qui porte l’étrier.","Trouve l’étrivière sur la selle.","L’étrivière",["Le siège","Le pommeau","Le troussequin"],{"spot":["saddle","etriviere"]}],
    ["selle_06","L’étrier","L’étrier reçoit le pied du cavalier.","Trouve l’étrier sur la selle.","L’étrier",["Le siège","Le pommeau","Le troussequin"],{"spot":["saddle","etrier"]}],
    ["selle_07","La sangle","La sangle passe sous le ventre et aide à maintenir la selle.","Trouve la sangle sur la selle.","La sangle",["Le siège","Le pommeau","Le troussequin"],{"spot":["saddle","sangle"]}],
    ["selle_08","Les contre-sanglons","Les contre-sanglons sont les courroies auxquelles on boucle la sangle.","Trouve les contre-sanglons sur la selle.","Les contre-sanglons",["Le siège","Le pommeau","Le troussequin"],{"spot":["saddle","contresanglons"]}],
    ["selle_09","Le tapis","Le tapis se place sous la selle. Il est distinct de la selle et de la sangle.","Que place-t-on sous la selle ?","Le tapis",["La sangle","Le licol","La muserolle"],{"img":"obj:tapis"}],
  ]},
  { id: "filet", galop: 1, title: "Le filet", icon: "bridle", theme: "materiel", src: "JARDY", cards: [
    ["filet_01","La têtière","La têtière passe derrière les oreilles.","Trouve la têtière sur le filet.","La têtière",["Le frontal","Le montant","La sous-gorge"],{"spot":["bridle","tetiere"]}],
    ["filet_02","Le frontal","Le frontal passe devant le front, sous les oreilles.","Trouve le frontal sur le filet.","Le frontal",["La têtière","Le montant","La sous-gorge"],{"spot":["bridle","frontal"]}],
    ["filet_03","Le montant","Les montants du filet relient notamment la têtière au mors.","Trouve le montant sur le filet.","Le montant",["La têtière","Le frontal","La sous-gorge"],{"spot":["bridle","montant"]}],
    ["filet_04","La sous-gorge","La sous-gorge passe sous la gorge.","Trouve la sous-gorge sur le filet.","La sous-gorge",["La têtière","Le frontal","Le montant"],{"spot":["bridle","sousgorge"]}],
    ["filet_05","La muserolle","La muserolle entoure le nez. Les filets peuvent avoir des modèles de muserolles différents, ou ne pas en avoir.","Trouve la muserolle sur le filet.","La muserolle",["La têtière","Le frontal","Le montant"],{"spot":["bridle","muserolle"]}],
    ["filet_06","Le mors","Le mors se place dans la bouche. Les actions sur les rênes doivent rester contrôlées car la bouche est sensible.","Trouve le mors sur le filet.","Le mors",["La têtière","Le frontal","Le montant"],{"spot":["bridle","mors"]}],
    ["filet_07","Les rênes","Le cavalier tient les rênes. Elles relient ses mains au mors sur le filet classique présenté.","Trouve les rênes sur le filet.","Les rênes",["La têtière","Le frontal","Le montant"],{"spot":["bridle","renes"]}],
  ]},
  { id: "aides", galop: 1, title: "Les aides du cavalier", icon: "hands", theme: "equitation", src: "GUIDE1", cards: [
    ["aides_01","Les aides","Les aides sont les moyens de communication du cavalier avec le cheval. Elles transmettent des demandes.","À quoi servent les aides ?","À communiquer avec le cheval",["À le nourrir","À le soigner","À mesurer sa taille"]],
    ["aides_02","Les aides naturelles","Les aides naturelles viennent du corps : mains, jambes, poids du corps et voix.","Quelle liste ne contient que des aides naturelles ?","Assiette, jambes, mains, voix",["Cravache, éperons, chambrière","Jambes, mains, cravache","Voix, éperons, assiette"]],
    ["aides_03","Les mains","Les mains font partie des aides naturelles.","Classe cette aide : les mains.","Aide naturelle",["Aide artificielle","Une pièce de la selle"]],
    ["aides_04","Les jambes","Les jambes font partie des aides naturelles.","Classe cette aide : les jambes.","Aide naturelle",["Aide artificielle","Une pièce du filet"]],
    ["aides_05","La voix","La voix fait partie des aides naturelles.","Classe cette aide : la voix.","Aide naturelle",["Aide artificielle","Une allure"]],
    ["aides_06","Le poids du corps","Le poids du corps fait partie des aides naturelles.","Classe cette aide : le poids du corps.","Aide naturelle",["Aide artificielle","Une figure de manège"]],
    ["aides_07","La cravache","La cravache : aide artificielle, c’est-à-dire un objet qui complète les aides naturelles. Reconnaître cet objet ne signifie pas devoir l’utiliser.","Classe cette aide : la cravache.","Aide artificielle",["Aide naturelle","Une pièce du filet"]],
    ["aides_08","Les éperons","Les éperons : aide artificielle, c’est-à-dire un objet qui complète les aides naturelles. Reconnaître cet objet ne signifie pas devoir l’utiliser.","Classe cette aide : les éperons.","Aide artificielle",["Aide naturelle","Une pièce de la selle"]],
    ["aides_09","La chambrière","La chambrière : aide artificielle, c’est-à-dire un objet qui complète les aides naturelles. Reconnaître cet objet ne signifie pas devoir l’utiliser.","Classe cette aide : la chambrière.","Aide artificielle",["Aide naturelle","Une allure"]],
    ["aides_10","Des mains contrôlées","Sur un filet classique, les mains agissent par les rênes et le mors. La bouche est sensible : on évite les mouvements brusques et les tractions involontaires.","Pourquoi faut-il contrôler ses mains ?","La bouche du cheval est sensible",["Parce que les rênes sont fragiles","Pour que le poney aille plus vite","Parce que la selle glisse"]],
    ["aides_11","Le respect reste la règle","Les aides servent à communiquer. Leur emploi ne doit jamais devenir un prétexte à la violence. On apprend les gestes avec l’enseignant.","Si une demande ne marche pas, que fais-tu ?","Je demande conseil à mon enseignant",["Je tire plus fort","J’utilise tout de suite la cravache","J’abandonne sans rien dire"]],
  ]},
  { id: "comportement", galop: 1, title: "Comprendre le cheval", icon: "heart", theme: "cheval", src: "COM", cards: [
    ["comportement_01","Un être sensible","Le cheval est un animal vivant et sensible. S’en occuper et le respecter font partie de l’équitation.","L’équitation, c’est aussi…","S’occuper du cheval et le comprendre",["Seulement rester en selle","Seulement gagner des concours","Seulement galoper vite"],{"src":"GUIDE1"}],
    ["comportement_02","Un poney n’est pas un bébé","Poneys et chevaux appartiennent à la même espèce. Un poney peut être adulte.","Un poney est-il forcément un bébé cheval ?","Non, il peut être adulte",["Oui, toujours","Il devient forcément un grand cheval"],{"src":"GUIDE1"}],
    ["comportement_03","Herbivore","Un herbivore se nourrit de végétaux. Le cheval est herbivore.","Que signifie « herbivore » ?","Qui se nourrit de végétaux",["Qui mange de la viande","Qui mange de tout","Qui mange seulement la nuit"],{"src":"GUIDE1"}],
    ["comportement_04","Grégaire","Le cheval est grégaire : il recherche la compagnie d’autres chevaux.","Que signifie « grégaire » ?","Qui recherche la vie en groupe",["Qui préfère vivre seul","Qui mange de l’herbe","Qui dort debout"],{"src":"GUIDE1"}],
    ["comportement_05","Éviter la surprise","Un changement brusque peut provoquer une fuite ou une défense. Il faut éviter de surprendre le cheval.","Pourquoi faut-il éviter de le surprendre ?","Il peut réagir brusquement par peur",["Il risque de s’endormir","Il oublie ce qu’il a appris","Il ne peut plus marcher"],{"src":"GUIDE1"}],
    ["comportement_06","Plusieurs signes ensemble","Observe les oreilles, le regard, la tête, l’encolure, les membres, la queue et la tension du corps. Un seul signe ne suffit pas toujours.","Pour comprendre son attitude, je regarde…","Tout le corps et le contexte",["Seulement les oreilles","Seulement la queue","Seulement les yeux"]],
    ["comportement_07","La vigilance","Une tête très haute, des oreilles fixées vers un événement et un corps tendu peuvent signaler une vigilance. Il faut regarder le contexte.","Le cheval est tendu et regarde fixement un bruit. Que comprends-tu ?","Quelque chose l’alerte",["Il est détendu","Il somnole","Il a très faim"]],
    ["comportement_08","Le repos debout","Un cheval peut se reposer debout, le corps détendu, parfois avec un postérieur au repos.","Un cheval détendu avec un postérieur au repos peut…","Se reposer",["Être en colère","Se préparer à galoper","Avoir peur"]],
    ["comportement_09","Une menace","Oreilles plaquées et mouvements menaçants peuvent annoncer une défense. On ne poursuit pas l’approche et on demande de l’aide.","Un cheval menace de mordre. Que fais-tu ?","Je me mets en sécurité et je demande de l’aide",["Je m’approche de sa tête pour le calmer","Je reste et je le gronde","Je lui donne une friandise"]],
    ["comportement_10","Les oreilles ne disent pas tout","Des oreilles en avant indiquent notamment une orientation de l’attention. Elles ne prouvent pas à elles seules que le cheval est content.","Des oreilles en avant prouvent-elles qu’il est heureux ?","Non, il faut observer les autres signes",["Oui, toujours","Oui, sauf s’il galope","Non, elles montrent qu’il dort"]],
    ["comportement_11","Les caresses","Tous les chevaux n’apprécient pas les mêmes contacts. Observe leurs réactions et respecte-les.","Le cheval semble gêné par mon contact. Que fais-tu ?","Je cesse et je demande conseil",["J’insiste un peu plus","Je continue sans le regarder","Je tape doucement"]],
    ["comportement_12","Le hennissement","Le hennissement peut servir à rétablir le contact lors d’une séparation. Un son ne s’interprète pas sans contexte.","Le hennissement peut servir à…","Rétablir le contact avec un autre cheval",["Demander à être sellé","Montrer qu’il dort","Chasser les mouches"]],
  ]},
  { id: "securitepied", galop: 1, title: "En sécurité à pied", icon: "shield", theme: "securite", src: "JARDY", cards: [
    ["securitepied_01","Prévenir de sa présence","Avant d’approcher, capte calmement l’attention du cheval. Ne surgis pas en silence dans son dos.","Avant de m’approcher, je…","Capte calmement son attention",["Cours vers lui","Passe derrière lui sans parler","Lui touche la croupe par surprise"]],
    ["securitepied_02","Des gestes calmes","Auprès du cheval, évite les cris, les courses et les gestes brusques.","Comment me comporter près du cheval ?","Avec calme et attention",["En me dépêchant","En parlant très fort","En passant juste derrière lui"]],
    ["securitepied_03","La longe et la main","N’enroule jamais une longe autour de ta main ou de ton corps. Apprends à la tenir avec l’enseignant.","Puis-je enrouler la longe autour de ma main ?","Non, jamais",["Oui, un seul tour","Oui, si le poney est petit","Oui, pendant qu’il marche"],{"src":"LONGE"}],
    ["securitepied_04","Changer de côté","La manière de changer de côté dépend du cheval, de l’attache et de l’espace. Suis la démonstration de l’enseignant ; ne te glisse pas au hasard.","Je ne sais pas comment changer de côté. Que faire ?","Demander à l’enseignant de me montrer",["Passer derrière lui tout près","Passer sous son ventre","Essayer seul sans rien demander"]],
    ["securitepied_05","Une situation qui inquiète","Si la réaction du cheval te met en difficulté, mets-toi en sécurité et appelle un adulte du club.","Le cheval s’agite et je ne maîtrise plus la situation. Je…","Demande immédiatement de l’aide",["Tire de toutes mes forces","Lâche tout et cours","Crie sur lui"]],
    ["securitepied_06","Ne pas se faire coincer","Garde un espace et une possibilité de te dégager. Ne te place pas dans un passage étroit où le cheval pourrait te coincer.","Où éviter de me placer ?","Coincée entre le cheval et un mur",["À l’endroit montré par l’enseignant","Dans une zone dégagée avec l’adulte"]],
    ["securitepied_07","Un passage libre","Pour franchir une porte avec le cheval, il faut un passage dégagé et suffisamment ouvert, sous les consignes de l’enseignant.","La porte est trop peu ouverte. Que faire ?","Faire dégager et ouvrir le passage avec l’adulte",["Pousser le poney à travers","Passer devant en tirant fort","Attendre au milieu du passage sans prévenir"]],
    ["securitepied_08","Pas d’attache improvisée","Le nœud d’attache est un geste réel à apprendre au club. On ne l’improvise pas avec un enfant et un cheval.","Je ne sais pas faire le nœud d’attache. Je…","Demande une démonstration à l’enseignant",["Invente un nœud très serré","Attache avec les rênes"]],
    ["securitepied_09","La nourriture n’est pas un jouet","Ne donne pas d’aliment sans l’autorisation d’un responsable. La ration et les éventuelles restrictions doivent être respectées.","Puis-je distribuer une friandise à n’importe quel poney ?","Seulement avec l’autorisation du responsable",["Oui, toujours","Oui, si c’est une carotte","Oui, quand personne ne regarde"],{"src":"PROG"}],
    ["securitepied_10","Un objet oublié","Range les objets et ne laisse pas de matériel dans le passage.","Que faire d’une brosse qui traîne dans le passage ?","La ranger sans me mettre en danger",["La laisser là, elle ne gêne pas","La pousser vers les pieds du poney","La lancer vers la sellerie"],{"src":"PROG"}],
  ]},
  { id: "securitemontee", galop: 1, title: "En sécurité à cheval", icon: "helmet", theme: "securite", src: "JARDY", cards: [
    ["securitemontee_01","Le casque","Porte un casque d’équitation adapté, bien ajusté et avec la jugulaire attachée.","Avant de monter, mon casque doit être…","Ajusté et attaché",["Posé, jugulaire ouverte","Accroché à la selle","Porté seulement au galop"]],
    ["securitemontee_02","Une tenue adaptée","Les vêtements et les chaussures doivent être adaptés à l’équitation. Fais vérifier ta tenue par l’enseignant.","Qui peut vérifier que ma tenue convient ?","Mon enseignant",["Mon poney","Personne","Le maréchal-ferrant"]],
    ["securitemontee_03","Attendre la consigne","On monte et on commence l’exercice selon les consignes de l’enseignant.","Avant de monter, je…","Suis les consignes de l’enseignant",["Monte dès que la selle est posée","Pars faire un tour seul","Galope pour m’échauffer"]],
    ["securitemontee_04","Garder la distance","Garde la distance demandée avec les autres chevaux. Ne colle pas celui qui te précède.","Mon poney se rapproche trop de celui de devant. Je dois…","Rétablir la distance selon les consignes",["Le laisser coller","Le pousser à doubler sans prévenir"]],
    ["securitemontee_05","Entrer sur la piste","Avant d’entrer dans un manège ou une carrière occupée, demande l’autorisation et attends la réponse.","Des cavaliers travaillent déjà. Avant d’entrer, je…","Demande et j’attends l’autorisation",["J’entre vite pour ne pas gêner","J’ouvre la porte et je passe","J’attends au milieu de la piste"]],
    ["securitemontee_06","Écouter en groupe","Les consignes organisent le groupe et protègent cavaliers et chevaux.","Si je n’ai pas compris une consigne, je…","Demande qu’on me la réexplique",["Je fais comme le voisin sans demander","J’invente","Je descends et je pars"],{"src":"PROG"}],
    ["securitemontee_07","Ne pas imiter sans autorisation","Une démonstration à l’écran ne t’autorise pas à tenter un geste seule. Les gestes se pratiquent avec l’enseignant.","J’ai vu un exercice dans l’application. Puis-je l’essayer seule à cheval ?","Non, je le travaille avec l’enseignant",["Oui, si je l’ai réussi à l’écran","Oui, avec un copain","Oui, au pas seulement"],{"src":"PROG"}],
  ]},
  { id: "soins", galop: 1, title: "S’occuper de sa monture", icon: "brush", theme: "soins", src: "JARDY", cards: [
    ["soins_01","Avant et après","S’occuper de sa monture avant et après l’activité fait partie du Galop 1.","Quand s’occupe-t-on du cheval ?","Avant et après la séance",["Seulement avant de monter","Seulement avant les concours","Seulement le week-end"],{"src":"PROG"}],
    ["soins_02","Observer pendant le pansage","Le pansage permet aussi d’observer le corps et de repérer une blessure ou une réaction inhabituelle. Si tu remarques quelque chose, préviens l’enseignant.","Je remarque une blessure en brossant. Je…","Préviens l’enseignant",["Je continue à brosser dessus","J’attends la semaine prochaine","Je pose la selle dessus"]],
    ["soins_03","L’étrille","L’étrille aide à décoller la saleté sur les zones charnues. Son usage et les zones à éviter doivent être montrés au club.","À quoi sert l’étrille ?","À décoller la saleté sur les zones adaptées",["À curer les pieds","À laver le mors","À démêler la queue"],{"img":"tool:curry"}],
    ["soins_04","Les zones sensibles","On ne passe pas l’étrille sans distinction sur la tête et les zones osseuses. On suit la démonstration de l’enseignant.","Puis-je étriller la tête comme une zone charnue ?","Non",["Oui, en appuyant fort","Oui, avec n’importe quelle étrille"]],
    ["soins_05","La brosse","Une brosse permet d’enlever des saletés du poil. On adapte le geste à la sensibilité du cheval et aux consignes.","Que nettoie-t-on avec une brosse de pansage ?","Le poil du cheval",["Les sabots","Le mors","La sangle"],{"img":"tool:brush"}],
    ["soins_06","Desseller","Desseller signifie enlever la selle. Le geste se travaille au club, en gardant la maîtrise de la monture et du matériel.","Que signifie « desseller » ?","Enlever la selle",["Mettre la selle","Enlever le filet","Serrer la sangle"],{"src":"PROG"}],
    ["soins_07","Enlever le filet","Enlever le filet se fait dans un cadre sûr. On retire le mors avec douceur, sans le heurter contre les dents.","En retirant le mors, je veille à…","Ne pas heurter les dents",["Le retirer d’un coup sec","Ouvrir sa bouche de force","Tirer sur les rênes"]],
    ["soins_08","Laver le mors","Après utilisation, on nettoie le mors et on retire les salissures, puis on range le matériel.","Que faut-il nettoyer après avoir enlevé le filet ?","Le mors",["Le frontal seulement","Les étriers","La crinière"]],
    ["soins_09","Ranger le matériel","Le matériel propre est rangé dans la sellerie, aux emplacements prévus.","Où range-t-on la selle et le filet ?","Dans la sellerie",["Dans le box","Au bord du manège","Sur l’aire de pansage"],{"src":"PROG"}],
    ["soins_10","Le nœud d’attache","Au Galop 1, on apprend à reproduire un nœud d’attache. Ce geste doit être montré et vérifié au club.","Réussir une question sur le nœud prouve-t-il que je sais attacher un cheval ?","Non, le geste doit être vérifié en vrai",["Oui, cela suffit","Oui, si j’ai toutes les étoiles","Oui, après deux quiz"],{"src":"PROG"}],
  ]},
  { id: "club", galop: 1, title: "Mon club et la fédération", icon: "house", theme: "club", src: "PROG", cards: [
    ["club_01","Le club","Le club est le lieu où tu apprends l’équitation, avec des enseignants et des règles de fonctionnement.","Qui t’accompagne dans l’apprentissage au club ?","L’enseignant d’équitation",["Le maréchal-ferrant","Le vétérinaire","Le sellier"]],
    ["club_02","La sellerie","La sellerie est le lieu où l’on range le matériel d’équitation.","Où va-t-on chercher une selle ?","À la sellerie",["Dans le box","Au manège","Au pré"]],
    ["club_03","Le manège","Le manège est une aire de pratique couverte.","Comment s’appelle l’aire couverte où l’on monte ?","Le manège",["La carrière","Le paddock","La stabulation"]],
    ["club_04","La carrière","La carrière est une aire extérieure aménagée pour pratiquer l’équitation.","Comment s’appelle l’aire extérieure où l’on monte ?","La carrière",["Le manège","Le box","La sellerie"]],
    ["club_05","Le box","Le box est un logement individuel pour un cheval.","À quoi sert un box ?","À loger un cheval",["À ranger les selles","À travailler le dressage","À laver les mors"],{"img":"house:box"}],
    ["club_06","Le pré","Le pré est un espace extérieur enherbé. Sa gestion et ses clôtures sont assurées par les responsables.","Quel lieu est un espace enherbé ?","Le pré",["La sellerie","Le manège","La carrière"],{"img":"house:pre"}],
    ["club_07","L’aire de pansage","L’aire de pansage est un endroit prévu pour s’occuper des chevaux. On respecte les consignes d’attache.","Où s’occupe-t-on de sa monture selon les consignes du club ?","Sur l’aire de pansage prévue",["Dans le passage","Au milieu du manège","Devant la porte"]],
    ["club_08","La FFE","FFE signifie Fédération française d’équitation. Elle organise notamment les diplômes fédéraux appelés Galops.","Que signifie FFE ?","Fédération française d’équitation",["Fédération des fermes équestres","Fête française des écuries","Fédération française d’élevage"],{"src":"GUIDE1"}],
    ["club_09","La licence","La licence fédérale te rattache à la fédération. Elle est généralement prise par l’intermédiaire du club.","La licence fédérale me rattache à…","La Fédération française d’équitation",["À mon poney","Au maréchal-ferrant","À la mairie"],{"src":"GUIDE1"}],
    ["club_10","Le Galop 1","Le Galop 1 associe connaissances, soins, pratique à pied et pratique montée. Un quiz ne suffit pas à le valider.","Pour valider le Galop 1, suffit-il de réussir cette application ?","Non, il y a aussi des compétences pratiques",["Oui, avec toutes les étoiles","Oui, si je le fais deux fois","Oui, sans aller au club"]],
    ["club_11","Les autres et l’environnement","La charte du cavalier demande de respecter les personnes, le matériel et la nature, et de limiter les déchets.","Quelle action respecte la charte ?","Ranger et trier ses déchets",["Gaspiller l’eau","Laisser traîner le matériel","Jeter des déchets dans le pré"]],
  ]},
  { id: "vocabulaire", galop: 1, title: "Les mots du cavalier", icon: "book", theme: "club", src: "PROG", cards: [
    ["vocabulaire_01","La monture","La monture est le cheval ou le poney que monte un cavalier.","Que désigne « ta monture » ?","Ton cheval ou ton poney",["Ton casque","Ta selle","Ton enseignant"]],
    ["vocabulaire_02","Panser","Panser signifie effectuer les soins de pansage, notamment brosser la monture.","Que veut dire « panser » ?","S’occuper du cheval par le pansage",["Mettre la selle","Nettoyer la sellerie","Faire galoper"]],
    ["vocabulaire_03","Seller","Seller signifie mettre la selle. La réalisation du geste s’apprend au club.","Que veut dire « seller » ?","Mettre la selle",["Enlever le licol","Laver le mors","Curer les pieds"]],
    ["vocabulaire_04","Sangler","Sangler signifie attacher et ajuster la sangle. Ressangler, c’est vérifier et ajuster à nouveau le sanglage selon les consignes.","Quelle pièce ajuste-t-on en sanglant ?","La sangle",["L’étrivière","La muserolle","La rêne"]],
    ["vocabulaire_05","Mener en main","Mener en main signifie conduire sa monture en marchant à côté d’elle, et non en étant en selle.","Pour mener en main, le cavalier est…","À pied près de sa monture",["En selle","Dans le van","Sur le montoir"]],
    ["vocabulaire_06","Le montoir","Un montoir est un support permettant de se mettre en selle. Son utilisation se fait avec un cheval correctement placé.","À quoi sert un montoir ?","À aider à monter en selle",["À attacher le poney","À ranger la selle","À sauter"]],
    ["vocabulaire_07","Chausser les étriers","Chausser ses étriers signifie y placer ses pieds. Déchausser signifie en retirer les pieds.","Que signifie « déchausser les étriers » ?","Retirer les pieds des étriers",["Mettre ses pieds dans les étriers","Enlever ses bottes","Raccourcir les étriers"]],
    ["vocabulaire_08","Ajuster les rênes","Ajuster les rênes signifie régler leur longueur dans les mains, pour établir un contact adapté. On apprend ce geste avec l’enseignant.","Que règle-t-on en ajustant ses rênes ?","Leur longueur dans les mains",["La hauteur des étriers","La longueur de la sangle","La taille du mors"],{"src":"GUIDE1"}],
    ["vocabulaire_09","Le trot enlevé","Au trot enlevé, le cavalier alterne en rythme un temps assis et un temps soulevé. Cela s’apprend à cheval avec l’enseignant.","Au trot enlevé, le cavalier…","Alterne assis et soulevé en rythme",["Reste assis tout le temps","Reste debout tout le temps","Se penche en arrière"]],
    ["vocabulaire_10","L’arrêt","À l’arrêt, la monture est immobile. Passer de l’arrêt au pas est une transition.","Une monture à l’arrêt est…","Immobile",["Au pas","Au trot","En train de reculer"]],
  ]},
  { id: "pied", galop: 1, title: "Comprendre la pratique à pied", icon: "steps", theme: "equitation", src: "PROG", cards: [
    ["pied_01","À côté de la monture","On apprend à se placer à côté de sa monture pour la mener. Le placement et la tenue du matériel sont vérifiés par l’enseignant.","Qui vérifie mon placement réel ?","L’enseignant au club",["Le poney tout seul","L’application","Personne"]],
    ["pied_02","Le parcours simple","Au Galop 1, on apprend à mener au pas sur un tracé simple et connu, avec des lignes droites et des courbes des deux côtés.","Quel tracé fait partie du Galop 1 à pied ?","Lignes droites et courbes au pas",["Des obstacles au galop","Des voltes au galop","Une course"]],
    ["pied_03","S’arrêter en main","S’arrêter avec la monture en main est un objectif pratique. La réponse du cheval et la sécurité doivent être observées au club.","S’arrêter en main s’apprend…","Avec la monture et l’enseignant",["Seulement avec un dessin","En le lâchant","En tirant très fort sans consigne"]],
    ["pied_04","Garder son espace","On apprend à éloigner sa monture de soi sans violence. Si elle bouscule et que tu ne sais pas agir, demande de l’aide.","Si ma monture me bouscule, je…","Demande de l’aide pour rétablir un espace sûr",["Je le frappe","Je recule entre lui et le mur","Je lui tourne le dos"]],
    ["pied_05","Rejoindre le terrain","Amener sa monture en filet, en main, sur le terrain fait partie des compétences du Galop 1.","Comment rejoint-on le terrain dans cet objectif ?","En menant la monture en main",["À cheval depuis le box","En le laissant aller seul","En le tirant par la crinière"]],
  ]},
  { id: "monte", galop: 1, title: "Comprendre la pratique montée", icon: "rider", theme: "equitation", src: "PROG", cards: [
    ["monte_01","Se mettre en selle","Le Galop 1 prévoit de se mettre en selle à l’aide d’un montoir. L’enseignant organise la situation.","Quel support aide à se mettre en selle ?","Un montoir",["Un seau retourné","La clôture","La mangeoire"]],
    ["monte_02","Ressangler","Au Galop 1, ressangler en selle peut se faire avec une aide. Demander de l’aide est normal.","Puis-je recevoir de l’aide pour ressangler au Galop 1 ?","Oui",["Non, jamais","Seulement au galop","Seulement en sautant"]],
    ["monte_03","Les rênes","On apprend à prendre, ajuster, allonger, lâcher et reprendre les rênes selon les consignes.","Les rênes doivent être manipulées…","Avec contrôle, selon les consignes",["En tirant fort","En les lâchant tout le temps","En les enroulant autour des mains"]],
    ["monte_04","Les étriers au pas","Chausser et déchausser ses étriers au pas fait partie du programme pratique.","À quelle allure le programme G1 prévoit-il ce travail des étriers ?","Au pas",["Au galop","En sautant","Au trot assis"]],
    ["monte_05","Posture au pas","L’objectif est d’être assis dans une bonne posture au pas, en cherchant équilibre et décontraction sous la conduite de l’enseignant.","Une bonne posture se travaille…","Avec les corrections de l’enseignant",["En me crispant","En regardant le sol","En m’accrochant aux rênes"]],
    ["monte_06","Équilibre sur les étriers","Le Galop 1 comprend quelques foulées en équilibre sur les étriers au pas et au trot.","À quelles allures travaille-t-on cet équilibre au G1 ?","Au pas et au trot",["Seulement à l’arrêt","Au galop seulement","En sautant"]],
    ["monte_07","Diriger et s’arrêter","Diriger au pas et effectuer des transitions simples entre arrêt, pas et trot sont des objectifs du Galop 1.","Quel enchaînement correspond à ces transitions ?","Arrêt, pas, trot",["Pas, galop, saut","Arrêt, galop, reculer","Trot, saut, arrêt"]],
    ["monte_08","Trotter enlevé","Au Galop 1, on cherche à trotter enlevé en rythme sur un tracé simple.","Quel objectif correspond au trot du Galop 1 ?","Trotter enlevé en rythme",["Galoper assis","Sauter","Trotter sans étriers"]],
    ["monte_09","Quelques foulées de galop","Le programme comprend quelques foulées de galop. Elles sont organisées par l’enseignant et ne se tentent pas seule.","Qui organise les premières foulées de galop ?","L’enseignant",["Le poney","Moi, sans aide","L’application"]],
    ["monte_10","Descendre","Descendre en autonomie est un objectif pratique. L’enseignant apprend le geste et choisit une situation sûre.","Réussir le quiz sur la descente suffit-il à maîtriser le geste ?","Non, il faut le pratiquer et le faire vérifier",["Oui, en regardant une vidéo","Oui, après un quiz réussi","Oui, sans essayer"]],
  ]},
  { id: "aliments", galop: 2, title: "Herbe, foin et aliments", icon: "food", theme: "soins", src: "FOOD", cards: [
    ["aliments_01","L’herbe","L’herbe est un fourrage frais que le cheval peut pâturer.","Choisis l’image qui représente l’herbe.","L’herbe",["Le foin","La paille","Les céréales"],{"img":"food:grass"}],
    ["aliments_02","Le foin","Le foin est de l’herbe fauchée puis séchée pour être conservée.","Choisis l’image qui représente le foin.","Le foin",["L’herbe","La paille","Les céréales"],{"img":"food:hay"}],
    ["aliments_03","La paille","La paille est formée de tiges de céréales après récolte des grains. Elle sert souvent de litière et peut aussi entrer dans certaines rations.","Choisis l’image qui représente la paille.","La paille",["L’herbe","Le foin","Les céréales"],{"img":"food:straw"}],
    ["aliments_04","Les céréales","Les céréales sont des aliments en grains. Elles ne remplacent pas la base de fourrage.","Choisis l’image qui représente les céréales.","Les céréales",["L’herbe","Le foin","La paille"],{"img":"food:grain"}],
    ["aliments_05","Les granulés","Les granulés sont une forme de présentation des aliments. Leur composition dépend du produit : il faut lire l’étiquette.","Choisis l’image qui représente les granulés.","Les granulés",["L’herbe","Le foin","La paille"],{"img":"food:pellets"}],
    ["aliments_06","L’eau","Le cheval doit disposer d’eau propre et potable. Les besoins varient selon la chaleur, l’activité et l’alimentation.","Choisis l’image qui représente l’eau.","L’eau",["L’herbe","Le foin","La paille"],{"img":"food:water"}],
    ["aliments_07","La base de la ration","Les fourrages, comme l’herbe et le foin, forment la base de l’alimentation du cheval.","Quelle est la base de l’alimentation ?","Les fourrages",["Les céréales","Les friandises","Uniquement les granulés"]],
    ["aliments_08","Les concentrés ne sont pas automatiques","Les concentrés complètent la ration lorsque cela est nécessaire. Tous les chevaux n’ont pas besoin des mêmes quantités ni des mêmes aliments.","Tous les poneys ont-ils besoin de la même ration de granulés ?","Non, la ration est adaptée",["Oui, toujours la même","Oui, le double pour les petits","Oui, selon la couleur"]],
    ["aliments_09","Manger souvent","Le cheval consomme naturellement de petites quantités de végétaux pendant une grande partie de la journée.","Quel comportement alimentaire est naturel ?","Manger souvent de petites quantités",["Un seul gros repas par jour","Manger seulement la nuit","Manger seulement au box"]],
    ["aliments_10","Distribuer avec autorisation","Les responsables adaptent l’alimentation à chaque cheval. Tu ne modifies pas la ration et tu ne donnes pas de friandises sans autorisation.","Qui décide de la ration ?","Les responsables compétents du cheval",["Chaque cavalier comme il veut","Les visiteurs","Le poney choisit"]],
  ]},
  { id: "membres", galop: 2, title: "Les membres", icon: "horse", theme: "cheval", src: "PROG", cards: [
    ["membres_01","Le genou","Le genou est une articulation du membre antérieur, située au-dessus du canon.","Trouve le genou sur la photo.","Le genou",["Le jarret","Le canon","Le boulet"],{"spot":["horse","genou"]}],
    ["membres_02","Le jarret","Le jarret est une articulation du membre postérieur, au-dessus du canon.","Trouve le jarret sur la photo.","Le jarret",["Le genou","Le canon","Le boulet"],{"spot":["horse","jarret"]}],
    ["membres_03","Le canon","Le canon se trouve entre le genou ou le jarret et le boulet.","Trouve le canon sur la photo.","Le canon",["Le genou","Le jarret","Le boulet"],{"spot":["horse","canon"]}],
    ["membres_04","Le boulet","Le boulet est l’articulation située au-dessous du canon, juste avant le paturon.","Trouve le boulet sur la photo.","Le boulet",["Le genou","Le jarret","Le canon"],{"spot":["horse","boulet"]}],
    ["membres_05","Le paturon","Le paturon se situe entre le boulet et la couronne.","Trouve le paturon sur la photo.","Le paturon",["Le genou","Le jarret","Le canon"],{"spot":["horse","paturon"]}],
    ["membres_06","La couronne","La couronne est à la limite entre le paturon et le sabot.","Trouve la couronne sur la photo.","La couronne",["Le genou","Le jarret","Le canon"],{"spot":["horse","couronne"]}],
    ["membres_07","Le sabot","Le sabot termine le membre. Il doit être entretenu et surveillé.","Trouve le sabot sur la photo.","Le sabot",["Le genou","Le jarret","Le canon"],{"spot":["horse","sabot"]}],
  ]},
  { id: "decouvertes", galop: 2, title: "Communiquer", icon: "herd", theme: "cheval", src: "COM", cards: [
    ["decouvertes_01","Les cinq sens","Le cheval utilise la vue, l’ouïe, l’odorat, le goût et le toucher.","Quelle liste correspond aux cinq sens ?","Vue, ouïe, odorat, goût, toucher",["Vue, ouïe, odorat, sommeil, faim","Vue, peur, odorat, goût, soif","Ouïe, odorat, mémoire, force, toucher"]],
    ["decouvertes_02","L’odorat","Le cheval utilise l’odorat pour explorer et reconnaître des individus.","Quel sens sert à analyser des odeurs ?","L’odorat",["L’ouïe","La vue","Le goût"]],
    ["decouvertes_03","Le flehmen","Le flehmen, avec la lèvre supérieure retroussée, participe à l’analyse d’une odeur. Ce n’est pas simplement un sourire.","Le flehmen est associé à…","L’analyse d’une odeur",["Un bâillement de fatigue","Une demande à boire","Une menace de morsure"],{"img":"beh:flehmen"}],
    ["decouvertes_04","Le toilettage mutuel","Des chevaux peuvent se toiletter mutuellement. Ce comportement peut renforcer leurs liens sociaux.","Deux chevaux qui se toilettent mutuellement peuvent…","Renforcer leurs liens",["Se préparer à un coup de pied","S’endormir","Changer de robe"],{"img":"beh:toilettage"}],
    ["decouvertes_05","Le langage du corps","Les chevaux communiquent beaucoup par les postures et les mouvements du corps, pas seulement par les sons.","Leur communication repose-t-elle uniquement sur le hennissement ?","Non, le langage corporel est important",["Oui, uniquement sur la voix","Oui, uniquement sur les oreilles","Non, ils ne communiquent pas"]],
    ["decouvertes_06","Les sons et le contexte","Un souffle, un hennissement ou un ébrouement ne s’interprète pas toujours de la même façon. Observe la situation.","Pour comprendre un son du cheval, je…","Regarde aussi la situation et sa posture",["Lui donne toujours le même sens","Ignore sa posture","Écoute seulement le volume"]],
  ]},
  { id: "robesplus", galop: 2, title: "Gris, pie, tacheté en images", icon: "coat", theme: "cheval", src: "PROG", cards: [
    ["robesplus_01","Gris","La robe grise présente un mélange de poils blancs et foncés et peut s’éclaircir avec l’âge. Elle ne se réduit pas à une couleur de peinture uniforme.","Quelle image montre une robe grise ?","Gris",["Pie","Tacheté","Alezan"],{"img":"coat:gris"}],
    ["robesplus_02","Pie","Une robe pie comporte de grandes plages blanches et colorées. La couleur des plages peut notamment être noire, alezane ou baie.","Quelle image montre une robe pie ?","Pie",["Gris","Tacheté","Bai"],{"img":"coat:pie"}],
    ["robesplus_03","Tacheté","Une robe tachetée présente de petites taches. Pour cet exercice, on la distingue des grandes plages d’une robe pie.","Quelle image montre une robe tachetée ?","Tacheté",["Gris","Pie","Alezan"],{"img":"coat:tachete"}],
  ]},
  { id: "outils", galop: 2, title: "Les outils du pansage", icon: "brush", theme: "soins", src: "JARDY", cards: [
    ["outils_01","L’étrille","L’étrille décolle les saletés sur les zones adaptées. Il existe plusieurs modèles, pas un seul aspect.","Quel outil est l’étrille ?","L’étrille",["Le bouchon","La brosse douce","Le cure-pied"],{"img":"tool:curry"}],
    ["outils_02","Le bouchon","Le bouchon est une brosse à poils assez durs qui enlève les saletés décollées. On adapte la pression aux zones et au cheval.","Quel outil est le bouchon ?","Le bouchon",["L’étrille","La brosse douce","Le cure-pied"],{"img":"tool:brush"}],
    ["outils_03","La brosse douce","La brosse douce a des poils plus souples. Elle sert notamment à enlever la poussière fine.","Quel outil est la brosse douce ?","La brosse douce",["L’étrille","Le bouchon","Le cure-pied"],{"img":"tool:softbrush"}],
    ["outils_04","Le cure-pied","Le cure-pied sert à nettoyer le dessous du pied. Prendre et curer un pied sont des gestes à apprendre avec l’enseignant.","Quel outil est le cure-pied ?","Le cure-pied",["L’étrille","Le bouchon","La brosse douce"],{"img":"tool:pick"}],
  ]},
  { id: "figures", galop: 2, title: "Reconnaître les figures", icon: "arena", theme: "equitation", src: "PROG", cards: [
    ["figures_01","Le cercle","Le cercle est un tracé rond qui revient à son point de départ.","Reconnais cette figure : le cercle.","Le cercle",["La volte","La diagonale","Le doubler"],{"img":"fig:cercle"}],
    ["figures_02","La volte","La volte est un petit cercle. Les dimensions se choisissent selon l’exercice donné.","Reconnais cette figure : la volte.","La volte",["Le cercle","La diagonale","Le doubler"],{"img":"fig:volte"}],
    ["figures_03","La diagonale","La diagonale traverse la carrière en oblique, d’un côté vers l’autre.","Reconnais cette figure : la diagonale.","La diagonale",["Le cercle","La volte","Le doubler"],{"img":"fig:diagonale"}],
    ["figures_04","Le doubler","Un doubler traverse le manège ou la carrière par une ligne droite rejoignant le côté opposé.","Reconnais cette figure : le doubler.","Le doubler",["Le cercle","La volte","La diagonale"],{"img":"fig:doubler"}],
  ]},
];

// Cartes de la v1 rattachées à des chapitres des Galops 2 et 3.
export const moved = {
 "marques": [
  [
   "robesplus_04",
   "La liste",
   "Une liste est une marque blanche allongée sur le devant de la tête. Elle ne désigne pas une race.",
   "Où se trouve une liste ?",
   "Sur le devant de la tête",
   [
    "Sur le ventre",
    "Sur une jambe",
    "Sur la croupe"
   ],
   {
    "src": "PROG",
    "img": "mark:liste"
   }
  ],
  [
   "robesplus_05",
   "La balzane",
   "Une balzane est une marque blanche à l’extrémité d’un membre, d’étendue variable.",
   "Où se trouve une balzane ?",
   "Sur un membre",
   [
    "Sur le front",
    "Dans la crinière",
    "Sur le dos"
   ],
   {
    "src": "PROG",
    "img": "mark:balzane"
   }
  ],
  [
   "robesplus_06",
   "L’en-tête",
   "L’en-tête est une marque blanche sur le front, de forme et d’étendue variables.",
   "Où se trouve un en-tête ?",
   "Sur le front",
   [
    "Sur le bas d’une jambe",
    "Au bout du nez",
    "Sur la croupe"
   ],
   {
    "src": "PROG",
    "img": "mark:entete"
   }
  ]
 ],
 "logements": [
  [
   "figures_05",
   "Le paddock",
   "Le paddock est un espace extérieur de sortie ou de détente. Il n’est pas nécessairement un pré fournissant de l’herbe.",
   "Un paddock est-il forcément un pré enherbé ?",
   "Non",
   [
    "Oui, toujours",
    "C’est toujours une sellerie"
   ],
   {
    "src": "PROG"
   }
  ],
  [
   "figures_06",
   "La stabulation",
   "La stabulation peut accueillir plusieurs chevaux en logement collectif, avec un espace de déplacement.",
   "Quel logement peut être collectif ?",
   "La stabulation",
   [
    "Le box",
    "La stalle",
    "La sellerie"
   ],
   {
    "src": "PROG"
   }
  ]
 ]
};

export const skills = [
 {
  "id": "skill_1",
  "group": "Soins et manipulation",
  "text": "Observer le comportement de la monture"
 },
 {
  "id": "skill_2",
  "group": "Soins et manipulation",
  "text": "S’occuper de la monture avant et après la séance"
 },
 {
  "id": "skill_3",
  "group": "Soins et manipulation",
  "text": "Capter son attention au box et à l’attache"
 },
 {
  "id": "skill_4",
  "group": "Soins et manipulation",
  "text": "L’aborder et changer de côté en sécurité"
 },
 {
  "id": "skill_5",
  "group": "Soins et manipulation",
  "text": "Caresser en respectant ses réactions"
 },
 {
  "id": "skill_6",
  "group": "Soins et manipulation",
  "text": "Éloigner la monture de soi sans violence"
 },
 {
  "id": "skill_7",
  "group": "Soins et manipulation",
  "text": "Mettre un licol"
 },
 {
  "id": "skill_8",
  "group": "Soins et manipulation",
  "text": "Utiliser une brosse et une étrille aux endroits adaptés"
 },
 {
  "id": "skill_9",
  "group": "Soins et manipulation",
  "text": "Reproduire un nœud d’attache"
 },
 {
  "id": "skill_10",
  "group": "Soins et manipulation",
  "text": "Desseller"
 },
 {
  "id": "skill_11",
  "group": "Soins et manipulation",
  "text": "Enlever le filet"
 },
 {
  "id": "skill_12",
  "group": "Soins et manipulation",
  "text": "Laver le mors et ranger le matériel"
 },
 {
  "id": "skill_13",
  "group": "Soins et manipulation",
  "text": "Amener la monture en filet en main sur le terrain"
 },
 {
  "id": "skill_14",
  "group": "Pratique à pied",
  "text": "Se positionner à côté de la monture"
 },
 {
  "id": "skill_15",
  "group": "Pratique à pied",
  "text": "Mener au pas sur un tracé simple et connu"
 },
 {
  "id": "skill_16",
  "group": "Pratique à pied",
  "text": "Enchaîner lignes droites et courbes des deux côtés"
 },
 {
  "id": "skill_17",
  "group": "Pratique à pied",
  "text": "S’arrêter en main"
 },
 {
  "id": "skill_18",
  "group": "Pratique montée",
  "text": "Monter avec l’aide d’un montoir"
 },
 {
  "id": "skill_19",
  "group": "Pratique montée",
  "text": "Ressangler en selle, avec aide éventuelle"
 },
 {
  "id": "skill_20",
  "group": "Pratique montée",
  "text": "Descendre en autonomie"
 },
 {
  "id": "skill_21",
  "group": "Pratique montée",
  "text": "Prendre et ajuster les rênes, les tenir correctement"
 },
 {
  "id": "skill_22",
  "group": "Pratique montée",
  "text": "Allonger, lâcher et reprendre les rênes"
 },
 {
  "id": "skill_23",
  "group": "Pratique montée",
  "text": "Chausser et déchausser les étriers au pas"
 },
 {
  "id": "skill_24",
  "group": "Pratique montée",
  "text": "Être assis dans une bonne posture au pas"
 },
 {
  "id": "skill_25",
  "group": "Pratique montée",
  "text": "Être en équilibre sur les étriers quelques foulées au pas et au trot"
 },
 {
  "id": "skill_26",
  "group": "Pratique montée",
  "text": "Galoper quelques foulées sous la conduite de l’enseignant"
 },
 {
  "id": "skill_27",
  "group": "Pratique montée",
  "text": "Transitions simples et espacées entre arrêt, pas et trot"
 },
 {
  "id": "skill_28",
  "group": "Pratique montée",
  "text": "Diriger au pas"
 },
 {
  "id": "skill_29",
  "group": "Pratique montée",
  "text": "Trotter enlevé en rythme sur un tracé simple"
 }
];
