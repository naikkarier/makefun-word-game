// The word list and the letter weights. Every letter carries its weight
// on its tile, and a word weighs the sum of its letters. Over 30 snaps
// the plank, so heavy letters are power and risk at the same time.

export const LETTER_WEIGHTS = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5,
  L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4,
  W: 4, X: 8, Y: 4, Z: 10,
};

export function weighWord(word) {
  let total = 0;
  for (const ch of word.toUpperCase()) total += LETTER_WEIGHTS[ch] || 0;
  return total;
}

const WORD_LIST_PART_ONE = [
  'cat', 'dog', 'sun', 'moon', 'star', 'tree', 'fish', 'bird', 'wolf', 'bear',
  'lion', 'frog', 'duck', 'goat', 'pig', 'cow', 'hen', 'fox', 'owl', 'bee',
  'ant', 'egg', 'jam', 'pie', 'tea', 'cup', 'hat', 'box', 'key', 'map',
  'pen', 'book', 'door', 'wall', 'roof', 'road', 'hill', 'lake', 'sea', 'sky',
  'rain', 'snow', 'wind', 'fire', 'gold', 'iron', 'wood', 'stone', 'sand', 'leaf',
  'rose', 'pine', 'oak', 'elm', 'fern', 'moss', 'grass', 'flower', 'garden', 'forest',
  'river', 'ocean', 'beach', 'island', 'valley', 'mountain', 'bridge', 'castle', 'tower', 'village',
  'market', 'school', 'house', 'home', 'room', 'kitchen', 'window', 'chair', 'table', 'lamp',
  'clock', 'watch', 'phone', 'letter', 'paper', 'story', 'song', 'music', 'dance', 'game',
  'play', 'run', 'jump', 'walk', 'swim', 'climb', 'dive', 'ride', 'drive', 'fly',
  'sing', 'read', 'write', 'draw', 'paint', 'build', 'make', 'bake', 'cook', 'eat',
  'drink', 'sleep', 'dream', 'wake', 'smile', 'laugh', 'cry', 'shout', 'whisper', 'listen',
  'look', 'watch', 'see', 'hear', 'feel', 'touch', 'smell', 'taste', 'think', 'learn',
  'teach', 'help', 'give', 'take', 'find', 'keep', 'hold', 'carry', 'bring', 'send',
  'open', 'close', 'start', 'stop', 'wait', 'stay', 'go', 'come', 'leave', 'arrive',
  'happy', 'sad', 'angry', 'calm', 'brave', 'kind', 'wise', 'clever', 'quick', 'slow',
  'big', 'small', 'tall', 'short', 'long', 'wide', 'deep', 'high', 'low', 'strong',
  'weak', 'hard', 'soft', 'rough', 'smooth', 'sharp', 'bright', 'dark', 'light', 'heavy',
  'red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink', 'brown', 'black', 'white',
  'silver', 'golden', 'crystal', 'diamond', 'ruby', 'pearl', 'amber', 'ivory', 'jade', 'opal',
  'quiz', 'jazz', 'jazzy', 'buzz', 'fuzz', 'jazzed', 'quizzed', 'jukebox', 'zigzag', 'vexed',
  'jumped', 'jumping', 'boxer', 'boxing', 'wizard', 'wizards', 'zebra', 'zebras', 'oxygen', 'galaxy',
  'phoenix', 'vortex', 'quartz', 'jacket', 'jewel', 'jewels', 'joyful', 'jolly', 'jovial', 'jumble',
  'kettle', 'kitten', 'koala', 'kayak', 'kindle', 'kingdom', 'kitchen', 'knight', 'knights', 'knowledge',
  'voyage', 'voyager', 'velvet', 'village', 'victory', 'violet', 'violin', 'volcano', 'volume', 'voyages',
  'zombie', 'zodiac', 'zephyr', 'zesty', 'zipper', 'zippers', 'zucchini', 'zoomed', 'zooming', 'zone',
  'quickly', 'quiet', 'quietly', 'quiver', 'quivers', 'quilt', 'quilts', 'quaint', 'quarry', 'quest',
  'question', 'questions', 'quicken', 'quickens', 'quizzing', 'quizzes', 'quokka', 'quokkas', 'quota', 'quotas',
  'jigsaw', 'jigsaws', 'javelin', 'javelins', 'juniper', 'junipers', 'journal', 'journals', 'journey', 'journeys',
  'xerox', 'xylem', 'xenon', 'xray', 'xrays', 'xylophone', 'xylophones', 'extra', 'extras', 'examine',
  'example', 'examples', 'excited', 'exclaim', 'exercise', 'exercises', 'exhibit', 'exhibits', 'exist', 'exists',
  'explore', 'explores', 'explorer', 'explorers', 'explode', 'explodes', 'express', 'expresses', 'extend', 'extends',
  'exact', 'exactly', 'excellent', 'exchange', 'exchanges', 'excite', 'excites', 'exclaim', 'exclaims', 'exclude',
  'frozen', 'frost', 'frosty', 'frozen', 'freezing', 'freeze', 'freezes', 'frenzy', 'frequent', 'fresh',
  'fuzzy', 'fuzzier', 'fuzziest', 'fuzzball', 'fuzzballs', 'fuzzbox', 'fuzzboxes', 'fuzzed', 'fuzzing', 'fuzzily',
];

const WORD_LIST_PART_TWO = [
  'apple', 'banana', 'orange', 'grape', 'lemon', 'melon', 'peach', 'pear', 'plum', 'berry',
  'cherry', 'mango', 'kiwi', 'fig', 'date', 'olive', 'almond', 'walnut', 'hazel', 'acorn',
  'bread', 'butter', 'cheese', 'milk', 'cream', 'honey', 'sugar', 'salt', 'pepper', 'spice',
  'soup', 'salad', 'pasta', 'pizza', 'cake', 'cookie', 'candy', 'chocolate', 'coffee', 'cocoa',
  'winter', 'summer', 'spring', 'autumn', 'season', 'seasons', 'morning', 'evening', 'night', 'midnight',
  'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'today', 'tomorrow', 'yesterday',
  'family', 'friend', 'friends', 'mother', 'father', 'sister', 'brother', 'child', 'children', 'baby',
  'teacher', 'student', 'doctor', 'farmer', 'baker', 'artist', 'singer', 'writer', 'reader', 'player',
  'captain', 'sailor', 'pilot', 'driver', 'hunter', 'fisher', 'gardener', 'builder', 'painter', 'dancer',
  'king', 'queen', 'prince', 'princess', 'knight', 'dragon', 'wizard', 'witch', 'giant', 'elf',
  'horse', 'horses', 'pony', 'donkey', 'camel', 'elephant', 'giraffe', 'monkey', 'tiger', 'leopard',
  'panda', 'koala', 'kangaroo', 'penguin', 'ostrich', 'eagle', 'falcon', 'hawk', 'raven', 'crow',
  'sparrow', 'robin', 'finch', 'heron', 'stork', 'crane', 'swan', 'goose', 'duckling', 'chicken',
  'rabbit', 'mouse', 'rat', 'squirrel', 'beaver', 'otter', 'badger', 'hedgehog', 'porcupine', 'skunk',
  'whale', 'shark', 'dolphin', 'octopus', 'jellyfish', 'starfish', 'seahorse', 'turtle', 'crab', 'lobster',
  'butterfly', 'dragonfly', 'firefly', 'ladybug', 'beetle', 'spider', 'snail', 'worm', 'caterpillar', 'moth',
  'train', 'plane', 'ship', 'boat', 'car', 'bus', 'bike', 'truck', 'rocket', 'balloon',
  'sail', 'anchor', 'harbor', 'lighthouse', 'compass', 'map', 'journey', 'travel', 'voyage', 'adventure',
  'treasure', 'pirate', 'pirates', 'island', 'islands', 'beach', 'beaches', 'shore', 'coast', 'cliff',
  'cave', 'caves', 'canyon', 'desert', 'oasis', 'jungle', 'savanna', 'tundra', 'glacier', 'iceberg',
  'volcano', 'earthquake', 'thunder', 'lightning', 'rainbow', 'storm', 'cloud', 'clouds', 'breeze', 'gale',
  'planet', 'planets', 'comet', 'meteor', 'asteroid', 'orbit', 'eclipse', 'telescope', 'astronaut', 'rocket',
  'garden', 'gardens', 'meadow', 'meadows', 'orchard', 'orchards', 'vineyard', 'vineyards', 'harvest', 'harvests',
  'seed', 'seeds', 'sprout', 'sprouts', 'bloom', 'blooms', 'petal', 'petals', 'pollen', 'nectar',
  'branch', 'branches', 'trunk', 'trunks', 'root', 'roots', 'bark', 'twig', 'twigs', 'acorn',
  'acorns', 'pinecone', 'pinecones', 'willow', 'willows', 'birch', 'birches', 'maple', 'maples', 'cedar',
  'cedars', 'sequoia', 'sequoias', 'bamboo', 'bamboos', 'cactus', 'cacti', 'fern', 'ferns', 'moss',
  'mosses', 'lichen', 'lichens', 'algae', 'seaweed', 'seaweeds', 'coral', 'corals', 'shell', 'shells',
  'pebble', 'pebbles', 'boulder', 'boulders', 'gravel', 'gravels', 'quartz', 'quartzes', 'granite', 'granites',
  'marble', 'marbles', 'slate', 'slates', 'basalt', 'basalts', 'obsidian', 'obsidians', 'flint', 'flints',
  'copper', 'coppers', 'bronze', 'bronzes', 'brass', 'brasses', 'tin', 'tins', 'zinc', 'zincs',
  'nickel', 'nickels', 'cobalt', 'cobalts', 'titanium', 'titaniums', 'platinum', 'platinums', 'mercury', 'mercuries',
  'oxygen', 'oxygens', 'hydrogen', 'hydrogens', 'carbon', 'carbons', 'nitrogen', 'nitrogens', 'helium', 'heliums',
  'crystal', 'crystals', 'diamond', 'diamonds', 'emerald', 'emeralds', 'sapphire', 'sapphires', 'topaz', 'topazes',
  'amethyst', 'amethysts', 'garnet', 'garnets', 'turquoise', 'turquoises', 'quartz', 'quartzes', 'agate', 'agates',
  'jasper', 'jaspers', 'onyx', 'onyxes', 'opal', 'opals', 'pearl', 'pearls', 'coral', 'corals',
  'amber', 'ambers', 'ivory', 'ivories', 'jade', 'jades', 'ruby', 'rubies', 'beryl', 'beryls',
  'citrine', 'citrines', 'peridot', 'peridots', 'zircon', 'zircons', 'spinel', 'spinels', 'tourmaline', 'tourmalines',
];

const WORD_LIST_PART_THREE = [
  'adventure', 'adventures', 'journey', 'journeys', 'voyage', 'voyages', 'quest', 'quests', 'mission', 'missions',
  'treasure', 'treasures', 'secret', 'secrets', 'mystery', 'mysteries', 'riddle', 'riddles', 'puzzle', 'puzzles',
  'challenge', 'challenges', 'victory', 'victories', 'triumph', 'triumphs', 'glory', 'glories', 'honor', 'honors',
  'courage', 'bravery', 'wisdom', 'knowledge', 'patience', 'kindness', 'honesty', 'loyalty', 'justice', 'mercy',
  'freedom', 'liberty', 'peace', 'harmony', 'balance', 'rhythm', 'melody', 'harmony', 'symphony', 'concerto',
  'piano', 'pianos', 'violin', 'violins', 'cello', 'cellos', 'flute', 'flutes', 'trumpet', 'trumpets',
  'guitar', 'guitars', 'banjo', 'banjos', 'harp', 'harps', 'drum', 'drums', 'bell', 'bells',
  'chime', 'chimes', 'whistle', 'whistles', 'horn', 'horns', 'clarinet', 'clarinets', 'oboe', 'oboes',
  'bassoon', 'bassoons', 'trombone', 'trombones', 'saxophone', 'saxophones', 'mandolin', 'mandolins', 'ukulele', 'ukuleles',
  'library', 'libraries', 'museum', 'museums', 'theater', 'theaters', 'cinema', 'cinemas', 'gallery', 'galleries',
  'studio', 'studios', 'workshop', 'workshops', 'laboratory', 'laboratories', 'observatory', 'observatories', 'planetarium', 'planetariums',
  'hospital', 'hospitals', 'clinic', 'clinics', 'pharmacy', 'pharmacies', 'bakery', 'bakeries', 'butcher', 'butchers',
  'market', 'markets', 'bazaar', 'bazaars', 'fair', 'fairs', 'festival', 'festivals', 'carnival', 'carnivals',
  'parade', 'parades', 'circus', 'circuses', 'theatre', 'theatres', 'opera', 'operas', 'ballet', 'ballets',
  'concert', 'concerts', 'recital', 'recitals', 'exhibit', 'exhibits', 'display', 'displays', 'showcase', 'showcases',
  'painting', 'paintings', 'drawing', 'drawings', 'sketch', 'sketches', 'sculpture', 'sculptures', 'statue', 'statues',
  'portrait', 'portraits', 'landscape', 'landscapes', 'seascape', 'seascapes', 'still', 'life', 'abstract', 'abstracts',
  'canvas', 'canvases', 'easel', 'easels', 'palette', 'palettes', 'brush', 'brushes', 'pigment', 'pigments',
  'charcoal', 'charcoals', 'pastel', 'pastels', 'watercolor', 'watercolors', 'acrylic', 'acrylics', 'gouache', 'gouaches',
  'mosaic', 'mosaics', 'fresco', 'frescoes', 'tapestry', 'tapestries', 'embroidery', 'embroideries', 'quilt', 'quilts',
  'weaving', 'weavings', 'knitting', 'knittings', 'crochet', 'crochets', 'sewing', 'sewings', 'stitching', 'stitchings',
  'pottery', 'potteries', 'ceramic', 'ceramics', 'porcelain', 'porcelains', 'earthenware', 'earthenwares', 'stoneware', 'stonewares',
  'glassblowing', 'glassblowings', 'metalwork', 'metalworks', 'woodwork', 'woodworks', 'leatherwork', 'leatherworks', 'jewelry', 'jewelries',
  'blacksmith', 'blacksmiths', 'goldsmith', 'goldsmiths', 'silversmith', 'silversmiths', 'coppersmith', 'coppersmiths', 'tinsmith', 'tinsmiths',
  'carpenter', 'carpenters', 'mason', 'masons', 'plumber', 'plumbers', 'electrician', 'electricians', 'mechanic', 'mechanics',
  'engineer', 'engineers', 'architect', 'architects', 'designer', 'designers', 'inventor', 'inventors', 'scientist', 'scientists',
  'explorer', 'explorers', 'adventurer', 'adventurers', 'traveler', 'travelers', 'wanderer', 'wanderers', 'nomad', 'nomads',
  'pilgrim', 'pilgrims', 'voyager', 'voyagers', 'navigator', 'navigators', 'cartographer', 'cartographers', 'surveyor', 'surveyors',
  'astronomer', 'astronomers', 'geologist', 'geologists', 'biologist', 'biologists', 'chemist', 'chemists', 'physicist', 'physicists',
  'mathematician', 'mathematicians', 'philosopher', 'philosophers', 'historian', 'historians', 'linguist', 'linguists', 'poet', 'poets',
  'novelist', 'novelists', 'playwright', 'playwrights', 'composer', 'composers', 'conductor', 'conductors', 'violinist', 'violinists',
  'pianist', 'pianists', 'cellist', 'cellists', 'flutist', 'flutists', 'guitarist', 'guitarists', 'drummer', 'drummers',
  'singer', 'singers', 'dancer', 'dancers', 'actor', 'actors', 'actress', 'actresses', 'director', 'directors',
  'producer', 'producers', 'editor', 'editors', 'publisher', 'publishers', 'printer', 'printers', 'binder', 'binders',
  'librarian', 'librarians', 'archivist', 'archivists', 'curator', 'curators', 'docent', 'docents', 'guide', 'guides',
  'teacher', 'teachers', 'professor', 'professors', 'tutor', 'tutors', 'mentor', 'mentors', 'coach', 'coaches',
  'student', 'students', 'pupil', 'pupils', 'scholar', 'scholars', 'graduate', 'graduates', 'alumnus', 'alumni',
  'seesaw', 'seesaws', 'plank', 'planks', 'fulcrum', 'fulcrums', 'balance', 'balances', 'weight', 'weights',
  'heavy', 'heavier', 'heaviest', 'light', 'lighter', 'lightest', 'tip', 'tips', 'tipped', 'tipping',
  'snap', 'snaps', 'snapped', 'snapping', 'break', 'breaks', 'broke', 'broken', 'breaking', 'breaker',
  'duel', 'duels', 'duelist', 'duelists', 'contest', 'contests', 'match', 'matches', 'round', 'rounds',
  'score', 'scores', 'scored', 'scoring', 'point', 'points', 'margin', 'margins', 'bonus', 'bonuses',
  'rack', 'racks', 'tile', 'tiles', 'letter', 'letters', 'word', 'words', 'wordplay', 'wordplays',
  'puzzle', 'puzzles', 'crossword', 'crosswords', 'anagram', 'anagrams', 'scrabble', 'scrabbles', 'lexicon', 'lexicons',
];

export const WORD_LIST = [...new Set([
  ...WORD_LIST_PART_ONE,
  ...WORD_LIST_PART_TWO,
  ...WORD_LIST_PART_THREE,
])].map((w) => w.toUpperCase());

export const WORD_SET = new Set(WORD_LIST);

export function isKnownWord(word) {
  return WORD_SET.has(word.toUpperCase());
}

export function seedWordsOfLength(minLength) {
  return WORD_LIST.filter((w) => w.length >= minLength && w.length <= 9);
}
