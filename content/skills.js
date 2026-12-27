// Savoir-faire à vérifier au club (programme FFE 2012). L'application ne peut pas les valider.
import { skills as v1 } from './galop1.js';
// L'identifiant sert de clé de sauvegarde : ASCII et propre à chaque groupe.
const KEYS = { 'À pied': 'pied', Soins: 'soins', 'À cheval': 'cheval' };
const g = (galop, group, list) => list.map((text, i) => ({ id: `skill${galop}_${KEYS[group]}${i}`, galop, group, text }));
export const skills = [
  ...v1.map(s => ({ ...s, galop: 1 })),
  ...g(2, 'À pied', ['Aborder un poney au pré, au paddock ou en stabulation', 'Le lâcher au box ou au pré', 'Mener au pas sur un tracé précis et au trot quelques foulées', 'Faire reculer de 2 pas', 'Déplacer épaules ou hanches d’un pas', 'Déplacer la tête à droite, à gauche, en haut, en bas']),
  ...g(2, 'Soins', ['Mettre un filet', 'Seller', 'Panser : étrille, bouchon, brosse douce', 'Curer les antérieurs et prendre un postérieur', 'Faire un nœud d’attache', 'Distribuer les aliments', 'Entretenir la selle']),
  ...g(2, 'À cheval', ['Se mettre seul en selle et ressangler', 'Régler ses étriers', 'Trot assis et galop assis', 'Partir au galop et le maintenir', 'Cercle, volte, diagonale et doubler au pas et au trot', 'Sauter un petit obstacle']),
  ...g(3, 'À pied', ['Mener en main sur des courbes serrées', 'Reculer droit', 'Déplacer épaules et hanches sur plusieurs pas']),
  ...g(3, 'Soins', ['Pansage complet, curer les postérieurs', 'Doucher les membres et graisser les pieds', 'Entretenir litière et abreuvoir', 'Ajuster le harnachement', 'Démonter, remonter et entretenir un filet']),
  ...g(3, 'À cheval', ['Trotter enlevé sur un diagonal défini', 'Partir au galop sur le bon pied', 'Accélérer et ralentir aux trois allures', 'Déchausser et rechausser au trot et au galop', 'Sauter un obstacle d’environ 60 cm', 'Enchaîner des obstacles d’environ 50 cm', 'Aller en extérieur et en terrain varié']),
];
export const SKILL_STATES = ['À découvrir', 'Montré au club', 'Pratiqué avec aide', 'Réalisé et vérifié au club'];
