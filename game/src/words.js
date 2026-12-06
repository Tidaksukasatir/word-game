// The mine's book: every word the game accepts, and the veins it mines from.
//
// Each vein is one 7-letter word with seven different letters. A round hands the
// player one vein's letters; any word in this book that can be spelled from those
// letters, using each letter at most once, is a valid mine. The book is the union
// of the sub-words of the ten veins below, written out by hand for this game, so
// a word the book holds is always spellable from at least one vein.
//
// VEINS: the 7-letter "motherlode" word of each round. Finding it pays the
// MOTHERLODE_BONUS. A vein is chosen at random each round, never the same one
// twice in a row.

export const VEINS = [
  { word: 'capture', letters: 'aceprtu' },
  { word: 'gardens', letters: 'adegnrs' },
  { word: 'planets', letters: 'aelnpst' },
  { word: 'sparkle', letters: 'aeklprs' },
  { word: 'wonders', letters: 'denorsw' },
  { word: 'harvest', letters: 'aehrstv' },
  { word: 'picture', letters: 'ceiprtu' },
  { word: 'dolphin', letters: 'dhilnop' },
  { word: 'magnets', letters: 'aegmnst' },
  { word: 'kitchen', letters: 'cehiknt' },
];

// Sub-words of CAPTURE (letters a c e p r t u).
const CAPTURE_WORDS = [
  'ace', 'act', 'acre', 'ape', 'apt', 'arc', 'are', 'art', 'ate',
  'cap', 'cape', 'caper', 'car', 'care', 'carpet', 'cart', 'cat', 'cate',
  'caper', 'cater', 'crape', 'crate',  'cue', 'cup', 'cur', 'curate',
  'cure', 'cute', 'cut',
  'ear', 'eat', 'erupt', 'era', 'eta',
  'pace', 'pacer', 'pact', 'par', 'pare', 'part', 'pat', 'pate', 'pea',
  'pear', 'peat', 'per', 'pet', 'prate', 'pre', 'pure', 'put',
  'race', 'rap', 'rapt', 'rat', 'rate', 'react', 'reap', 'rue', 'rut',
  'tap', 'tape', 'taper', 'tar', 'tare',  'tarp', 'tau', 'tea',
  'tear', 'tie', 'tip', 'trace', 'true',  'tup',
  'uprate', 'urea', 
  'capture',
];

// Sub-words of GARDENS (letters a d e g n r s).
const GARDENS_WORDS = [
  'ads',  'age', 'aged', 'and', 'anger', 'angers', 'are',
  'dag', 'dan',  'danger', 'dare', 'dares', 'darn',
  'dean', 'deans', 'dear', 'den', 'dens',  'drag', 
  'dreg', 'earn', 'earns', 'ears', 'egad', 'end', 'ends', 'era', 'erg',
  'gad', 'gander', 'gan', 'gar', 'garden', 'gardens', 'gas', 'gear',
  'gears', 'gen',  'grad', 'gran', 'grand', 'grans', 
  'nag', 'near',  'rag', 'rage', 'range', 'ranges', 'rands', 'ran',
  'read', 'reads', 'red',  'rend', 'sad', 'sag', 'sand',
  'sander', 'sane', 'sang', 'sarge', 'sea', 'sear', 'send', 'snag',
  'snare', 'snared', 'sane', 'sag',
];

// Sub-words of PLANETS (letters a e l n p s t).
const PLANETS_WORDS = [
  'ale', 'ales', 'alpen', 'alp', 'alps', 'ane', 'ans', 'ant', 'ante',
  'antes', 'ape', 'apes', 'apt', 'asp', 'ate', 'ates',
  'east', 'eats', 'elan', 'elans', 'eta',
  'lap', 'laps', 'lase', 'last', 'lat', 'late', 'lea', 'lean', 'leans',
  'leant', 'leap', 'leapt', 'leas', 'least',  'lent', 'les', 'lest',
  'let', 'lets',
  'nap', 'naps', 'neal', 'neat', 'nest', 'nets',
  'pace', 'pale', 'pals', 'panel', 'panels', 'pane', 'pans', 'pant',
  'pants', 'pas', 'pase', 'past', 'paste', 'pastel', 'pat', 'pate',
  'paten', 'patens', 'pats', 'pea', 'peal', 'peals', 'pear', 'peas',
  'peat', 'peats', 'pelts', 'pelt', 'pen', 'penal', 'pens', 'pent',
  'penta', 'pes', 'pest', 'pet', 'petal', 'petals', 'pets',
  'plan', 'plane', 'planes', 'plans', 'plant', 'plants', 'plate',
  'plates', 'plats', 'plea', 'pleas', 'pleat', 'pleats',
  'sal', 'sale', 'salt', 'sane', 'sant', 'sap', 'sate', 'seal', 'seat',
  'sepal', 'sept', 'septal', 'set', 'slate', 'slant', 'slap', 'snap',
  'spat', 'spate', 'spent', 'stale', 'staple', 'steal', 'step',
  'tale', 'tales',  'tan', 'tans', 'tap', 'tape', 'tapes',
  'taps', 'tare', 'tea', 'teal', 'teals', 'teas', 'tel', 'tela', 'tels',
  'ten', 'tens', 
  'planets', 'planet',
];

// Sub-words of SPARKLE (letters a e k l p r s).
const SPARKLE_WORDS = [
  'ale', 'alp', 'alps', 'als', 'ape', 'apes', 'ark', 'arks', 'ars',
  'ask', 'asker',  'asp',
  'ear', 'earl', 'ears', 'earls',  'els', 'era',
  'kale', 'kales', 'kea', 'keas', 'kelp', 'kelps',
  'lake', 'lakes', 'lap', 'lapse', 'lark', 'larks', 'las', 'lase',
  'lea', 'leak', 'leaks', 'leap', 'leaps', 'leas',  'leks',
  'les',
  'pal', 'pale', 'paler', 'pales', 'par', 'park', 'parks', 'parle',
  'parles', 'pars', 'pase', 'peak', 'peaks', 'peal', 'peals', 'pear',
  'pears', 'peas', 'perk', 'perks', 'pers', 'pes', 'plea', 'pleas',
  'pre',
  'rake', 'rakes', 'rap', 'rasp',  'real', 'reals', 'reap',
  'reaps', 'rep', 'reps',
  'sake', 'sal', 'sale',  'sap', 'sape', 'sea', 'seal', 
  'sear',  'sel', 'ser', 'ska',  'skep', 'slake',
  'slaker', 'slap',  'spa', 'spake', 'spale', 'spaler', 'spare',
  'spark', 'speak', 'spear', 'saker',
  'sparkle',
];

// Sub-words of WONDERS (letters d e n o r s w).
const WONDERS_WORDS = [
  'den', 'dens', 'dew', 'dews', 'doe', 'does', 'don', 'dons', 'dor',
  'dorn', 'dose', 'dow', 'down', 'downer', 'downers', 'dows', 'drew',
  'drone',  'drones', 'drowse', 'drowns',
  'end', 'ends', 'endow', 'endows', 'eon', 'eons', 'ern', 'erns', 'ens',
  'ers',
  'nes', 'new', 'news', 'node', 'nodes', 'nods', 'noes', 'nor',
  'nose', 'now', 'nows',
  'ode', 'odes', 'one', 'ones', 'ore', 'ores', 'ors', 'owe', 'owed',
  'owes', 'own', 'owns', 'owners',
  'red', 'reds', 'redons', 'rend', 'rends', 'res', 'resow', 'resown',
  'rode', 'rod', 'rods', 'roe', 'rose', 'row', 'rowen', 'rows',
  'sen', 'sew', 'sewn', 'sned', 'snore', 'snored', 'snow', 
  'snowed', 'sod', 'son', 'sore', 'sow', 'sown',  'sword',
  'swore', 'sworn',
  'wed', 'weds', 'wen', 'wens', 'wend', 'wends', 'woe', 'woes', 'won',
  'wons', 'word', 'words', 'wore', 'worn', 'worsen', 'wren', 'wrens',
  'dower', 'dowers',
  'wonder', 'wonders',
];

// (STREAMS is gone: its vein is now WONDERS, above.)

// Sub-words of HARVEST (letters a e h r s t v).
const HARVEST_WORDS = [
  'are', 'ares', 'art', 'arts', 'ash', 'ate', 'ates', 'ave',
  'aver', 'avert', 'averts',
  'ear', 'ears', 'earth', 'earths', 'east', 'eat',  
  'eats', 'era', 'eras', 'ers', 'eta', 'etas', 'eth',
  'hart', 'has',  'hast', 'hat', 'hate', 'hater',
  'haters', 'hates', 'have', 'haver', 'havers', 'haves', 'hear', 'hears',
  'heart', 'hearts', 'heat',  'heats', 'her', 'hers',
  'rah', 'rave', 'raves', 'rate', 'rates',  
  'rest',  'rev',
  'sah', 'sate', 'saver', 'sea', 'sear', 'seat', 'sera', 'set', 'seta',
  'share', 'shave', 'shaver', 'she',
  'shear',  'star', 'stare', 'starve', 'stave',
  'tar', 'tare', 'tars',  'tea', 'tear', 'tears', 'teas', 'ter',
  'the', 'trash', 'trave',  
  'vase', 'vast', 'vat', 'vats',  'vers', 'vest', 'vets',
  'harvest',
];

// Sub-words of PICTURE (letters c e i p r t u).
const PICTURE_WORDS = [
  'cap', 'cape', 'caper', 'car', 'care', 'cart', 'cat', 'cate', 'cater',
  'cep', 'cite', 'citer', 'crape', 'crate',
  'cruet', 'cue', 'cup', 'cur', 'cure',
  'curie', 'curt', 'cute', 'cuter', 'cut', 'cutie',
  'ear', 'eat', 'ecu', 'epic', 'era', 'erupt',  'eta',
  'ice', 'ire',
  'pace', 'pacer', 'pact', 'par', 'pare', 'part', 'pat', 'pate', 'pea',
  'pear', 'peat', 'pec', 'per', 'peri', 'pert', 'pet',  'pic',
  'pice',  'pier',  
  'prate', 'pre', 'price', 'pure', 'puri', 'puter', 'put', 'putier',
  'race', 'rap', 'rapt', 'rat', 'rate', 'react',  'recut',
  'rep', 'ret',  'retip', 'rice', 'ripe', 
  'rite',  'rue', 'rupe', 'rut',
  'tap', 'tape', 'taper', 'tar', 'tare',  'tear',  'tic',
  'tie', 'tier', 'tip', 'tire',  'trace', 'trap', 'trice',
  'tripe', 'trip', 'true', 'truce',
  'uprate',  'uric',
  'picture', 
];

// Sub-words of DOLPHIN (letters d h i l n o p).
const DOLPHIN_WORDS = [
  'din',  'dino',  'diol', 'dip', 'doh', 'dol',
  'don', 'dons',
  'hid', 'hin', 'hind', 'hip', 'hod', 'hold',  'holi', 
  'hon',  'hop',
  'idol',  'inhold',  'ion',
  'lid', 'lido', 'lind', 'lion', 'lip', 'loin',
  'lop',
  'nil', 'nip',  'nod', 'noil',  'nod',
  'oil', 'old',  
  'phi', 'phil', 'phon',  'pholid', 'pin', 'pion', 
  'plod',  'pod', 'poi', 'pol', 
  'pond',  
  'dolphin',
];

// Sub-words of MAGNETS (letters a e g m n s t).
const MAGNETS_WORDS = [
  'age', 'ages', 'agent', 'agents',  'ags', 'ame',
  'amen', 'ament', 'aments', 'ames', 'ane', 'ant', 'ante', 'antes',
  'ants', 'ate', 'ates',
  'east', 'eats', 'egs', 'eman', 'ems', 'eng', 'eta', 'etas',
  'gam', 'game', 'games', 'gamest', 'gan', 'gane', 'gans', 'gant',
  'gants', 'gas', 'gat', 'gate', 'gates', 'gem', 'gems', 'gen', 'gens',
  'gent', 'gents',  'gest', 'get', 'gets', 'gnat', 'gnats',
  'mag', 'mage', 'mages', 'magnet', 'magnets', 'man', 'mane', 'manes',
  'mang', 'mange', 'manges', 'mans',  'mantes',
  'mast', 'mate', 'mates', 'mats',  'mean', 'means', 'meant',
  'meat', 'meats', 'mega', 'megas', 'men', 'mensa', 'menta', 'mes',
  'mest', 'met', 'meta', 'mets',
  'nag', 'name', 'names',  'nast', 'neat', 'neg', 'negs', 'nest',
  'nets',
  'sag', 'sage', 'sam', 'same', 'sane', 'sang', 'sat', 'sate', 'seam',
  'seat',  'seg', 'sega', 'sent', 'sept', 'set',
  'seta',  'stag',  'stamen', 'stan', 'star',
  'stem',  
  'tag', 'tags', 'tam', 'tame', 'tames', 'tams', 'tan', 'tang', 'tangs',
  'tans', 'tare', 'tares', 'tars', 'tea', 'teas', 'teg', 'tegs', 'tem',
  'ten', 'tens', 'tens',
];

// Sub-words of KITCHEN (letters c e h i k n t).
const KITCHEN_WORDS = [
  'cet', 'che', 'chi',  'chin',
  'chine',  'chink',  'chit', 'cine',
  'cite',
  'eck', 'etch', 'eth', 'ethic', 'ethnic',
  'heck', 'hen', 'hent', 'het', 'hic', 'hick', 'hie', 'hike', 
  'hin', 'hint',  'hit',
  'ice', 'ick', 'inch', 'ink', 'itch',
  'ken', 'kent', 'ket', 'ketch', 'khet', 'kin', 'kite',
  'kith', 'kit', 'knit', 
  'neck', 'net',  'niche',  'nick', 'nit', 'nite',
  'tec', 'tech', 'ten',  'the', 'thin', 'thine', 'think',
  'tic', 'tice', 'tie', 'tin',  'tine', 'tink',

  'kitchen',
];

// ---- the book itself -------------------------------------------------------

/** Every word the game accepts, lowercased, in one set. */
export const DICTIONARY = new Set([
  ...CAPTURE_WORDS,
  ...GARDENS_WORDS,
  ...PLANETS_WORDS,
  ...SPARKLE_WORDS,
  ...WONDERS_WORDS,
  ...HARVEST_WORDS,
  ...PICTURE_WORDS,
  ...DOLPHIN_WORDS,
  ...MAGNETS_WORDS,
  ...KITCHEN_WORDS,
]);

/**
 * The words of the book that can be spelled from one vein's letters, longest
 * first: the autopilot's shopping list, and a handy check that a vein is rich.
 */
export function wordsForVein(veinLetters) {
  const counts = {};
  for (const letter of veinLetters) counts[letter] = (counts[letter] ?? 0) + 1;
  const fits = (word) => {
  const used = {};
  for (const letter of word) {
  used[letter] = (used[letter] ?? 0) + 1;
  if (used[letter] > (counts[letter] ?? 0)) return false;
  }
  return true;
  };
  return [...DICTIONARY].filter(fits).sort((a, b) => b.length - a.length || (a < b ? -1 : 1));
}
