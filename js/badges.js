// Récompenses : encouragent, sans série quotidienne culpabilisante.
export const BADGES = [
  { id: 'premiere', label: 'Première séance', icon: 'horse' },
  { id: 'serie10', label: '10 bonnes réponses d’affilée', icon: 'star' },
  { id: 'jours5', label: '5 jours d’entraînement', icon: 'sun' },
  { id: 'chapitre', label: 'Un chapitre à 3 étoiles', icon: 'medal' },
  { id: 'chapitres5', label: '5 chapitres à 3 étoiles', icon: 'medal' },
  { id: 'exam1', label: 'Examen blanc Galop 1', icon: 'flag' },
  { id: 'exam2', label: 'Examen blanc Galop 2', icon: 'flag' },
  { id: 'exam3', label: 'Examen blanc Galop 3', icon: 'flag' },
  { id: 'jeux', label: 'Joueur de la piste', icon: 'game' },
];

export function award(data, { bestRun = 0, mode, galop, rate = 0, total = 0, mastered = 0, game = false } = {}) {
  const earned = [];
  const give = (id, cond) => {
    if (cond && !data.badges[id]) { data.badges[id] = Date.now(); earned.push(BADGES.find(b => b.id === id)); }
  };
  give('premiere', total > 0);
  give('serie10', bestRun >= 10);
  give('jours5', data.days.length >= 5);
  give('chapitre', mastered >= 1);
  give('chapitres5', mastered >= 5);
  give(`exam${galop}`, mode === 'test' && total >= 20 && rate >= 0.8 && galop >= 1 && galop <= 3);
  give('jeux', game);
  return earned;
}
