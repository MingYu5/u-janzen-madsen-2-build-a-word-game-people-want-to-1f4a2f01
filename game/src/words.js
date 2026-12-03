// The word list for Skeleton Chain: everyday English words, each with a short
// category hint. Every word is 4 to 8 letters long and starts with a consonant,
// so the chain rule (next word starts with the last consonant of the word just
// solved) almost always has a word to pick from.
export const WORDS = [
  // B
  { w: 'BRAVE', c: 'courage' }, { w: 'BRIDGE', c: 'structure' }, { w: 'BASKET', c: 'container' },
  { w: 'BREEZE', c: 'weather' }, { w: 'BUTTON', c: 'clothing' }, { w: 'BUBBLE', c: 'fun' },
  { w: 'BANANA', c: 'fruit' }, { w: 'BOTTLE', c: 'container' }, { w: 'BLANKET', c: 'bedding' },
  { w: 'BROWN', c: 'colour' },
  // C
  { w: 'CASTLE', c: 'building' }, { w: 'CANDLE', c: 'light' }, { w: 'CAMERA', c: 'device' },
  { w: 'CIRCLE', c: 'shape' }, { w: 'COFFEE', c: 'drink' }, { w: 'COOKIE', c: 'food' },
  { w: 'COPPER', c: 'metal' }, { w: 'COTTON', c: 'fabric' }, { w: 'CRYSTAL', c: 'stone' },
  { w: 'CLOUD', c: 'weather' },
  // D
  { w: 'DRAGON', c: 'myth' }, { w: 'DESERT', c: 'place' }, { w: 'DOLPHIN', c: 'animal' },
  { w: 'DIAMOND', c: 'stone' }, { w: 'DANGER', c: 'feeling' }, { w: 'DINNER', c: 'food' },
  { w: 'DOCTOR', c: 'person' }, { w: 'DONKEY', c: 'animal' },
  // F
  { w: 'FOREST', c: 'nature' }, { w: 'FALCON', c: 'bird' }, { w: 'FLOWER', c: 'plant' },
  { w: 'FABLE', c: 'story' }, { w: 'FERRY', c: 'boat' }, { w: 'FEATHER', c: 'bird' },
  { w: 'FLAME', c: 'fire' }, { w: 'FROST', c: 'weather' },
  // G
  { w: 'GARDEN', c: 'nature' }, { w: 'GUITAR', c: 'music' }, { w: 'GALAXY', c: 'space' },
  { w: 'GINGER', c: 'spice' }, { w: 'GRAPES', c: 'fruit' }, { w: 'GHOST', c: 'myth' },
  { w: 'GLACIER', c: 'nature' }, { w: 'GIRAFFE', c: 'animal' },
  // H
  { w: 'HARBOR', c: 'place' }, { w: 'HAMMER', c: 'tool' }, { w: 'HONEY', c: 'food' },
  { w: 'HORIZON', c: 'nature' }, { w: 'HUNTER', c: 'person' }, { w: 'HELMET', c: 'clothing' },
  { w: 'HORSE', c: 'animal' }, { w: 'HOLIDAY', c: 'time' },
  // J
  { w: 'JUNGLE', c: 'nature' }, { w: 'JACKET', c: 'clothing' }, { w: 'JELLY', c: 'food' },
  { w: 'JEWEL', c: 'stone' }, { w: 'JOURNEY', c: 'travel' }, { w: 'JOKER', c: 'cards' },
  { w: 'JIGSAW', c: 'puzzle' },
  // K
  { w: 'KITTEN', c: 'animal' }, { w: 'KETTLE', c: 'kitchen' }, { w: 'KINGDOM', c: 'place' },
  { w: 'KITE', c: 'toy' }, { w: 'KOALA', c: 'animal' }, { w: 'KITCHEN', c: 'room' },
  { w: 'KNIGHT', c: 'person' },
  // L
  { w: 'LADDER', c: 'tool' }, { w: 'LANTERN', c: 'light' }, { w: 'LAPTOP', c: 'device' },
  { w: 'LEMON', c: 'fruit' }, { w: 'LETTER', c: 'mail' }, { w: 'LION', c: 'animal' },
  { w: 'LIZARD', c: 'animal' }, { w: 'LAGOON', c: 'nature' }, { w: 'LAVA', c: 'nature' },
  // M
  { w: 'MAGNET', c: 'science' }, { w: 'MARBLE', c: 'stone' }, { w: 'MARKET', c: 'place' },
  { w: 'MEADOW', c: 'nature' }, { w: 'MELON', c: 'fruit' }, { w: 'MIRROR', c: 'object' },
  { w: 'MONKEY', c: 'animal' }, { w: 'MOON', c: 'space' }, { w: 'MOUNTAIN', c: 'nature' },
  { w: 'MUSEUM', c: 'place' }, { w: 'MUSIC', c: 'sound' }, { w: 'MYSTERY', c: 'story' },
  // N
  { w: 'NEEDLE', c: 'tool' }, { w: 'NEST', c: 'animal home' }, { w: 'NIGHT', c: 'time' },
  { w: 'NOODLE', c: 'food' }, { w: 'NORTH', c: 'direction' }, { w: 'NOTEBOOK', c: 'school' },
  // P
  { w: 'PALACE', c: 'building' }, { w: 'PANDA', c: 'animal' }, { w: 'PAPER', c: 'school' },
  { w: 'PARROT', c: 'bird' }, { w: 'PEACH', c: 'fruit' }, { w: 'PENCIL', c: 'school' },
  { w: 'PENGUIN', c: 'bird' }, { w: 'PIANO', c: 'music' }, { w: 'PIRATE', c: 'person' },
  { w: 'PLANET', c: 'space' }, { w: 'POPCORN', c: 'food' }, { w: 'PUZZLE', c: 'game' },
  { w: 'PYTHON', c: 'animal' },
  // Q
  { w: 'QUEEN', c: 'person' }, { w: 'QUEST', c: 'adventure' }, { w: 'QUILT', c: 'bedding' },
  { w: 'QUIVER', c: 'archery' },
  // R
  { w: 'RABBIT', c: 'animal' }, { w: 'RAINBOW', c: 'weather' }, { w: 'RIVER', c: 'nature' },
  { w: 'ROBOT', c: 'machine' }, { w: 'ROCKET', c: 'space' }, { w: 'ROSE', c: 'flower' },
  { w: 'RUBY', c: 'stone' }, { w: 'RULER', c: 'school' },
  // S
  { w: 'SADDLE', c: 'riding' }, { w: 'SAILOR', c: 'person' }, { w: 'SALMON', c: 'fish' },
  { w: 'SANDWICH', c: 'food' }, { w: 'SCHOOL', c: 'place' }, { w: 'SCISSORS', c: 'tool' },
  { w: 'SECRET', c: 'mystery' }, { w: 'SHADOW', c: 'light' }, { w: 'SILVER', c: 'metal' },
  { w: 'SNAKE', c: 'animal' }, { w: 'SPIDER', c: 'animal' }, { w: 'SPRING', c: 'season' },
  { w: 'STONE', c: 'nature' }, { w: 'STORM', c: 'weather' }, { w: 'SUNSET', c: 'nature' },
  { w: 'SWORD', c: 'weapon' },
  // T
  { w: 'TABLE', c: 'furniture' }, { w: 'TEMPLE', c: 'building' }, { w: 'TIGER', c: 'animal' },
  { w: 'TOAST', c: 'food' }, { w: 'TOMATO', c: 'food' }, { w: 'TOWER', c: 'building' },
  { w: 'TREASURE', c: 'riches' }, { w: 'TROPHY', c: 'prize' }, { w: 'TURTLE', c: 'animal' },
  { w: 'TWILIGHT', c: 'time' },
  // V
  { w: 'VALLEY', c: 'nature' }, { w: 'VANILLA', c: 'flavour' }, { w: 'VELVET', c: 'fabric' },
  { w: 'VIOLIN', c: 'music' }, { w: 'VOLCANO', c: 'nature' }, { w: 'VOYAGE', c: 'travel' },
  // W
  { w: 'WALNUT', c: 'food' }, { w: 'WATER', c: 'nature' }, { w: 'WHALE', c: 'animal' },
  { w: 'WHEAT', c: 'plant' }, { w: 'WINDOW', c: 'house' }, { w: 'WINTER', c: 'season' },
  { w: 'WIZARD', c: 'myth' }, { w: 'WOLF', c: 'animal' }, { w: 'WONDER', c: 'feeling' },
  // Z
  { w: 'ZEBRA', c: 'animal' }, { w: 'ZIPPER', c: 'clothing' },
];

/** The consonants of a word, in order: the "bones" the player sees. */
export function skeletonOf(word) {
  return [...word].filter((ch) => !'AEIOU'.includes(ch));
}

/** The last consonant of a word: the link the next word's bones must start with. */
export function lastConsonant(word) {
  const bones = skeletonOf(word);
  return bones.length > 0 ? bones[bones.length - 1] : null;
}

/** Words whose first consonant is `letter`, never used before in this game. */
export function chainCandidates(letter, used) {
  return WORDS.filter((entry) => !used.has(entry.w) && skeletonOf(entry.w)[0] === letter);
}
