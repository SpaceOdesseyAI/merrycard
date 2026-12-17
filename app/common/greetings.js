// Local greeting library — the always-available fallback. When
// AI_GREETING_ENDPOINT is configured, ai.js can fetch a generated line;
// any failure silently falls back to this library.
// 120 greetings in 8 categories, merged from
// merrycard-store/greetings-en.json (Gemini-generated).
export const GREETINGS = {
  family: [
    "Wishing our wonderful family a Christmas filled with endless joy and warm hugs.",
    "May the magic of the holidays bring our entire family closer together this year.",
    "Sending warmest holiday wishes to the people who always feel like home.",
    "Family is the greatest gift of all during this beautiful holiday season.",
    "May your Christmas sparkle with moments of love, laughter, and lasting family memories.",
    "Grateful for every holiday tradition we share and the love that binds us.",
    "Wishing everyone in our family a peaceful holiday season and a joyful New Year.",
    "The best part of Christmas is getting to spend it with all of you.",
    "May our home be blessed with warmth, happiness, and peace this holiday season.",
    "Sending so much love to the best family anyone could ever ask for.",
    "May your heart be light and your home be bright this wonderful holiday season.",
    "Cherishing all the wonderful memories we have created together throughout this past year.",
    "Wishing you a holiday season wrapped in love and tied with joyful family moments.",
    "There is no place I would rather be for the holidays than right here.",
    "May the warmth of family fill your heart with joy this festive season.",
    "Here is to another wonderful year of shared laughter and cherished family traditions.",
    "Wishing you a magical Christmas filled with everything that brings a smile to your face.",
    "May your holiday season be overflowing with peace, love, and plenty of happy family moments.",
    "Sending heartfelt holiday wishes to the roots of our tree and the heart of our home.",
    "May the spirit of Christmas fill every corner of your home with endless happiness today.",
    "Thank you for making every holiday season so incredibly special and bright.",
    "Wishing our amazing family a season of reflection, gratitude, and boundless joy.",
    "May your Christmas morning be filled with warmth, wonder, and wonderful family company.",
    "Sending boundless love and festive cheer to my wonderful family near and far.",
    "May this holiday season bring our family closer and strengthen our unbreakable bonds."
  ],
  friends: [
    "Wishing my dearest friend a Christmas season filled with fun, laughter, and great cheer.",
    "Friends like you make the holiday season so much brighter and more wonderful.",
    "Sending warm holiday wishes and lots of love to an amazing friend.",
    "May your Christmas be merry and your New Year be full of exciting adventures.",
    "So grateful for your friendship and all the wonderful memories we share all year.",
    "Wishing you a festive season packed with good times, great drinks, and wonderful company.",
    "May the holiday spirit shine brightly in your heart today and throughout the year.",
    "Cheers to another year of friendship and making incredible memories together over the holidays.",
    "Sending you massive holiday hugs and wishing you a truly fantastic Christmas celebration.",
    "May your stocking be full of treats and your heart be full of joy.",
    "Hoping your holiday season is filled with everything that makes you smile and laugh.",
    "To a wonderful friend, wishing you peace, joy, and prosperity this festive season.",
    "May your holiday days be merry and bright, and your new year be wonderful.",
    "Thank you for being such an incredible friend through all the seasons of life.",
    "Wishing you a relaxed and joyful holiday season surrounded by the people you love.",
    "May your Christmas sparkle with fun moments and your new year shine with promise.",
    "Sending cheerful holiday vibes straight across the miles to my favorite person.",
    "May you receive all the happiness and success you deserve during this festive season.",
    "Cheers to good friends, warm fires, and unforgettable holiday memories together.",
    "Wishing you a cozy Christmas and a brilliant start to the upcoming new year.",
    "May your holiday season bring plenty of relaxation, joy, and wonderful moments with friends.",
    "Sending festive wishes to a friend who always knows how to brighten my day.",
    "May your Christmas be filled with good cheer and your new year with dreams.",
    "Here is to celebrating our friendship and enjoying every single moment of this holiday season.",
    "Wishing you a wonderful holiday season filled with laughter, love, and plenty of treats."
  ],
  couple: [
    "Every holiday season is brighter because I get to spend it by your side.",
    "Wishing my amazing partner a Christmas filled with as much joy as you bring me.",
    "Holding you close this holiday season and wishing us a lifetime of love together.",
    "May our first of many magical Christmases together be filled with romance and warmth.",
    "You are my favorite gift to unwrap every single day of the year.",
    "Sharing this cozy winter season with you makes my heart completely full and happy.",
    "Wishing the love of my life a peaceful, joyous, and wonderfully romantic Christmas.",
    "May the magic of the holidays bring us even closer together in the coming year.",
    "Cozy nights, warm fires, and your hand in mine are all I need this Christmas.",
    "Thank you for filling my world with love and laughter this holiday season.",
    "Wishing my wonderful partner a joyful Christmas and a romantic start to the new year.",
    "Sharing holiday traditions with you is the absolute best part of the winter season.",
    "May our love shine brighter than the Christmas tree lights this entire holiday season.",
    "You make every ordinary day feel like a magical holiday celebration full of love.",
    "Here is to making sweet holiday memories together and loving you more each day."
  ],
  kids: [
    "May Santa bring you all the wonderful toys and treats you have dreamed of.",
    "Wishing you a magical Christmas morning filled with exciting surprises and lots of fun.",
    "Hope your stockings are stuffed to the brim with your absolute favorite sweet treats.",
    "May your Christmas be full of wonder, joy, and gigantic boxes to open.",
    "Sending you huge holiday hugs and hoping Santa visits your house very soon.",
    "Have a wonderful Christmas filled with epic snowmen, hot cocoa, and presents.",
    "May your holiday break be packed with incredible adventures and joyful playtime moments.",
    "Wishing a very merry Christmas to one of the coolest kids in the world.",
    "May all your Christmas wishes come true and your New Year be super fun.",
    "Time for cookies, presents, and holiday cheer. Have an awesome Christmas day.",
    "Wishing you tons of fun opening your presents and playing with new toys.",
    "May your holiday season be packed with laughter, games, and wonderful magical moments.",
    "Hope Santa brings you everything on your list and leaves lots of tasty treats.",
    "Sending you magical holiday wishes for a fun-filled Christmas and a happy new year.",
    "May your days be merry, your cookies be sweet, and your presents be awesome."
  ],
  funny: [
    "May your calories not count this holiday season and your stretchy pants fit well.",
    "I wrapped your present in pure love because I completely forgot to buy anything.",
    "Wishing you a holiday season that is only slightly more stressful than last year.",
    "May your family arguments be short and the eggnog flow freely all evening long.",
    "Let us be honest, the best part of Christmas is eating cookies for breakfast.",
    "May your Wi-Fi be strong and your relatives stay for a very short visit.",
    "Wishing you the kind of Christmas that requires an immediate nap by afternoon.",
    "I wanted to get you an amazing gift, but my great personality had to suffice.",
    "May your holiday shopping be painless and your credit card bills arrive much later.",
    "Keep calm, eat another cookie, and pretend you have everything totally under control.",
    "Wishing you a festive season where nobody asks you about your life choices.",
    "May your holiday weight gain be minimal and your festive spirit reach maximum levels.",
    "Here is hoping your holiday sweater is the ugliest one at the party tonight.",
    "May your holiday hangover be brief and your memories of last night be blurry.",
    "Wishing you a peaceful holiday season free from awkward small talk with distant relatives."
  ],
  pet: [
    "Wishing the cutest furry family member a Christmas full of treats and belly rubs.",
    "Hope Santa Paws brings you all the best chew toys and delicious bones this year.",
    "To my favorite pet, wishing you a cozy holiday season and endless head scratches.",
    "You are the best furry friend anyone could ever hope to have this Christmas.",
    "May your stocking be full of crunchy treats and your bed be extra warm.",
    "Wishing a very happy holiday season to the best pet in the entire household.",
    "Hope you get extra table scraps and long walks this wonderful holiday season.",
    "Sending festive tail wags and purrs to our most beloved furry companion today.",
    "May your holiday naps be cozy and your treat bowl always remain completely full.",
    "You bring so much joy to our home every single day of the year."
  ],
  new_year: [
    "May the coming year bring you fresh opportunities, great achievements, and boundless happiness.",
    "Wishing you a brilliant New Year filled with exciting adventures and wonderful new beginnings.",
    "May all your goals and aspirations be successfully realized in the coming year.",
    "Cheers to a fresh start, big dreams, and a fantastic New Year ahead.",
    "Wishing you health, wealth, and profound happiness throughout the entire upcoming year.",
    "May this New Year exceed all your expectations and bring you endless joy.",
    "Here is to leaving the past behind and embracing a wonderful new year together.",
    "Wishing you 365 days of laughter, success, love, and unforgettable moments in the new year.",
    "May the upcoming year bless you with peace, prosperity, and remarkable personal growth.",
    "Welcome the new year with an open heart and a spirit of adventure."
  ],
  formal: [
    "Wishing you and your esteemed family a joyous holiday season and continued success ahead.",
    "May the spirit of peace and goodwill accompany you throughout this festive holiday season.",
    "Extending our warmest wishes for a prosperous New Year and a wonderful holiday season.",
    "May your enterprise experience great prosperity and your team enjoy a restful holiday season.",
    "Wishing you professional success, personal happiness, and a very peaceful holiday season ahead."
  ]
}

export const GREETING_CATEGORIES = [
  { id: 'family', name: 'Family' },
  { id: 'friends', name: 'Friends' },
  { id: 'couple', name: 'Couple' },
  { id: 'kids', name: 'Kids' },
  { id: 'funny', name: 'Funny' },
  { id: 'pet', name: 'Pet' },
  { id: 'new_year', name: 'New Year' },
  { id: 'formal', name: 'Formal' }
]

// Backwards-compatible alias: the editor's tone chips now list the
// 8 greeting categories above.
export const GREETING_TONES = GREETING_CATEGORIES

export const GREETING_COUNT = Object.values(GREETINGS)
  .reduce((sum, list) => sum + list.length, 0)

// Legacy tone ids from the previous 4-tone library still resolve, so
// existing callers passing 'warm' / 'short' / 'newyear' keep working.
const LEGACY_TONES = { warm: 'family', short: 'friends', newyear: 'new_year' }

let lastPick = ''
function pickFrom(list) {
  let pick = list[Math.floor(Math.random() * list.length)]
  if (list.length > 1) {
    while (pick === lastPick) pick = list[Math.floor(Math.random() * list.length)]
  }
  lastPick = pick
  return pick
}

// Random greeting from one category ('family', 'friends', 'couple',
// 'kids', 'funny', 'pet', 'new_year', 'formal'), or from the whole
// 120-line library with 'all'. Unknown categories fall back to family.
export function randomGreetingByCategory(category) {
  if (category === 'all') return pickFrom(Object.values(GREETINGS).flat())
  const list = GREETINGS[category] || GREETINGS[LEGACY_TONES[category]] || GREETINGS.family
  return pickFrom(list)
}

export function randomGreeting(tone) {
  return randomGreetingByCategory(tone)
}
