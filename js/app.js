/**
 * Copy My Emoji — Main Emoji Grid App
 * Works with js/translator.js for bilingual FR/EN support
 * Vanilla JS — No dependencies
 */
(function() {
  'use strict';

  // ============================================================
  // EMOJI DATABASE — 500+ emojis across 9 categories
  // ============================================================
  var EMOJIS = [
    // --- SMILEYS (80+) ---
    {char: '😀', name: 'grinning face', category: 'smileys'},
    {char: '😃', name: 'grinning face with big eyes', category: 'smileys'},
    {char: '😄', name: 'grinning face with smiling eyes', category: 'smileys'},
    {char: '😁', name: 'beaming face with smiling eyes', category: 'smileys'},
    {char: '😆', name: 'grinning squinting face', category: 'smileys'},
    {char: '😅', name: 'grinning face with sweat', category: 'smileys'},
    {char: '🤣', name: 'rolling on the floor laughing', category: 'smileys'},
    {char: '😂', name: 'face with tears of joy', category: 'smileys'},
    {char: '🙂', name: 'slightly smiling face', category: 'smileys'},
    {char: '🙃', name: 'upside-down face', category: 'smileys'},
    {char: '🫠', name: 'melting face', category: 'smileys'},
    {char: '😉', name: 'winking face', category: 'smileys'},
    {char: '😊', name: 'smiling face with smiling eyes', category: 'smileys'},
    {char: '😇', name: 'smiling face with halo', category: 'smileys'},
    {char: '🥰', name: 'smiling face with hearts', category: 'smileys'},
    {char: '😍', name: 'smiling face with heart-eyes', category: 'smileys'},
    {char: '🤩', name: 'star-struck', category: 'smileys'},
    {char: '😘', name: 'face blowing a kiss', category: 'smileys'},
    {char: '😗', name: 'kissing face', category: 'smileys'},
    {char: '😚', name: 'kissing face with closed eyes', category: 'smileys'},
    {char: '😋', name: 'face savoring food', category: 'smileys'},
    {char: '😛', name: 'face with tongue', category: 'smileys'},
    {char: '😜', name: 'winking face with tongue', category: 'smileys'},
    {char: '🤪', name: 'zany face', category: 'smileys'},
    {char: '😝', name: 'squinting face with tongue', category: 'smileys'},
    {char: '🤑', name: 'money-mouth face', category: 'smileys'},
    {char: '🤗', name: 'hugging face', category: 'smileys'},
    {char: '🤭', name: 'face with hand over mouth', category: 'smileys'},
    {char: '🫢', name: 'face with open eyes and hand over mouth', category: 'smileys'},
    {char: '🫣', name: 'face with peeking eye', category: 'smileys'},
    {char: '🤫', name: 'shushing face', category: 'smileys'},
    {char: '🤔', name: 'thinking face', category: 'smileys'},
    {char: '🫡', name: 'saluting face', category: 'smileys'},
    {char: '🤐', name: 'zipper-mouth face', category: 'smileys'},
    {char: '🤨', name: 'face with raised eyebrow', category: 'smileys'},
    {char: '😐', name: 'neutral face', category: 'smileys'},
    {char: '😑', name: 'expressionless face', category: 'smileys'},
    {char: '😶', name: 'face without mouth', category: 'smileys'},
    {char: '🫥', name: 'dotted line face', category: 'smileys'},
    {char: '😏', name: 'smirking face', category: 'smileys'},
    {char: '😒', name: 'unamused face', category: 'smileys'},
    {char: '🙄', name: 'face with rolling eyes', category: 'smileys'},
    {char: '😬', name: 'grimacing face', category: 'smileys'},
    {char: '😮‍💨', name: 'face exhaling', category: 'smileys'},
    {char: '🤥', name: 'lying face', category: 'smileys'},
    {char: '😌', name: 'relieved face', category: 'smileys'},
    {char: '😔', name: 'pensive face', category: 'smileys'},
    {char: '😪', name: 'sleepy face', category: 'smileys'},
    {char: '🤤', name: 'drooling face', category: 'smileys'},
    {char: '😴', name: 'sleeping face', category: 'smileys'},
    {char: '😷', name: 'face with medical mask', category: 'smileys'},
    {char: '🤒', name: 'face with thermometer', category: 'smileys'},
    {char: '🤕', name: 'face with head-bandage', category: 'smileys'},
    {char: '🤢', name: 'nauseated face', category: 'smileys'},
    {char: '🤮', name: 'face vomiting', category: 'smileys'},
    {char: '🤧', name: 'sneezing face', category: 'smileys'},
    {char: '🥵', name: 'hot face', category: 'smileys'},
    {char: '🥶', name: 'cold face', category: 'smileys'},
    {char: '🥴', name: 'woozy face', category: 'smileys'},
    {char: '😵', name: 'dizzy face', category: 'smileys'},
    {char: '🤯', name: 'exploding head', category: 'smileys'},
    {char: '🤠', name: 'cowboy hat face', category: 'smileys'},
    {char: '🥳', name: 'partying face', category: 'smileys'},
    {char: '🥸', name: 'disguised face', category: 'smileys'},
    {char: '😎', name: 'smiling face with sunglasses', category: 'smileys'},
    {char: '🤓', name: 'nerd face', category: 'smileys'},
    {char: '🧐', name: 'face with monocle', category: 'smileys'},
    {char: '😕', name: 'confused face', category: 'smileys'},
    {char: '🫤', name: 'face with diagonal mouth', category: 'smileys'},
    {char: '😟', name: 'worried face', category: 'smileys'},
    {char: '🙁', name: 'slightly frowning face', category: 'smileys'},
    {char: '😮', name: 'face with open mouth', category: 'smileys'},
    {char: '😯', name: 'hushed face', category: 'smileys'},
    {char: '😲', name: 'astonished face', category: 'smileys'},
    {char: '😳', name: 'flushed face', category: 'smileys'},
    {char: '🥺', name: 'pleading face', category: 'smileys'},
    {char: '😦', name: 'frowning face with open mouth', category: 'smileys'},
    {char: '😧', name: 'anguished face', category: 'smileys'},
    {char: '😨', name: 'fearful face', category: 'smileys'},
    {char: '😰', name: 'anxious face with sweat', category: 'smileys'},
    {char: '😥', name: 'sad but relieved face', category: 'smileys'},
    {char: '😢', name: 'crying face', category: 'smileys'},
    {char: '😭', name: 'loudly crying face', category: 'smileys'},
    {char: '😱', name: 'face screaming in fear', category: 'smileys'},
    {char: '😖', name: 'confounded face', category: 'smileys'},
    {char: '😣', name: 'persevering face', category: 'smileys'},
    {char: '😞', name: 'disappointed face', category: 'smileys'},
    {char: '😓', name: 'downcast face with sweat', category: 'smileys'},
    {char: '😩', name: 'weary face', category: 'smileys'},
    {char: '😫', name: 'tired face', category: 'smileys'},
    {char: '🥱', name: 'yawning face', category: 'smileys'},
    {char: '😤', name: 'face with steam from nose', category: 'smileys'},
    {char: '😡', name: 'pouting face', category: 'smileys'},
    {char: '😠', name: 'angry face', category: 'smileys'},
    {char: '🤬', name: 'face with symbols on mouth', category: 'smileys'},
    {char: '💀', name: 'skull', category: 'smileys'},
    {char: '☠️', name: 'skull and crossbones', category: 'smileys'},
    {char: '💩', name: 'pile of poo', category: 'smileys'},
    {char: '🤡', name: 'clown face', category: 'smileys'},
    {char: '👹', name: 'ogre', category: 'smileys'},
    {char: '👺', name: 'goblin', category: 'smileys'},
    {char: '👻', name: 'ghost', category: 'smileys'},
    {char: '👽', name: 'alien', category: 'smileys'},
    {char: '👾', name: 'alien monster', category: 'smileys'},
    {char: '🤖', name: 'robot', category: 'smileys'},
    {char: '😺', name: 'grinning cat', category: 'smileys'},
    {char: '😸', name: 'grinning cat with smiling eyes', category: 'smileys'},
    {char: '😹', name: 'cat with tears of joy', category: 'smileys'},
    {char: '😻', name: 'smiling cat with heart-eyes', category: 'smileys'},
    {char: '😼', name: 'cat with wry smile', category: 'smileys'},
    {char: '😽', name: 'kissing cat', category: 'smileys'},
    {char: '🙀', name: 'weary cat', category: 'smileys'},
    {char: '😿', name: 'crying cat', category: 'smileys'},
    {char: '😾', name: 'pouting cat', category: 'smileys'},

    // --- HEARTS (40+) ---
    {char: '❤️', name: 'red heart', category: 'hearts'},
    {char: '🧡', name: 'orange heart', category: 'hearts'},
    {char: '💛', name: 'yellow heart', category: 'hearts'},
    {char: '💚', name: 'green heart', category: 'hearts'},
    {char: '💙', name: 'blue heart', category: 'hearts'},
    {char: '💜', name: 'purple heart', category: 'hearts'},
    {char: '🖤', name: 'black heart', category: 'hearts'},
    {char: '🤍', name: 'white heart', category: 'hearts'},
    {char: '🤎', name: 'brown heart', category: 'hearts'},
    {char: '💕', name: 'two hearts', category: 'hearts'},
    {char: '💞', name: 'revolving hearts', category: 'hearts'},
    {char: '💓', name: 'beating heart', category: 'hearts'},
    {char: '💗', name: 'growing heart', category: 'hearts'},
    {char: '💖', name: 'sparkling heart', category: 'hearts'},
    {char: '💘', name: 'heart with arrow', category: 'hearts'},
    {char: '💝', name: 'heart with ribbon', category: 'hearts'},
    {char: '❤️‍🔥', name: 'heart on fire', category: 'hearts'},
    {char: '🩵', name: 'light blue heart', category: 'hearts'},
    {char: '🩶', name: 'grey heart', category: 'hearts'},
    {char: '🩷', name: 'pink heart', category: 'hearts'},
    {char: '💟', name: 'heart decoration', category: 'hearts'},
    {char: '❣️', name: 'heart exclamation', category: 'hearts'},
    {char: '💔', name: 'broken heart', category: 'hearts'},
    {char: '❤️‍🩹', name: 'mending heart', category: 'hearts'},
    {char: '💑', name: 'couple with heart', category: 'hearts'},
    {char: '💏', name: 'kiss', category: 'hearts'},
    {char: '💌', name: 'love letter', category: 'hearts'},
    {char: '💒', name: 'wedding', category: 'hearts'},
    {char: '👩‍❤️‍👨', name: 'couple with heart woman man', category: 'hearts'},
    {char: '👨‍❤️‍👨', name: 'couple with heart man man', category: 'hearts'},
    {char: '👩‍❤️‍👩', name: 'couple with heart woman woman', category: 'hearts'},
    {char: '💋', name: 'kiss mark', category: 'hearts'},
    {char: '💯', name: 'hundred points', category: 'hearts'},
    {char: '💢', name: 'anger symbol', category: 'hearts'},

    // --- ANIMALS (80+) ---
    {char: '🐵', name: 'monkey face', category: 'animals'},
    {char: '🐶', name: 'dog face', category: 'animals'},
    {char: '🐺', name: 'wolf', category: 'animals'},
    {char: '🐱', name: 'cat face', category: 'animals'},
    {char: '🦁', name: 'lion', category: 'animals'},
    {char: '🐯', name: 'tiger face', category: 'animals'},
    {char: '🦊', name: 'fox', category: 'animals'},
    {char: '🐻', name: 'bear', category: 'animals'},
    {char: '🐼', name: 'panda', category: 'animals'},
    {char: '🐨', name: 'koala', category: 'animals'},
    {char: '🐸', name: 'frog', category: 'animals'},
    {char: '🐒', name: 'monkey', category: 'animals'},
    {char: '🦍', name: 'gorilla', category: 'animals'},
    {char: '🦧', name: 'orangutan', category: 'animals'},
    {char: '🐔', name: 'chicken', category: 'animals'},
    {char: '🐧', name: 'penguin', category: 'animals'},
    {char: '🐦', name: 'bird', category: 'animals'},
    {char: '🐤', name: 'baby chick', category: 'animals'},
    {char: '🐣', name: 'hatching chick', category: 'animals'},
    {char: '🐥', name: 'front-facing baby chick', category: 'animals'},
    {char: '🦆', name: 'duck', category: 'animals'},
    {char: '🦅', name: 'eagle', category: 'animals'},
    {char: '🦉', name: 'owl', category: 'animals'},
    {char: '🦇', name: 'bat', category: 'animals'},
    {char: '🐗', name: 'boar', category: 'animals'},
    {char: '🐴', name: 'horse face', category: 'animals'},
    {char: '🦄', name: 'unicorn', category: 'animals'},
    {char: '🐝', name: 'honeybee', category: 'animals'},
    {char: '🐛', name: 'bug', category: 'animals'},
    {char: '🦋', name: 'butterfly', category: 'animals'},
    {char: '🐌', name: 'snail', category: 'animals'},
    {char: '🐞', name: 'lady beetle', category: 'animals'},
    {char: '🐜', name: 'ant', category: 'animals'},
    {char: '🦟', name: 'mosquito', category: 'animals'},
    {char: '🦗', name: 'cricket', category: 'animals'},
    {char: '🦂', name: 'scorpion', category: 'animals'},
    {char: '🐢', name: 'turtle', category: 'animals'},
    {char: '🐍', name: 'snake', category: 'animals'},
    {char: '🦎', name: 'lizard', category: 'animals'},
    {char: '🦖', name: 'T-Rex', category: 'animals'},
    {char: '🦕', name: 'sauropod', category: 'animals'},
    {char: '🐙', name: 'octopus', category: 'animals'},
    {char: '🦑', name: 'squid', category: 'animals'},
    {char: '🦐', name: 'shrimp', category: 'animals'},
    {char: '🦞', name: 'lobster', category: 'animals'},
    {char: '🦀', name: 'crab', category: 'animals'},
    {char: '🐡', name: 'blowfish', category: 'animals'},
    {char: '🐠', name: 'tropical fish', category: 'animals'},
    {char: '🐟', name: 'fish', category: 'animals'},
    {char: '🐬', name: 'dolphin', category: 'animals'},
    {char: '🐳', name: 'spouting whale', category: 'animals'},
    {char: '🦈', name: 'shark', category: 'animals'},
    {char: '🐊', name: 'crocodile', category: 'animals'},
    {char: '🐅', name: 'tiger', category: 'animals'},
    {char: '🐆', name: 'leopard', category: 'animals'},
    {char: '🦓', name: 'zebra', category: 'animals'},
    {char: '🦛', name: 'hippopotamus', category: 'animals'},
    {char: '🦏', name: 'rhinoceros', category: 'animals'},
    {char: '🐘', name: 'elephant', category: 'animals'},
    {char: '🦒', name: 'giraffe', category: 'animals'},
    {char: '🐪', name: 'camel', category: 'animals'},
    {char: '🐫', name: 'two-hump camel', category: 'animals'},
    {char: '🦘', name: 'kangaroo', category: 'animals'},
    {char: '🐃', name: 'water buffalo', category: 'animals'},
    {char: '🐂', name: 'ox', category: 'animals'},
    {char: '🐄', name: 'cow', category: 'animals'},
    {char: '🐎', name: 'horse', category: 'animals'},
    {char: '🐖', name: 'pig', category: 'animals'},
    {char: '🐏', name: 'ram', category: 'animals'},
    {char: '🐑', name: 'sheep', category: 'animals'},
    {char: '🦙', name: 'llama', category: 'animals'},
    {char: '🐐', name: 'goat', category: 'animals'},
    {char: '🦌', name: 'deer', category: 'animals'},
    {char: '🐕', name: 'dog', category: 'animals'},
    {char: '🐩', name: 'poodle', category: 'animals'},
    {char: '🦮', name: 'guide dog', category: 'animals'},
    {char: '🐕‍🦺', name: 'service dog', category: 'animals'},
    {char: '🐈', name: 'cat', category: 'animals'},
    {char: '🐓', name: 'rooster', category: 'animals'},
    {char: '🦃', name: 'turkey', category: 'animals'},
    {char: '🦚', name: 'peacock', category: 'animals'},
    {char: '🦜', name: 'parrot', category: 'animals'},
    {char: '🦢', name: 'swan', category: 'animals'},
    {char: '🦩', name: 'flamingo', category: 'animals'},
    {char: '🐇', name: 'rabbit', category: 'animals'},
    {char: '🦝', name: 'raccoon', category: 'animals'},
    {char: '🦨', name: 'skunk', category: 'animals'},
    {char: '🦡', name: 'badger', category: 'animals'},
    {char: '🦫', name: 'beaver', category: 'animals'},
    {char: '🦦', name: 'otter', category: 'animals'},
    {char: '🦥', name: 'sloth', category: 'animals'},
    {char: '🐁', name: 'mouse', category: 'animals'},
    {char: '🐀', name: 'rat', category: 'animals'},
    {char: '🐿️', name: 'chipmunk', category: 'animals'},
    {char: '🦔', name: 'hedgehog', category: 'animals'},
    {char: '🐾', name: 'paw prints', category: 'animals'},

    // --- FOOD (90+) ---
    {char: '🍏', name: 'green apple', category: 'food'},
    {char: '🍎', name: 'red apple', category: 'food'},
    {char: '🍐', name: 'pear', category: 'food'},
    {char: '🍊', name: 'tangerine', category: 'food'},
    {char: '🍋', name: 'lemon', category: 'food'},
    {char: '🍌', name: 'banana', category: 'food'},
    {char: '🍉', name: 'watermelon', category: 'food'},
    {char: '🍇', name: 'grapes', category: 'food'},
    {char: '🍓', name: 'strawberry', category: 'food'},
    {char: '🫐', name: 'blueberries', category: 'food'},
    {char: '🍈', name: 'melon', category: 'food'},
    {char: '🍒', name: 'cherries', category: 'food'},
    {char: '🍑', name: 'peach', category: 'food'},
    {char: '🥭', name: 'mango', category: 'food'},
    {char: '🍍', name: 'pineapple', category: 'food'},
    {char: '🥥', name: 'coconut', category: 'food'},
    {char: '🥝', name: 'kiwi', category: 'food'},
    {char: '🍅', name: 'tomato', category: 'food'},
    {char: '🍆', name: 'eggplant', category: 'food'},
    {char: '🥑', name: 'avocado', category: 'food'},
    {char: '🥦', name: 'broccoli', category: 'food'},
    {char: '🥬', name: 'leafy green', category: 'food'},
    {char: '🥒', name: 'cucumber', category: 'food'},
    {char: '🌶️', name: 'hot pepper', category: 'food'},
    {char: '🫑', name: 'bell pepper', category: 'food'},
    {char: '🌽', name: 'corn', category: 'food'},
    {char: '🥕', name: 'carrot', category: 'food'},
    {char: '🧄', name: 'garlic', category: 'food'},
    {char: '🧅', name: 'onion', category: 'food'},
    {char: '🥔', name: 'potato', category: 'food'},
    {char: '🍠', name: 'roasted sweet potato', category: 'food'},
    {char: '🫘', name: 'beans', category: 'food'},
    {char: '🥐', name: 'croissant', category: 'food'},
    {char: '🍞', name: 'bread', category: 'food'},
    {char: '🥖', name: 'baguette bread', category: 'food'},
    {char: '🥨', name: 'pretzel', category: 'food'},
    {char: '🧀', name: 'cheese wedge', category: 'food'},
    {char: '🥚', name: 'egg', category: 'food'},
    {char: '🍳', name: 'cooking', category: 'food'},
    {char: '🧈', name: 'butter', category: 'food'},
    {char: '🥞', name: 'pancakes', category: 'food'},
    {char: '🧇', name: 'waffle', category: 'food'},
    {char: '🥓', name: 'bacon', category: 'food'},
    {char: '🥩', name: 'cut of meat', category: 'food'},
    {char: '🍗', name: 'poultry leg', category: 'food'},
    {char: '🍖', name: 'meat on bone', category: 'food'},
    {char: '🦴', name: 'bone', category: 'food'},
    {char: '🌭', name: 'hot dog', category: 'food'},
    {char: '🍔', name: 'hamburger', category: 'food'},
    {char: '🍟', name: 'french fries', category: 'food'},
    {char: '🍕', name: 'pizza', category: 'food'},
    {char: '🫓', name: 'flatbread', category: 'food'},
    {char: '🥪', name: 'sandwich', category: 'food'},
    {char: '🥙', name: 'stuffed flatbread', category: 'food'},
    {char: '🧆', name: 'falafel', category: 'food'},
    {char: '🌮', name: 'taco', category: 'food'},
    {char: '🌯', name: 'burrito', category: 'food'},
    {char: '🫔', name: 'tamale', category: 'food'},
    {char: '🥗', name: 'salad', category: 'food'},
    {char: '🥘', name: 'shallow pan of food', category: 'food'},
    {char: '🫕', name: 'fondue', category: 'food'},
    {char: '🥫', name: 'canned food', category: 'food'},
    {char: '🍝', name: 'spaghetti', category: 'food'},
    {char: '🍜', name: 'steaming bowl', category: 'food'},
    {char: '🍲', name: 'pot of food', category: 'food'},
    {char: '🍛', name: 'curry rice', category: 'food'},
    {char: '🍣', name: 'sushi', category: 'food'},
    {char: '🍱', name: 'bento box', category: 'food'},
    {char: '🥟', name: 'dumpling', category: 'food'},
    {char: '🦪', name: 'oyster', category: 'food'},
    {char: '🍤', name: 'fried shrimp', category: 'food'},
    {char: '🍙', name: 'rice ball', category: 'food'},
    {char: '🍚', name: 'cooked rice', category: 'food'},
    {char: '🍘', name: 'rice cracker', category: 'food'},
    {char: '🍥', name: 'fish cake with swirl', category: 'food'},
    {char: '🥠', name: 'fortune cookie', category: 'food'},
    {char: '🥮', name: 'moon cake', category: 'food'},
    {char: '🍢', name: 'oden', category: 'food'},
    {char: '🍡', name: 'dango', category: 'food'},
    {char: '🍧', name: 'shaved ice', category: 'food'},
    {char: '🍨', name: 'ice cream', category: 'food'},
    {char: '🍦', name: 'soft ice cream', category: 'food'},
    {char: '🥧', name: 'pie', category: 'food'},
    {char: '🧁', name: 'cupcake', category: 'food'},
    {char: '🍰', name: 'shortcake', category: 'food'},
    {char: '🎂', name: 'birthday cake', category: 'food'},
    {char: '🍮', name: 'custard', category: 'food'},
    {char: '🍭', name: 'lollipop', category: 'food'},
    {char: '🍬', name: 'candy', category: 'food'},
    {char: '🍫', name: 'chocolate bar', category: 'food'},
    {char: '🍿', name: 'popcorn', category: 'food'},
    {char: '🍩', name: 'doughnut', category: 'food'},
    {char: '🍪', name: 'cookie', category: 'food'},
    {char: '🌰', name: 'chestnut', category: 'food'},
    {char: '🥜', name: 'peanuts', category: 'food'},
    {char: '🍯', name: 'honey pot', category: 'food'},
    {char: '🥛', name: 'glass of milk', category: 'food'},
    {char: '☕', name: 'hot beverage', category: 'food'},
    {char: '🫖', name: 'teapot', category: 'food'},
    {char: '🍵', name: 'teacup without handle', category: 'food'},
    {char: '🧃', name: 'beverage box', category: 'food'},
    {char: '🥤', name: 'cup with straw', category: 'food'},
    {char: '🧋', name: 'bubble tea', category: 'food'},
    {char: '🍶', name: 'sake', category: 'food'},
    {char: '🍺', name: 'beer mug', category: 'food'},
    {char: '🍻', name: 'clinking beer mugs', category: 'food'},
    {char: '🥂', name: 'clinking glasses', category: 'food'},
    {char: '🍷', name: 'wine glass', category: 'food'},
    {char: '🫗', name: 'pouring liquid', category: 'food'},
    {char: '🥃', name: 'tumbler glass', category: 'food'},
    {char: '🍸', name: 'cocktail glass', category: 'food'},
    {char: '🍹', name: 'tropical drink', category: 'food'},
    {char: '🧉', name: 'mate', category: 'food'},
    {char: '🍾', name: 'bottle with popping cork', category: 'food'},
    {char: '🧊', name: 'ice', category: 'food'},
    {char: '🥄', name: 'spoon', category: 'food'},
    {char: '🍴', name: 'fork and knife', category: 'food'},
    {char: '🔪', name: 'kitchen knife', category: 'food'},

    // --- ACTIVITIES (70+) ---
    {char: '⚽', name: 'soccer ball', category: 'activities'},
    {char: '🏀', name: 'basketball', category: 'activities'},
    {char: '🏈', name: 'american football', category: 'activities'},
    {char: '⚾', name: 'baseball', category: 'activities'},
    {char: '🥎', name: 'softball', category: 'activities'},
    {char: '🎾', name: 'tennis', category: 'activities'},
    {char: '🏐', name: 'volleyball', category: 'activities'},
    {char: '🏉', name: 'rugby football', category: 'activities'},
    {char: '🥏', name: 'flying disc', category: 'activities'},
    {char: '🎱', name: 'pool 8 ball', category: 'activities'},
    {char: '🪀', name: 'yo-yo', category: 'activities'},
    {char: '🏓', name: 'ping pong', category: 'activities'},
    {char: '🏸', name: 'badminton', category: 'activities'},
    {char: '🏒', name: 'ice hockey', category: 'activities'},
    {char: '🏑', name: 'field hockey', category: 'activities'},
    {char: '🥍', name: 'lacrosse', category: 'activities'},
    {char: '🏏', name: 'cricket game', category: 'activities'},
    {char: '🪃', name: 'boomerang', category: 'activities'},
    {char: '🥅', name: 'goal net', category: 'activities'},
    {char: '⛳', name: 'flag in hole', category: 'activities'},
    {char: '🪁', name: 'kite', category: 'activities'},
    {char: '🏹', name: 'bow and arrow', category: 'activities'},
    {char: '🎣', name: 'fishing pole', category: 'activities'},
    {char: '🤿', name: 'diving mask', category: 'activities'},
    {char: '🥊', name: 'boxing glove', category: 'activities'},
    {char: '🥋', name: 'martial arts uniform', category: 'activities'},
    {char: '🎽', name: 'running shirt', category: 'activities'},
    {char: '🛹', name: 'skateboard', category: 'activities'},
    {char: '🛼', name: 'roller skate', category: 'activities'},
    {char: '🛷', name: 'sled', category: 'activities'},
    {char: '⛸️', name: 'ice skate', category: 'activities'},
    {char: '🥌', name: 'curling stone', category: 'activities'},
    {char: '🎿', name: 'skis', category: 'activities'},
    {char: '⛷️', name: 'skier', category: 'activities'},
    {char: '🏂', name: 'snowboarder', category: 'activities'},
    {char: '🪂', name: 'parachute', category: 'activities'},
    {char: '🏋️', name: 'weight lifter', category: 'activities'},
    {char: '🤼', name: 'wrestlers', category: 'activities'},
    {char: '🤸', name: 'person cartwheeling', category: 'activities'},
    {char: '🤺', name: 'fencer', category: 'activities'},
    {char: '⛹️', name: 'person bouncing ball', category: 'activities'},
    {char: '🤾', name: 'handball', category: 'activities'},
    {char: '🏌️', name: 'golfer', category: 'activities'},
    {char: '🏇', name: 'horse racing', category: 'activities'},
    {char: '🧘', name: 'person in lotus position', category: 'activities'},
    {char: '🏄', name: 'surfer', category: 'activities'},
    {char: '🏊', name: 'swimmer', category: 'activities'},
    {char: '🤽', name: 'water polo', category: 'activities'},
    {char: '🚣', name: 'rowboat', category: 'activities'},
    {char: '🧗', name: 'climbing', category: 'activities'},
    {char: '🚵', name: 'mountain biker', category: 'activities'},
    {char: '🚴', name: 'bicyclist', category: 'activities'},
    {char: '🎪', name: 'circus tent', category: 'activities'},
    {char: '🎭', name: 'performing arts', category: 'activities'},
    {char: '🎨', name: 'artist palette', category: 'activities'},
    {char: '🎬', name: 'clapper board', category: 'activities'},
    {char: '🎤', name: 'microphone', category: 'activities'},
    {char: '🎧', name: 'headphone', category: 'activities'},
    {char: '🎼', name: 'musical score', category: 'activities'},
    {char: '🎹', name: 'musical keyboard', category: 'activities'},
    {char: '🥁', name: 'drum', category: 'activities'},
    {char: '🪘', name: 'long drum', category: 'activities'},
    {char: '🎷', name: 'saxophone', category: 'activities'},
    {char: '🎺', name: 'trumpet', category: 'activities'},
    {char: '🪗', name: 'accordion', category: 'activities'},
    {char: '🎸', name: 'guitar', category: 'activities'},
    {char: '🪕', name: 'banjo', category: 'activities'},
    {char: '🎻', name: 'violin', category: 'activities'},
    {char: '🎲', name: 'game die', category: 'activities'},
    {char: '♟️', name: 'chess pawn', category: 'activities'},
    {char: '🎯', name: 'direct hit', category: 'activities'},
    {char: '🎳', name: 'bowling', category: 'activities'},
    {char: '🎮', name: 'video game', category: 'activities'},
    {char: '🕹️', name: 'joystick', category: 'activities'},
    {char: '🎰', name: 'slot machine', category: 'activities'},
    {char: '🪩', name: 'disco ball', category: 'activities'},

    // --- TRAVEL (80+) ---
    {char: '🌍', name: 'globe showing Europe-Africa', category: 'travel'},
    {char: '🌎', name: 'globe showing Americas', category: 'travel'},
    {char: '🌏', name: 'globe showing Asia-Australia', category: 'travel'},
    {char: '🌐', name: 'globe with meridians', category: 'travel'},
    {char: '🪐', name: 'ringed planet', category: 'travel'},
    {char: '🌑', name: 'new moon', category: 'travel'},
    {char: '🌒', name: 'waxing crescent moon', category: 'travel'},
    {char: '🌓', name: 'first quarter moon', category: 'travel'},
    {char: '🌔', name: 'waxing gibbous moon', category: 'travel'},
    {char: '🌕', name: 'full moon', category: 'travel'},
    {char: '🌖', name: 'waning gibbous moon', category: 'travel'},
    {char: '🌗', name: 'last quarter moon', category: 'travel'},
    {char: '🌘', name: 'waning crescent moon', category: 'travel'},
    {char: '🌙', name: 'crescent moon', category: 'travel'},
    {char: '🌚', name: 'new moon face', category: 'travel'},
    {char: '🌛', name: 'first quarter moon face', category: 'travel'},
    {char: '🌜', name: 'last quarter moon face', category: 'travel'},
    {char: '☀️', name: 'sun', category: 'travel'},
    {char: '🌝', name: 'full moon face', category: 'travel'},
    {char: '🌞', name: 'sun with face', category: 'travel'},
    {char: '⭐', name: 'star', category: 'travel'},
    {char: '🌟', name: 'glowing star', category: 'travel'},
    {char: '🌠', name: 'shooting star', category: 'travel'},
    {char: '🌌', name: 'milky way', category: 'travel'},
    {char: '☁️', name: 'cloud', category: 'travel'},
    {char: '⛅', name: 'sun behind cloud', category: 'travel'},
    {char: '🌤️', name: 'sun behind small cloud', category: 'travel'},
    {char: '🌥️', name: 'sun behind large cloud', category: 'travel'},
    {char: '🌦️', name: 'sun behind rain cloud', category: 'travel'},
    {char: '🌧️', name: 'cloud with rain', category: 'travel'},
    {char: '⛈️', name: 'cloud with lightning and rain', category: 'travel'},
    {char: '🌩️', name: 'cloud with lightning', category: 'travel'},
    {char: '🌪️', name: 'tornado', category: 'travel'},
    {char: '🌫️', name: 'fog', category: 'travel'},
    {char: '🌊', name: 'water wave', category: 'travel'},
    {char: '💧', name: 'droplet', category: 'travel'},
    {char: '💦', name: 'sweat droplets', category: 'travel'},
    {char: '☔', name: 'umbrella with rain drops', category: 'travel'},
    {char: '⛄', name: 'snowman', category: 'travel'},
    {char: '🌨️', name: 'cloud with snow', category: 'travel'},
    {char: '❄️', name: 'snowflake', category: 'travel'},
    {char: '🏔️', name: 'snow-capped mountain', category: 'travel'},
    {char: '⛰️', name: 'mountain', category: 'travel'},
    {char: '🌋', name: 'volcano', category: 'travel'},
    {char: '🗻', name: 'mount fuji', category: 'travel'},
    {char: '🏕️', name: 'camping', category: 'travel'},
    {char: '🏖️', name: 'beach with umbrella', category: 'travel'},
    {char: '🏜️', name: 'desert', category: 'travel'},
    {char: '🏝️', name: 'desert island', category: 'travel'},
    {char: '🏞️', name: 'national park', category: 'travel'},
    {char: '🏟️', name: 'stadium', category: 'travel'},
    {char: '🏛️', name: 'classical building', category: 'travel'},
    {char: '🏗️', name: 'building construction', category: 'travel'},
    {char: '🕌', name: 'mosque', category: 'travel'},
    {char: '🕍', name: 'synagogue', category: 'travel'},
    {char: '⛩️', name: 'shinto shrine', category: 'travel'},
    {char: '🕋', name: 'kaaba', category: 'travel'},
    {char: '⛲', name: 'fountain', category: 'travel'},
    {char: '🌅', name: 'sunrise', category: 'travel'},
    {char: '🌄', name: 'sunrise over mountains', category: 'travel'},
    {char: '🌇', name: 'sunset', category: 'travel'},
    {char: '🌆', name: 'cityscape at dusk', category: 'travel'},
    {char: '🏙️', name: 'cityscape', category: 'travel'},
    {char: '🌃', name: 'night with stars', category: 'travel'},
    {char: '🌉', name: 'bridge at night', category: 'travel'},
    {char: '🎠', name: 'carousel horse', category: 'travel'},
    {char: '🎡', name: 'ferris wheel', category: 'travel'},
    {char: '🎢', name: 'roller coaster', category: 'travel'},
    {char: '🚂', name: 'locomotive', category: 'travel'},
    {char: '🚃', name: 'railway car', category: 'travel'},
    {char: '🚄', name: 'high-speed train', category: 'travel'},
    {char: '🚅', name: 'bullet train', category: 'travel'},
    {char: '🚆', name: 'train', category: 'travel'},
    {char: '🚇', name: 'metro', category: 'travel'},
    {char: '🚈', name: 'light rail', category: 'travel'},
    {char: '🚉', name: 'station', category: 'travel'},
    {char: '🚊', name: 'tram', category: 'travel'},
    {char: '🚝', name: 'monorail', category: 'travel'},
    {char: '🚞', name: 'mountain railway', category: 'travel'},
    {char: '🚋', name: 'tram car', category: 'travel'},
    {char: '🚌', name: 'bus', category: 'travel'},
    {char: '🚍', name: 'oncoming bus', category: 'travel'},
    {char: '🚎', name: 'trolleybus', category: 'travel'},
    {char: '🚐', name: 'minibus', category: 'travel'},
    {char: '🚑', name: 'ambulance', category: 'travel'},
    {char: '🚒', name: 'fire engine', category: 'travel'},
    {char: '🚓', name: 'police car', category: 'travel'},
    {char: '🚔', name: 'oncoming police car', category: 'travel'},
    {char: '🚕', name: 'taxi', category: 'travel'},
    {char: '🚖', name: 'oncoming taxi', category: 'travel'},
    {char: '🚗', name: 'automobile', category: 'travel'},
    {char: '🚘', name: 'oncoming automobile', category: 'travel'},
    {char: '🚙', name: 'sport utility vehicle', category: 'travel'},
    {char: '🚚', name: 'delivery truck', category: 'travel'},
    {char: '🚛', name: 'articulated lorry', category: 'travel'},
    {char: '🚜', name: 'tractor', category: 'travel'},
    {char: '🛴', name: 'kick scooter', category: 'travel'},
    {char: '🛵', name: 'motor scooter', category: 'travel'},
    {char: '🛺', name: 'auto rickshaw', category: 'travel'},
    {char: '🚲', name: 'bicycle', category: 'travel'},
    {char: '🛞', name: 'wheel', category: 'travel'},
    {char: '✈️', name: 'airplane', category: 'travel'},
    {char: '🛩️', name: 'small airplane', category: 'travel'},
    {char: '🛫', name: 'airplane departure', category: 'travel'},
    {char: '🛬', name: 'airplane arrival', category: 'travel'},
    {char: '💺', name: 'seat', category: 'travel'},
    {char: '🚁', name: 'helicopter', category: 'travel'},
    {char: '🚟', name: 'suspension railway', category: 'travel'},
    {char: '🚠', name: 'mountain cableway', category: 'travel'},
    {char: '🚡', name: 'aerial tramway', category: 'travel'},
    {char: '🛰️', name: 'satellite', category: 'travel'},
    {char: '🚀', name: 'rocket', category: 'travel'},
    {char: '🛸', name: 'flying saucer', category: 'travel'},

    // --- OBJECTS (80+) ---
    {char: '⌚', name: 'watch', category: 'objects'},
    {char: '📱', name: 'mobile phone', category: 'objects'},
    {char: '💻', name: 'laptop', category: 'objects'},
    {char: '⌨️', name: 'keyboard', category: 'objects'},
    {char: '🖥️', name: 'desktop computer', category: 'objects'},
    {char: '🖨️', name: 'printer', category: 'objects'},
    {char: '🖱️', name: 'computer mouse', category: 'objects'},
    {char: '🖲️', name: 'trackball', category: 'objects'},
    {char: '💽', name: 'computer disk', category: 'objects'},
    {char: '💾', name: 'floppy disk', category: 'objects'},
    {char: '💿', name: 'optical disk', category: 'objects'},
    {char: '📀', name: 'dvd', category: 'objects'},
    {char: '📼', name: 'videocassette', category: 'objects'},
    {char: '📷', name: 'camera', category: 'objects'},
    {char: '📸', name: 'camera with flash', category: 'objects'},
    {char: '📹', name: 'video camera', category: 'objects'},
    {char: '🎥', name: 'movie camera', category: 'objects'},
    {char: '📽️', name: 'film projector', category: 'objects'},
    {char: '🎞️', name: 'film frames', category: 'objects'},
    {char: '📞', name: 'telephone receiver', category: 'objects'},
    {char: '☎️', name: 'telephone', category: 'objects'},
    {char: '📟', name: 'pager', category: 'objects'},
    {char: '📠', name: 'fax machine', category: 'objects'},
    {char: '📺', name: 'television', category: 'objects'},
    {char: '📻', name: 'radio', category: 'objects'},
    {char: '🎙️', name: 'studio microphone', category: 'objects'},
    {char: '🎚️', name: 'level slider', category: 'objects'},
    {char: '🎛️', name: 'control knobs', category: 'objects'},
    {char: '🧭', name: 'compass', category: 'objects'},
    {char: '⏱️', name: 'stopwatch', category: 'objects'},
    {char: '⏲️', name: 'timer clock', category: 'objects'},
    {char: '⏰', name: 'alarm clock', category: 'objects'},
    {char: '🕰️', name: 'mantelpiece clock', category: 'objects'},
    {char: '⌛', name: 'hourglass done', category: 'objects'},
    {char: '📡', name: 'satellite antenna', category: 'objects'},
    {char: '🔋', name: 'battery', category: 'objects'},
    {char: '🔌', name: 'electric plug', category: 'objects'},
    {char: '💡', name: 'light bulb', category: 'objects'},
    {char: '🔦', name: 'flashlight', category: 'objects'},
    {char: '🕯️', name: 'candle', category: 'objects'},
    {char: '🪔', name: 'diya lamp', category: 'objects'},
    {char: '🧯', name: 'fire extinguisher', category: 'objects'},
    {char: '🗑️', name: 'wastebasket', category: 'objects'},
    {char: '🛢️', name: 'oil drum', category: 'objects'},
    {char: '💸', name: 'money with wings', category: 'objects'},
    {char: '💵', name: 'dollar banknote', category: 'objects'},
    {char: '💴', name: 'yen banknote', category: 'objects'},
    {char: '💶', name: 'euro banknote', category: 'objects'},
    {char: '💷', name: 'pound banknote', category: 'objects'},
    {char: '💰', name: 'money bag', category: 'objects'},
    {char: '💳', name: 'credit card', category: 'objects'},
    {char: '💎', name: 'gem stone', category: 'objects'},
    {char: '⚖️', name: 'balance scale', category: 'objects'},
    {char: '🪜', name: 'ladder', category: 'objects'},
    {char: '🧰', name: 'toolbox', category: 'objects'},
    {char: '🪛', name: 'screwdriver', category: 'objects'},
    {char: '🔧', name: 'wrench', category: 'objects'},
    {char: '🔨', name: 'hammer', category: 'objects'},
    {char: '⚒️', name: 'hammer and pick', category: 'objects'},
    {char: '🛠️', name: 'hammer and wrench', category: 'objects'},
    {char: '⛏️', name: 'pick', category: 'objects'},
    {char: '🪚', name: 'carpentry saw', category: 'objects'},
    {char: '🔩', name: 'nut and bolt', category: 'objects'},
    {char: '⚙️', name: 'gear', category: 'objects'},
    {char: '🪤', name: 'mouse trap', category: 'objects'},
    {char: '🧱', name: 'brick', category: 'objects'},
    {char: '⛓️', name: 'chains', category: 'objects'},
    {char: '🧲', name: 'magnet', category: 'objects'},
    {char: '🔫', name: 'water pistol', category: 'objects'},
    {char: '💣', name: 'bomb', category: 'objects'},
    {char: '🧨', name: 'firecracker', category: 'objects'},
    {char: '🪓', name: 'axe', category: 'objects'},
    {char: '🗡️', name: 'dagger', category: 'objects'},
    {char: '⚔️', name: 'crossed swords', category: 'objects'},
    {char: '🛡️', name: 'shield', category: 'objects'},
    {char: '🚬', name: 'cigarette', category: 'objects'},
    {char: '⚰️', name: 'coffin', category: 'objects'},
    {char: '🪦', name: 'headstone', category: 'objects'},
    {char: '⚱️', name: 'funeral urn', category: 'objects'},
    {char: '🏺', name: 'amphora', category: 'objects'},
    {char: '🔮', name: 'crystal ball', category: 'objects'},
    {char: '📿', name: 'prayer beads', category: 'objects'},
    {char: '🧿', name: 'nazar amulet', category: 'objects'},
    {char: '🪬', name: 'hamsa', category: 'objects'},
    {char: '💈', name: 'barber pole', category: 'objects'},
    {char: '⚗️', name: 'alembic', category: 'objects'},
    {char: '🔭', name: 'telescope', category: 'objects'},
    {char: '🔬', name: 'microscope', category: 'objects'},
    {char: '🕳️', name: 'hole', category: 'objects'},
    {char: '💊', name: 'pill', category: 'objects'},
    {char: '💉', name: 'syringe', category: 'objects'},
    {char: '🩸', name: 'drop of blood', category: 'objects'},
    {char: '🩹', name: 'adhesive bandage', category: 'objects'},
    {char: '🩺', name: 'stethoscope', category: 'objects'},
    {char: '🩻', name: 'x-ray', category: 'objects'},
    {char: '🌡️', name: 'thermometer', category: 'objects'},
    {char: '🧬', name: 'dna', category: 'objects'},
    {char: '🦠', name: 'microbe', category: 'objects'},
    {char: '🧫', name: 'petri dish', category: 'objects'},
    {char: '🧪', name: 'test tube', category: 'objects'},
    {char: '🌲', name: 'evergreen tree', category: 'objects'},
    {char: '🌳', name: 'deciduous tree', category: 'objects'},
    {char: '🌴', name: 'palm tree', category: 'objects'},
    {char: '🌵', name: 'cactus', category: 'objects'},
    {char: '🌾', name: 'sheaf of rice', category: 'objects'},
    {char: '🌿', name: 'herb', category: 'objects'},
    {char: '☘️', name: 'shamrock', category: 'objects'},
    {char: '🍀', name: 'four leaf clover', category: 'objects'},
    {char: '🍁', name: 'maple leaf', category: 'objects'},
    {char: '🍂', name: 'fallen leaf', category: 'objects'},
    {char: '🍃', name: 'leaf fluttering in wind', category: 'objects'},
    {char: '🪹', name: 'empty nest', category: 'objects'},
    {char: '🪺', name: 'nest with eggs', category: 'objects'},
    {char: '🍄', name: 'mushroom', category: 'objects'},
    {char: '🪨', name: 'rock', category: 'objects'},
    {char: '🪵', name: 'wood', category: 'objects'},

    // --- SYMBOLS (50+) ---
    {char: '❤️', name: 'red heart', category: 'symbols'},
    {char: '💔', name: 'broken heart', category: 'symbols'},
    {char: '☮️', name: 'peace symbol', category: 'symbols'},
    {char: '✝️', name: 'latin cross', category: 'symbols'},
    {char: '☪️', name: 'star and crescent', category: 'symbols'},
    {char: '🕉️', name: 'om', category: 'symbols'},
    {char: '☸️', name: 'wheel of dharma', category: 'symbols'},
    {char: '✡️', name: 'star of david', category: 'symbols'},
    {char: '🔯', name: 'dotted six-pointed star', category: 'symbols'},
    {char: '🕎', name: 'menorah', category: 'symbols'},
    {char: '☯️', name: 'yin yang', category: 'symbols'},
    {char: '☦️', name: 'orthodox cross', category: 'symbols'},
    {char: '🛐', name: 'place of worship', category: 'symbols'},
    {char: '⛎', name: 'ophiuchus', category: 'symbols'},
    {char: '♈', name: 'aries', category: 'symbols'},
    {char: '♉', name: 'taurus', category: 'symbols'},
    {char: '♊', name: 'gemini', category: 'symbols'},
    {char: '♋', name: 'cancer', category: 'symbols'},
    {char: '♌', name: 'leo', category: 'symbols'},
    {char: '♍', name: 'virgo', category: 'symbols'},
    {char: '♎', name: 'libra', category: 'symbols'},
    {char: '♏', name: 'scorpio', category: 'symbols'},
    {char: '♐', name: 'sagittarius', category: 'symbols'},
    {char: '♑', name: 'capricorn', category: 'symbols'},
    {char: '♒', name: 'aquarius', category: 'symbols'},
    {char: '♓', name: 'pisces', category: 'symbols'},
    {char: '🆔', name: 'ID button', category: 'symbols'},
    {char: '⚕️', name: 'medical symbol', category: 'symbols'},
    {char: '♿', name: 'wheelchair symbol', category: 'symbols'},
    {char: '🚹', name: 'men\'s room', category: 'symbols'},
    {char: '🚺', name: 'women\'s room', category: 'symbols'},
    {char: '🚻', name: 'restroom', category: 'symbols'},
    {char: '🚼', name: 'baby symbol', category: 'symbols'},
    {char: '🚾', name: 'water closet', category: 'symbols'},
    {char: '🛂', name: 'passport control', category: 'symbols'},
    {char: '🛃', name: 'customs', category: 'symbols'},
    {char: '🛄', name: 'baggage claim', category: 'symbols'},
    {char: '🛅', name: 'left luggage', category: 'symbols'},
    {char: '⚠️', name: 'warning', category: 'symbols'},
    {char: '🚸', name: 'children crossing', category: 'symbols'},
    {char: '⛔', name: 'no entry', category: 'symbols'},
    {char: '🚫', name: 'prohibited', category: 'symbols'},
    {char: '🚳', name: 'no bicycles', category: 'symbols'},
    {char: '🚭', name: 'no smoking', category: 'symbols'},
    {char: '🚯', name: 'no littering', category: 'symbols'},
    {char: '🚱', name: 'non-potable water', category: 'symbols'},
    {char: '🚷', name: 'no pedestrians', category: 'symbols'},
    {char: '📵', name: 'no mobile phones', category: 'symbols'},
    {char: '🔞', name: 'no one under eighteen', category: 'symbols'},
    {char: '☢️', name: 'radioactive', category: 'symbols'},
    {char: '☣️', name: 'biohazard', category: 'symbols'},
    {char: '⬆️', name: 'up arrow', category: 'symbols'},
    {char: '↗️', name: 'up-right arrow', category: 'symbols'},
    {char: '➡️', name: 'right arrow', category: 'symbols'},
    {char: '↘️', name: 'down-right arrow', category: 'symbols'},
    {char: '⬇️', name: 'down arrow', category: 'symbols'},
    {char: '↙️', name: 'down-left arrow', category: 'symbols'},
    {char: '⬅️', name: 'left arrow', category: 'symbols'},
    {char: '↖️', name: 'up-left arrow', category: 'symbols'},
    {char: '↕️', name: 'up-down arrow', category: 'symbols'},
    {char: '↔️', name: 'left-right arrow', category: 'symbols'},
    {char: '↩️', name: 'right arrow curving left', category: 'symbols'},
    {char: '↪️', name: 'left arrow curving right', category: 'symbols'},
    {char: '⤴️', name: 'right arrow curving up', category: 'symbols'},
    {char: '⤵️', name: 'right arrow curving down', category: 'symbols'},
    {char: '🔃', name: 'clockwise vertical arrows', category: 'symbols'},
    {char: '🔄', name: 'counterclockwise arrows button', category: 'symbols'},
    {char: '🔙', name: 'BACK arrow', category: 'symbols'},
    {char: '🔚', name: 'END arrow', category: 'symbols'},
    {char: '🔛', name: 'ON! arrow', category: 'symbols'},
    {char: '🔜', name: 'SOON arrow', category: 'symbols'},
    {char: '🔝', name: 'TOP arrow', category: 'symbols'},
    {char: '🔀', name: 'shuffle tracks button', category: 'symbols'},
    {char: '🔁', name: 'repeat button', category: 'symbols'},
    {char: '🔂', name: 'repeat single button', category: 'symbols'},
    {char: '▶️', name: 'play button', category: 'symbols'},
    {char: '⏩', name: 'fast-forward button', category: 'symbols'},
    {char: '⏭️', name: 'next track button', category: 'symbols'},
    {char: '⏯️', name: 'play or pause button', category: 'symbols'},
    {char: '◀️', name: 'reverse button', category: 'symbols'},
    {char: '⏪', name: 'fast reverse button', category: 'symbols'},
    {char: '⏮️', name: 'last track button', category: 'symbols'},
    {char: '🔼', name: 'upwards button', category: 'symbols'},
    {char: '⏫', name: 'fast up button', category: 'symbols'},
    {char: '🔽', name: 'downwards button', category: 'symbols'},
    {char: '⏬', name: 'fast down button', category: 'symbols'},
    {char: '⏸️', name: 'pause button', category: 'symbols'},
    {char: '⏹️', name: 'stop button', category: 'symbols'},
    {char: '⏺️', name: 'record button', category: 'symbols'},
    {char: '⏏️', name: 'eject button', category: 'symbols'},
    {char: '🎦', name: 'cinema', category: 'symbols'},
    {char: '🔅', name: 'dim button', category: 'symbols'},
    {char: '🔆', name: 'bright button', category: 'symbols'},
    {char: '📶', name: 'antenna bars', category: 'symbols'},
    {char: '📳', name: 'vibration mode', category: 'symbols'},
    {char: '📴', name: 'mobile phone off', category: 'symbols'},
    {char: '♾️', name: 'infinity', category: 'symbols'},

    // --- FLAGS (70+) ---
    {char: '🏳️', name: 'white flag', category: 'flags'},
    {char: '🏴', name: 'black flag', category: 'flags'},
    {char: '🏴‍☠️', name: 'pirate flag', category: 'flags'},
    {char: '🏁', name: 'chequered flag', category: 'flags'},
    {char: '🚩', name: 'triangular flag', category: 'flags'},
    {char: '🎌', name: 'crossed flags', category: 'flags'},
    {char: '🏳️‍🌈', name: 'rainbow flag', category: 'flags'},
    {char: '🏳️‍⚧️', name: 'transgender flag', category: 'flags'},
    {char: '🇺🇳', name: 'United Nations', category: 'flags'},
    {char: '🇦🇫', name: 'Afghanistan', category: 'flags'},
    {char: '🇦🇱', name: 'Albania', category: 'flags'},
    {char: '🇩🇿', name: 'Algeria', category: 'flags'},
    {char: '🇦🇩', name: 'Andorra', category: 'flags'},
    {char: '🇦🇴', name: 'Angola', category: 'flags'},
    {char: '🇦🇷', name: 'Argentina', category: 'flags'},
    {char: '🇦🇲', name: 'Armenia', category: 'flags'},
    {char: '🇦🇺', name: 'Australia', category: 'flags'},
    {char: '🇦🇹', name: 'Austria', category: 'flags'},
    {char: '🇦🇿', name: 'Azerbaijan', category: 'flags'},
    {char: '🇧🇸', name: 'Bahamas', category: 'flags'},
    {char: '🇧🇭', name: 'Bahrain', category: 'flags'},
    {char: '🇧🇩', name: 'Bangladesh', category: 'flags'},
    {char: '🇧🇾', name: 'Belarus', category: 'flags'},
    {char: '🇧🇪', name: 'Belgium', category: 'flags'},
    {char: '🇧🇿', name: 'Belize', category: 'flags'},
    {char: '🇧🇯', name: 'Benin', category: 'flags'},
    {char: '🇧🇹', name: 'Bhutan', category: 'flags'},
    {char: '🇧🇴', name: 'Bolivia', category: 'flags'},
    {char: '🇧🇦', name: 'Bosnia and Herzegovina', category: 'flags'},
    {char: '🇧🇼', name: 'Botswana', category: 'flags'},
    {char: '🇧🇷', name: 'Brazil', category: 'flags'},
    {char: '🇧🇳', name: 'Brunei', category: 'flags'},
    {char: '🇧🇬', name: 'Bulgaria', category: 'flags'},
    {char: '🇧🇫', name: 'Burkina Faso', category: 'flags'},
    {char: '🇧🇮', name: 'Burundi', category: 'flags'},
    {char: '🇰🇭', name: 'Cambodia', category: 'flags'},
    {char: '🇨🇲', name: 'Cameroon', category: 'flags'},
    {char: '🇨🇦', name: 'Canada', category: 'flags'},
    {char: '🇨🇻', name: 'Cape Verde', category: 'flags'},
    {char: '🇨🇫', name: 'Central African Republic', category: 'flags'},
    {char: '🇹🇩', name: 'Chad', category: 'flags'},
    {char: '🇨🇱', name: 'Chile', category: 'flags'},
    {char: '🇨🇳', name: 'China', category: 'flags'},
    {char: '🇨🇴', name: 'Colombia', category: 'flags'},
    {char: '🇰🇲', name: 'Comoros', category: 'flags'},
    {char: '🇨🇩', name: 'Congo DR', category: 'flags'},
    {char: '🇨🇬', name: 'Congo', category: 'flags'},
    {char: '🇨🇷', name: 'Costa Rica', category: 'flags'},
    {char: '🇭🇷', name: 'Croatia', category: 'flags'},
    {char: '🇨🇺', name: 'Cuba', category: 'flags'},
    {char: '🇨🇾', name: 'Cyprus', category: 'flags'},
    {char: '🇨🇿', name: 'Czechia', category: 'flags'},
    {char: '🇩🇰', name: 'Denmark', category: 'flags'},
    {char: '🇩🇯', name: 'Djibouti', category: 'flags'},
    {char: '🇩🇲', name: 'Dominica', category: 'flags'},
    {char: '🇩🇴', name: 'Dominican Republic', category: 'flags'},
    {char: '🇪🇨', name: 'Ecuador', category: 'flags'},
    {char: '🇪🇬', name: 'Egypt', category: 'flags'},
    {char: '🇸🇻', name: 'El Salvador', category: 'flags'},
    {char: '🇬🇶', name: 'Equatorial Guinea', category: 'flags'},
    {char: '🇪🇷', name: 'Eritrea', category: 'flags'},
    {char: '🇪🇪', name: 'Estonia', category: 'flags'},
    {char: '🇪🇹', name: 'Ethiopia', category: 'flags'},
    {char: '🇫🇯', name: 'Fiji', category: 'flags'},
    {char: '🇫🇮', name: 'Finland', category: 'flags'},
    {char: '🇫🇷', name: 'France', category: 'flags'},
    {char: '🇬🇦', name: 'Gabon', category: 'flags'},
    {char: '🇬🇲', name: 'Gambia', category: 'flags'},
    {char: '🇬🇪', name: 'Georgia', category: 'flags'},
    {char: '🇩🇪', name: 'Germany', category: 'flags'},
    {char: '🇬🇭', name: 'Ghana', category: 'flags'},
    {char: '🇬🇷', name: 'Greece', category: 'flags'},
    {char: '🇬🇹', name: 'Guatemala', category: 'flags'},
    {char: '🇬🇳', name: 'Guinea', category: 'flags'},
    {char: '🇬🇾', name: 'Guyana', category: 'flags'},
    {char: '🇭🇹', name: 'Haiti', category: 'flags'},
    {char: '🇭🇳', name: 'Honduras', category: 'flags'},
    {char: '🇭🇺', name: 'Hungary', category: 'flags'},
    {char: '🇮🇸', name: 'Iceland', category: 'flags'},
    {char: '🇮🇳', name: 'India', category: 'flags'},
    {char: '🇮🇩', name: 'Indonesia', category: 'flags'},
    {char: '🇮🇷', name: 'Iran', category: 'flags'},
    {char: '🇮🇶', name: 'Iraq', category: 'flags'},
    {char: '🇮🇪', name: 'Ireland', category: 'flags'},
    {char: '🇮🇱', name: 'Israel', category: 'flags'},
    {char: '🇮🇹', name: 'Italy', category: 'flags'},
    {char: '🇨🇮', name: 'Ivory Coast', category: 'flags'},
    {char: '🇯🇲', name: 'Jamaica', category: 'flags'},
    {char: '🇯🇵', name: 'Japan', category: 'flags'},
    {char: '🇯🇴', name: 'Jordan', category: 'flags'},
    {char: '🇰🇿', name: 'Kazakhstan', category: 'flags'},
    {char: '🇰🇪', name: 'Kenya', category: 'flags'},
    {char: '🇰🇮', name: 'Kiribati', category: 'flags'},
    {char: '🇰🇼', name: 'Kuwait', category: 'flags'},
    {char: '🇰🇬', name: 'Kyrgyzstan', category: 'flags'},
    {char: '🇱🇦', name: 'Laos', category: 'flags'},
    {char: '🇱🇻', name: 'Latvia', category: 'flags'},
    {char: '🇱🇧', name: 'Lebanon', category: 'flags'},
    {char: '🇱🇸', name: 'Lesotho', category: 'flags'},
    {char: '🇱🇷', name: 'Liberia', category: 'flags'},
    {char: '🇱🇾', name: 'Libya', category: 'flags'},
    {char: '🇱🇮', name: 'Liechtenstein', category: 'flags'},
    {char: '🇱🇹', name: 'Lithuania', category: 'flags'},
    {char: '🇱🇺', name: 'Luxembourg', category: 'flags'},
    {char: '🇲🇬', name: 'Madagascar', category: 'flags'},
    {char: '🇲🇼', name: 'Malawi', category: 'flags'},
    {char: '🇲🇾', name: 'Malaysia', category: 'flags'},
    {char: '🇲🇻', name: 'Maldives', category: 'flags'},
    {char: '🇲🇱', name: 'Mali', category: 'flags'},
    {char: '🇲🇹', name: 'Malta', category: 'flags'},
    {char: '🇲🇷', name: 'Mauritania', category: 'flags'},
    {char: '🇲🇺', name: 'Mauritius', category: 'flags'},
    {char: '🇲🇽', name: 'Mexico', category: 'flags'},
    {char: '🇫🇲', name: 'Micronesia', category: 'flags'},
    {char: '🇲🇩', name: 'Moldova', category: 'flags'},
    {char: '🇲🇨', name: 'Monaco', category: 'flags'},
    {char: '🇲🇳', name: 'Mongolia', category: 'flags'},
    {char: '🇲🇪', name: 'Montenegro', category: 'flags'},
    {char: '🇲🇦', name: 'Morocco', category: 'flags'},
    {char: '🇲🇿', name: 'Mozambique', category: 'flags'},
    {char: '🇲🇲', name: 'Myanmar', category: 'flags'},
    {char: '🇳🇦', name: 'Namibia', category: 'flags'},
    {char: '🇳🇵', name: 'Nepal', category: 'flags'},
    {char: '🇳🇱', name: 'Netherlands', category: 'flags'},
    {char: '🇳🇿', name: 'New Zealand', category: 'flags'},
    {char: '🇳🇮', name: 'Nicaragua', category: 'flags'},
    {char: '🇳🇪', name: 'Niger', category: 'flags'},
    {char: '🇳🇬', name: 'Nigeria', category: 'flags'},
    {char: '🇰🇵', name: 'North Korea', category: 'flags'},
    {char: '🇲🇰', name: 'North Macedonia', category: 'flags'},
    {char: '🇳🇴', name: 'Norway', category: 'flags'},
    {char: '🇴🇲', name: 'Oman', category: 'flags'},
    {char: '🇵🇰', name: 'Pakistan', category: 'flags'},
    {char: '🇵🇼', name: 'Palau', category: 'flags'},
    {char: '🇵🇸', name: 'Palestine', category: 'flags'},
    {char: '🇵🇦', name: 'Panama', category: 'flags'},
    {char: '🇵🇬', name: 'Papua New Guinea', category: 'flags'},
    {char: '🇵🇾', name: 'Paraguay', category: 'flags'},
    {char: '🇵🇪', name: 'Peru', category: 'flags'},
    {char: '🇵🇭', name: 'Philippines', category: 'flags'},
    {char: '🇵🇱', name: 'Poland', category: 'flags'},
    {char: '🇵🇹', name: 'Portugal', category: 'flags'},
    {char: '🇶🇦', name: 'Qatar', category: 'flags'},
    {char: '🇷🇴', name: 'Romania', category: 'flags'},
    {char: '🇷🇺', name: 'Russia', category: 'flags'},
    {char: '🇷🇼', name: 'Rwanda', category: 'flags'},
    {char: '🇸🇦', name: 'Saudi Arabia', category: 'flags'},
    {char: '🇸🇳', name: 'Senegal', category: 'flags'},
    {char: '🇷🇸', name: 'Serbia', category: 'flags'},
    {char: '🇸🇨', name: 'Seychelles', category: 'flags'},
    {char: '🇸🇱', name: 'Sierra Leone', category: 'flags'},
    {char: '🇸🇬', name: 'Singapore', category: 'flags'},
    {char: '🇸🇰', name: 'Slovakia', category: 'flags'},
    {char: '🇸🇮', name: 'Slovenia', category: 'flags'},
    {char: '🇸🇧', name: 'Solomon Islands', category: 'flags'},
    {char: '🇸🇴', name: 'Somalia', category: 'flags'},
    {char: '🇿🇦', name: 'South Africa', category: 'flags'},
    {char: '🇰🇷', name: 'South Korea', category: 'flags'},
    {char: '🇪🇸', name: 'Spain', category: 'flags'},
    {char: '🇱🇰', name: 'Sri Lanka', category: 'flags'},
    {char: '🇸🇩', name: 'Sudan', category: 'flags'},
    {char: '🇸🇷', name: 'Suriname', category: 'flags'},
    {char: '🇸🇪', name: 'Sweden', category: 'flags'},
    {char: '🇨🇭', name: 'Switzerland', category: 'flags'},
    {char: '🇸🇾', name: 'Syria', category: 'flags'},
    {char: '🇹🇼', name: 'Taiwan', category: 'flags'},
    {char: '🇹🇯', name: 'Tajikistan', category: 'flags'},
    {char: '🇹🇿', name: 'Tanzania', category: 'flags'},
    {char: '🇹🇭', name: 'Thailand', category: 'flags'},
    {char: '🇹🇱', name: 'Timor-Leste', category: 'flags'},
    {char: '🇹🇬', name: 'Togo', category: 'flags'},
    {char: '🇹🇴', name: 'Tonga', category: 'flags'},
    {char: '🇹🇳', name: 'Tunisia', category: 'flags'},
    {char: '🇹🇷', name: 'Turkey', category: 'flags'},
    {char: '🇹🇲', name: 'Turkmenistan', category: 'flags'},
    {char: '🇹🇻', name: 'Tuvalu', category: 'flags'},
    {char: '🇺🇬', name: 'Uganda', category: 'flags'},
    {char: '🇺🇦', name: 'Ukraine', category: 'flags'},
    {char: '🇦🇪', name: 'United Arab Emirates', category: 'flags'},
    {char: '🇬🇧', name: 'United Kingdom', category: 'flags'},
    {char: '🇺🇸', name: 'United States', category: 'flags'},
    {char: '🇺🇾', name: 'Uruguay', category: 'flags'},
    {char: '🇺🇿', name: 'Uzbekistan', category: 'flags'},
    {char: '🇻🇺', name: 'Vanuatu', category: 'flags'},
    {char: '🇻🇦', name: 'Vatican City', category: 'flags'},
    {char: '🇻🇪', name: 'Venezuela', category: 'flags'},
    {char: '🇻🇳', name: 'Vietnam', category: 'flags'},
    {char: '🇾🇪', name: 'Yemen', category: 'flags'},
    {char: '🇿🇲', name: 'Zambia', category: 'flags'},
    {char: '🇿🇼', name: 'Zimbabwe', category: 'flags'}
  ];

  // ============================================================
  // APP STATE
  // ============================================================
  var state = {
    category: 'all',
    search: '',
    filtered: []
  };

  var gridEl = document.getElementById('emojiGrid');
  var searchEl = document.getElementById('emojiSearch');
  var countEl = document.getElementById('emojiCount');
  var toastEl = document.getElementById('copyToast');
  var categoryTabsEl = document.getElementById('categoryTabs');

  var CATEGORIES = [
    { key: 'all', i18n: 'all' },
    { key: 'smileys', i18n: 'category-smileys' },
    { key: 'hearts', i18n: 'category-hearts' },
    { key: 'animals', i18n: 'category-animals' },
    { key: 'food', i18n: 'category-food' },
    { key: 'activities', i18n: 'category-activities' },
    { key: 'travel', i18n: 'category-travel' },
    { key: 'objects', i18n: 'category-objects' },
    { key: 'symbols', i18n: 'category-symbols' },
    { key: 'flags', i18n: 'category-flags' }
  ];

  // ============================================================
  // CORE FUNCTIONS
  // ============================================================

  function filterEmojis() {
    var query = state.search.toLowerCase().trim();
    state.filtered = EMOJIS.filter(function(e) {
      // Category filter
      if (state.category !== 'all' && e.category !== state.category) {
        return false;
      }
      // Search filter
      if (query && e.name.indexOf(query) === -1) {
        return false;
      }
      return true;
    });
  }

  function renderGrid() {
    filterEmojis();
    if (!gridEl) return;

    var html = '';
    state.filtered.forEach(function(e) {
      html += '<button class="emoji-btn" data-emoji="' + escapeAttr(e.char) + '" title="' + escapeAttr(e.name) + '">' +
        e.char +
        '</button>';
    });

    if (state.filtered.length === 0) {
      html = '<div class="no-results" data-i18n="no-results">' + getText('no-results') + '</div>';
    }

    gridEl.innerHTML = html;
    updateCount();

    // Re-apply translations for any data-i18n elements in the grid
    if (window.emojiLang && window.emojiLang.t) {
      // The no-results div uses data-i18n
      document.querySelectorAll('#emojiGrid [data-i18n]').forEach(function(el) {
        var key = el.getAttribute('data-i18n');
        el.textContent = window.emojiLang.t(key);
      });
    }
  }

  function renderCategories() {
    if (!categoryTabsEl) return;

    // Count emojis per category
    var counts = {};
    EMOJIS.forEach(function(e) {
      counts[e.category] = (counts[e.category] || 0) + 1;
    });
    counts['all'] = EMOJIS.length;

    var html = '';
    CATEGORIES.forEach(function(cat) {
      var active = state.category === cat.key ? ' active' : '';
      var count = counts[cat.key] || 0;
      html += '<button class="cat-tab' + active + '" data-category="' + cat.key + '">' +
        getText(cat.i18n) + ' (' + count + ')' +
        '</button>';
    });
    categoryTabsEl.innerHTML = html;
  }

  function updateCount() {
    if (!countEl) return;
    var lang = window.emojiLang || {};
    if (lang.tFormatted) {
      countEl.textContent = lang.tFormatted('emoji-count', { count: state.filtered.length });
    } else {
      countEl.textContent = 'Showing ' + state.filtered.length + ' emojis';
    }
    // Expose for translator.js to update
    window.emojiApp = window.emojiApp || {};
    window.emojiApp.filteredCount = state.filtered.length;
  }

  function getText(key) {
    if (window.emojiLang && window.emojiLang.t) {
      return window.emojiLang.t(key);
    }
    return key;
  }

  function escapeAttr(str) {
    return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ============================================================
  // CLIPBOARD
  // ============================================================

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function() {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
    showToast(text);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch(e) {}
    document.body.removeChild(ta);
  }

  function showToast(char) {
    if (!toastEl) return;
    toastEl.textContent = getText('copied');
    toastEl.classList.add('visible');
    clearTimeout(toastEl._timeout);
    toastEl._timeout = setTimeout(function() {
      toastEl.classList.remove('visible');
    }, 1200);
  }

  // ============================================================
  // EVENT HANDLERS
  // ============================================================

  // Search input
  if (searchEl) {
    searchEl.addEventListener('input', function() {
      state.search = searchEl.value;
      renderGrid();
    });
  }

  // Category tabs (event delegation)
  if (categoryTabsEl) {
    categoryTabsEl.addEventListener('click', function(e) {
      var btn = e.target.closest('.cat-tab');
      if (!btn) return;
      var cat = btn.getAttribute('data-category');
      if (!cat) return;
      state.category = cat;
      // Update active state on tabs
      categoryTabsEl.querySelectorAll('.cat-tab').forEach(function(tab) {
        tab.classList.remove('active');
      });
      btn.classList.add('active');
      renderGrid();
    });
  }

  // Grid click (event delegation)
  if (gridEl) {
    gridEl.addEventListener('click', function(e) {
      var btn = e.target.closest('.emoji-btn');
      if (!btn) return;
      var emoji = btn.getAttribute('data-emoji');
      if (!emoji) return;
      copyToClipboard(emoji);
      // Animation feedback
      btn.classList.remove('copied-anim');
      void btn.offsetWidth;
      btn.classList.add('copied-anim');
    });
  }

  // ============================================================
  // LANGUAGE CHANGE HANDLER
  // ============================================================

  document.addEventListener('langChanged', function() {
    renderCategories();
    renderGrid();
  });

  // ============================================================
  // INIT
  // ============================================================

  function init() {
    renderCategories();
    renderGrid();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose app state for translator.js
  window.emojiApp = window.emojiApp || {};
  window.emojiApp.filteredCount = state.filtered.length;
  window.emojiApp.renderGrid = renderGrid;
  window.emojiApp.state = state;

})();