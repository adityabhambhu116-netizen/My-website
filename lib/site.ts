export const SITE = {
  name: "Wren & Wolf",
  tagline: "Two houses. One address.",
  city: "Downtown Phoenix",
  address1: "2 N Central Ave, Suite 101",
  address2: "Phoenix, AZ 85004",
  addressNote: "Facing the intersection of 1st Ave & Washington",
  parking: "Three-hour validation in the Renaissance Square Garage on 1st Ave.",
  phone: "(602) 562-3510",
  phoneHref: "tel:+16025623510",
  instagram: "https://www.instagram.com/wren.and.wolf/",
  instagramHandle: "@wren.and.wolf",
  maps: "https://maps.google.com/?q=2+N+Central+Ave+Suite+101+Phoenix+AZ+85004",
  reservations:
    "https://www.opentable.com/restref/client/?rid=1210717&restref=1210717&partysize=2&lang=en-US&r3uid=I2y8QzW2-&color=1",
  groupDining: "https://cultureshockhospitality.tripleseat.com/party_request/21476",
  order: "https://order.toasttab.com/online/wren-and-wolf-2-north-central-avenue-suite-101",
  trophyRoom: "https://www.bestcocktailbarphoenix.com/",
};

export const HOURS = [
  { label: "Coffee Bar", when: "Mon – Fri", time: "7am – 3pm", house: "wren" },
  { label: "Breakfast & Lunch", when: "Mon – Fri", time: "7am – 3pm", house: "wren" },
  { label: "Brunch", when: "Sat & Sun", time: "10am – 2pm", house: "wren" },
  { label: "Dinner", when: "Sun – Thu", time: "4pm – 9pm", house: "wolf" },
  { label: "Dinner", when: "Fri & Sat", time: "4pm – Midnight", house: "wolf", note: "Last seating 11pm" },
] as const;

export const NAV = [
  { href: "/menus", label: "Menus" },
  { href: "/trophy-room", label: "Trophy Room" },
  { href: "/private-events", label: "Private Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/visit", label: "Visit" },
];

export type Dish = { name: string; note?: string; price: string; star?: boolean };
export type Course = { title: string; kicker?: string; items: Dish[] };
export type Menu = { id: string; title: string; house: "wren" | "wolf"; when: string; blurb: string; courses: Course[] };

export const MENUS: Menu[] = [
  {
    id: "breakfast",
    title: "Breakfast",
    house: "wren",
    when: "Mon – Fri 7am – 1pm",
    blurb:
      "The morning half of the house. Coffee, a fresh pastry, and the Valley's other movers and shakers two tables over.",
    courses: [
      {
        title: "Breakfast",
        kicker: "Served 7:00am – 1:00pm",
        items: [
          { name: "Smashed avocado & english pea toast", note: "whipped herb feta, greens, fennel, charred cherry tomato, za'atar, candied pistachios — add egg 2, wild mushrooms 5, chicken 6, smoked salmon 9", price: "15" },
          { name: "Bacon, egg and cheese sandwich", note: "over medium egg, cheddar, house made brioche bun, calabrian aioli", price: "14" },
          { name: "Avocado and vineyard tomato sandwich", note: "soft scramble egg, cheddar, pesto", price: "14" },
          { name: "Steak and egg sandwich", note: "soft scramble egg, chimichurri, red onion, dressed arugula", price: "17" },
          { name: "Wild boar chorizo burrito", note: "homemade wild boar chorizo, cheddar, scrambled egg, potatoes", price: "15" },
          { name: "Everything noble bagel", note: "smoked salmon, whipped cream cheese, capers, red onion", price: "16" },
          { name: "Quiche", note: "cheddar, broccolini, french pastry", price: "11" },
          { name: "Two egg breakfast", note: "potatoes, bacon, fruit, noble country loaf, mixed berry jam", price: "14" },
          { name: "Dutch cast iron pancake", note: "strawberries, blueberries, strawberry jam, maple syrup", price: "14" },
        ],
      },
      {
        title: "Omelette Traditionnelle",
        kicker: "Gruyère, chives — 15. Feeling fancy? 17.",
        items: [
          { name: "Wild mushroom", price: "17" },
          { name: "Bacon and cheese", price: "17" },
          { name: "Wild boar chorizo and potato", price: "17" },
        ],
      },
      {
        title: "Sides",
        items: [
          { name: "Noble toast & jam", price: "4" },
          { name: "Avocado", price: "3" },
          { name: "Bacon", price: "4" },
          { name: "House made pastries", price: "4 – 6" },
        ],
      },
    ],
  },
  {
    id: "lunch",
    title: "Lunch",
    house: "wren",
    when: "Mon – Fri 10:30am – 3pm",
    blurb: "A power meeting that happens to come with a smashburger.",
    courses: [
      {
        title: "Starters",
        items: [
          { name: "Noble country loaf", note: "whipped truffle butter", price: "6" },
          { name: "Za'atar man'ouche", note: "truffle, gruyère, artichoke, kalamata olives, manchego, micro arugula — the cheesy one", price: "15" },
          { name: "W&W spicy meat-a-balls", note: "house grind, italian polenta, pomodoro, fried basil", price: "16" },
          { name: "Tomatillo & calabrian chili shrimp cocktail", note: "roasted garlic, chive aioli", price: "18" },
        ],
      },
      {
        title: "Salads",
        kicker: "Add chicken 6 · steak 14 · salmon 12 · shrimp 14",
        items: [
          { name: "Strawberry & whipped honey ricotta", note: "spring lettuces, melon, candied pistachio, tarragon vinaigrette", price: "16" },
          { name: "Knife & fork wedge", note: "niman ranch pork belly, balsamic cherry tomatoes, parsley, blue cheese vinaigrette", price: "15" },
          { name: "Avocado caesar", note: "shaved parmesan, frico, romaine, herb croutons", price: "14" },
          { name: "Grilled chicken chopped salad", note: "mixed greens, manchego, dates, sonoran wheat berries, dried fruit, apple, smoked almond, citrus vinaigrette", price: "15" },
        ],
      },
      {
        title: "Sandwiches",
        kicker: "Served with french fries or a simple salad",
        items: [
          { name: "Turkey bacon club", note: "shaved turkey, niman ranch bacon, romaine, pesto, provolone, pullman brioche", price: "15" },
          { name: "Fried chicken sandwich", note: "apple cabbage slaw, dill pickle, house made brioche bun", price: "18" },
          { name: "Double smashburger", note: "tillamook cheddar, caramelized onion, house pickles, wren sauce, house made brioche bun", price: "18" },
          { name: "Meatball sub", note: "horseradish ricotta, provolone, pomodoro, arugula, house made hoagie", price: "19" },
        ],
      },
      {
        title: "Mains",
        items: [
          { name: "Spaghetti al pesto", note: "edamame, lemon & herb whipped feta, candied pistachio, mint", price: "16" },
          { name: "Mac & cheese", note: "rigatoni, gruyère, sharp white cheddar, parmesan, breadcrumbs", price: "16" },
          { name: "Wild boar bolognese", note: "creste di gallo, durham ranch wild boar, san marzano tomato, parmigiano reggiano, fried basil", price: "22" },
          { name: "Atlantic salmon", note: "carrot sudachi, fingerling potatoes, brussels sprouts, mint, parsley, citronette", price: "24" },
          { name: "Flank steak", note: "wilted arugula, shallot, veal demi, chimichurri, french fries", price: "25" },
        ],
      },
    ],
  },
  {
    id: "brunch",
    title: "Brunch",
    house: "wren",
    when: "Sat & Sun 10am – 2pm",
    blurb: "Caviar bump at eleven in the morning. We're not going to talk you out of it.",
    courses: [
      {
        title: "To Begin",
        items: [
          { name: "Noble country toast", note: "house mixed berry jam", price: "6" },
          { name: "Pastry tower", price: "16" },
          { name: "Thick cut maple bacon", price: "10" },
          { name: "Papas bravas", note: "hazelnut & piquillo romesco, almond, parmesan, chives", price: "10" },
          { name: "Za'atar man'ouche", note: "truffle, gouda, artichoke, kalamata olives, manchego, micro arugula", price: "15" },
          { name: "W&W spicy meat-a-balls", note: "house grind, italian polenta, pomodoro, fried basil", price: "16" },
          { name: "Caviar bump", price: "12", star: true },
        ],
      },
      {
        title: "Raw Bar",
        items: [
          { name: "Oysters on the half shell", note: "cocktail sauce, pomegranate mignonette, horseradish — east or west coast", price: "23" },
          { name: "Tomatillo & calabrian chili shrimp cocktail", note: "roasted garlic, chive aioli", price: "19" },
          { name: "Butter poached shellfish", note: "alaskan king crab / whole maine lobster", price: "185 / 85" },
          { name: "Renaissance Tower 1 & 2", price: "120 / 215", star: true },
        ],
      },
      {
        title: "Sweet",
        items: [
          { name: "Giant cinnamon roll", note: "cream cheese frosting, mixed berries, candied pistachios", price: "15" },
          { name: "Dutch cast iron pancake", note: "strawberries, blueberries, strawberry jam, maple syrup", price: "17" },
          { name: "Chicken & donuts", note: "cake donut, miso maple glaze, 24-hour brined organic chicken breast, bacon, syrup, hot sauce", price: "22" },
        ],
      },
      {
        title: "Savory",
        items: [
          { name: "Two egg breakfast", note: "potatoes, bacon, berries, noble country loaf, mixed berry jam", price: "14" },
          { name: "Smashed avocado & english pea toast", note: "whipped herb feta, greens, fennel, charred cherry tomato, za'atar, candied pistachios", price: "15" },
          { name: "Shakshouka", note: "roasted bell peppers, roasted tomatoes, cumin, halloumi, avocado, eggs", price: "18" },
          { name: "Croque madame", note: "rosemary ham, house brioche, béchamel, provolone, home fries, sautéed kale, tomatoes", price: "22" },
          { name: "Croissant benedict", note: "smoked salmon, poached eggs, hollandaise, capers, onion, waffle chips", price: "24" },
          { name: "Puttanesca shrimp & grits", note: "kalamata olives, capers, white wine, anchovies, calabrian chili, parsley", price: "26" },
          { name: "Steak and eggs", note: "10oz ribeye, chimichurri, home fries, veal demi, charred tomato", price: "34" },
        ],
      },
      {
        title: "French Omelette",
        kicker: "Traditionnelle — gruyère, chives, waffle chips. Feeling fancy?",
        items: [
          { name: "Traditionnelle", note: "gruyère, chives, waffle chips", price: "17" },
          { name: "Buttered king crab", price: "35" },
          { name: "Shaved truffle and avocado", price: "29" },
          { name: "Caviar & crème fraîche", price: "33" },
        ],
      },
      {
        title: "Salads",
        items: [
          { name: "Strawberry & whipped honey ricotta", note: "spring lettuces, melon, candied pistachio, tarragon vinaigrette", price: "16" },
          { name: "Avocado caesar", note: "shaved parmesan, frico, romaine, herb croutons", price: "15" },
        ],
      },
      {
        title: "Brunch Cocktails",
        items: [
          { name: "Bloody Mary", price: "16" },
          { name: "Mimosa", price: "12" },
          { name: "Bellini", note: "passion fruit, guava, raspberry or peach", price: "14" },
        ],
      },
    ],
  },
  {
    id: "dinner",
    title: "Dinner",
    house: "wolf",
    when: "Sun – Thu 4pm – 9pm · Fri & Sat 4pm – Midnight",
    blurb:
      "Inventive steakhouse fare under low brass light. Gather your pack — the room is loud, the marrow is three pounds, and nobody is in a hurry.",
    courses: [
      {
        title: "Bread Service",
        items: [
          { name: "Noble country loaf", note: "whipped truffle butter", price: "7" },
          { name: "Warm pimento cheese", note: "house french loaf, kale duxelles, leek ash", price: "14" },
          {
            name: "Za'atar man'ouche",
            note: "truffle, gruyère, manchego, artichoke, kalamata olives, micro arugula — the cheesy one",
            price: "16",
          },
          { name: "Charred bone marrow", note: "noble toast, chicharrón, chimichurri", price: "19 / 12 per extra bone" },
        ],
      },
      {
        title: "Raw Bar",
        items: [
          { name: "Oysters on the half shell", note: "cocktail sauce, pomegranate mignonette, horseradish — east or west coast", price: "23" },
          { name: "King crab stuffed & grilled oysters", note: "torchon butter, white cheddar", price: "28" },
          { name: "Tomatillo & calabrian chili shrimp cocktail", note: "roasted garlic, chive aioli", price: "19" },
          { name: "Hiramasa crudo", note: "buttermilk vinaigrette, herb oil, apple serrano jam, puffed black rice, crispy leeks", price: "24" },
          { name: "Bluefin tartare", note: "caviar, crème fraîche, piquillo peppers, chives, lavash", price: "29" },
          { name: "Butter poached shellfish", note: "clarified butter, thyme, grilled lemon — alaskan king crab / whole maine lobster", price: "184 / 85" },
          { name: "Renaissance Tower 1", note: "named for the building above us", price: "120", star: true },
        ],
      },
      {
        title: "Pasta",
        items: [
          { name: "Spaghetti al pesto", note: "edamame, lemon & herb whipped feta, candied pistachio, mint", price: "26" },
          { name: "Wild boar bolognese", note: "creste di gallo, durham ranch wild boar, san marzano tomato, parmigiano reggiano, fried basil", price: "28" },
          { name: "Lobster tagliatelle", note: "½ maine lobster, king crab stuffing, spanish chorizo, white wine, garlic", price: "58" },
          { name: "12-hour braised oxtail pappardelle", note: "horseradish ricotta, parmesan, shallots, aleppo", price: "32" },
        ],
      },
      {
        title: "Entrées",
        items: [
          { name: "Cast iron half chicken", note: "organic bird, parmesan crusted potato, cipollini onion, calabrian chimichurri, grilled lemon", price: "38" },
          { name: "Duck breast à l'orange", note: "harissa, serrano, asparagus, forbidden rice", price: "34" },
          { name: "Atlantic salmon", note: "carrot sudachi, fingerling potatoes, brussels sprouts, mint, parsley, citronette", price: "38" },
          { name: "Herb-crusted Alaskan halibut", note: "beurre vert, dijon, spring vegetables, lemon", price: "42" },
          { name: "Pistachio crusted pork tomahawk schnitzel", note: "demi-glace, herb crème fraîche, apple, fennel", price: "57" },
        ],
      },
      {
        title: "Showpieces",
        kicker: "For the table, and for the story afterwards",
        items: [
          { name: 'The "Bonet"', note: "pronounced bo · nay — 3lb roasted bone marrow. It belongs in a museum.", price: "48", star: true },
          { name: "Beef Wellington for two", note: "filet mignon, mushroom duxelles, prosciutto, puff pastry, demi", price: "185", star: true },
          { name: "Japanese A5 wagyu", note: "award winning", price: "125 / 4oz · 250 / 8oz", star: true },
        ],
      },
      {
        title: "Enhancements",
        items: [
          { name: "Oscar", price: "18" },
          { name: "Butter poached prawns", price: "19" },
          { name: "King crab", note: "¼ lb / 1 lb", price: "46 / 184" },
          { name: "Half lobster", price: "45" },
        ],
      },
      {
        title: "Sides",
        items: [
          { name: "Truffled manchego fries", note: "lemon aioli", price: "14" },
          { name: "Crispy brussels sprouts", note: "pesto, gremolata", price: "12" },
          { name: "Poached asparagus", note: "béarnaise", price: "14" },
          { name: "Wagyu forbidden rice", price: "28" },
          { name: "Mac & cheese", note: "truffled 24", price: "14" },
          { name: "Jr's parmesan whipped potatoes", price: "12" },
          { name: "German potato dumplings", note: "gouda, manchego, sage brown butter", price: "14" },
        ],
      },
    ],
  },
];

export const COCKTAILS = {
  light: {
    title: "Approachable, fun, light and refreshing",
    price: "16",
    items: [
      { name: "For A Good Thyme Call", note: "vodka, vino amaro, vanilla liquor, blueberry, thyme, lime, sparkling wine — up with bubbles" },
      { name: "East Of Eden", note: "gin, rose aperitif, ginger, lemon, parsley, coriander" },
      { name: "Shishito Out Of Luck", note: "blanco tequila, shishito pepper, bergamot, lime, pamplemousse" },
      { name: "Raspberry Baray", note: "raspberry infused vodka, bianco vermouth, crème de flora, passionfruit cava, pineapple, lemon, tonka bean" },
      { name: "I Love You, But I Love Me More", note: "vodka, black currant & berries, blood orange, lime" },
      { name: "Say Howdy, Stay Rowdy", note: "makrut tequila, lemongrass, yuzu liquor, lime, holy grass, mineral water" },
      { name: "You Had Me At Mezcal", note: "coconut mezcal, jamaican rum, falernum, strawberry, lime, coconut palm sugar" },
      { name: "Fame, Fortune & Glory", note: "cachaça, rum, falernum, pineapple, passionfruit, lime, shiso, aperitivo float" },
    ],
  },
  serious: {
    title: "Complex, boozy, strong and serious",
    price: "17",
    items: [
      { name: "Phoenix Amongst Feathers", note: "rye, brandy, amontillado sherry, pomegranate, douglas fir, lime, clove" },
      { name: "That Me Espresso", note: "reposado tequila or vodka, coffee liquor, italian amaro, espresso, orgeat, cocoa nib, pandan" },
      { name: "Pine & Dandy", note: "pineapple infused tequila, gin, sweet vermouth, grapefruit liquor, iris root, saline" },
      { name: "Wren There's A Will There's A Way", note: "an old fashioned — bourbon, brown sugar, baking spices, orange" },
      { name: "Bon Chance", note: "maryland rye, bourbon, amaro, rouge vermouth blend, coffee, cacao, bitters" },
    ],
  },
};

export const WINE = [
  { name: "Assyrtiko", note: "Alexakis · Crete, Greece", price: "14 / 49" },
  { name: "Albariño", note: "Contacto Alvarinho · Vinho Verde, Portugal", price: "15 / 53" },
  { name: "Sauvignon Blanc", note: "Mount Riley · Marlborough, New Zealand", price: "15 / 53" },
  { name: "Sauvignon Blanc", note: "Honig Vineyard · Napa Valley", price: "18 / 63" },
  { name: "Gewürztraminer", note: "Gundlach Bundschu · Sonoma Coast", price: "16 / 56" },
  { name: "Riesling", note: "Poet's Leap · Columbia Valley, Washington", price: "14 / 49" },
  { name: "Riesling", note: "Schloss Saarstein · Mosel, Germany", price: "83" },
  { name: "Sancerre", note: "Domaine Naudet · Loire, France", price: "84" },
  { name: "Chardonnay", note: "Diatom · Santa Barbara", price: "15 / 53" },
];

export const BEER = [
  { name: "Pedal Haus", note: '"White Rabbit" · hazy IPA', price: "8" },
  { name: "Pedal Haus", note: '"Beach Cruiser" · amber', price: "7" },
  { name: "Fate Brewing", note: '"Halfway to Hefen" · hefeweizen', price: "7" },
  { name: "Wren House", note: '"Valley Beer" · lager', price: "7" },
  { name: "PHX Beer Co.", note: '"Arizona Gold" · golden ale', price: "7" },
  { name: "Dragoon", note: "Dragoon IPA", price: "8" },
  { name: "Coors Banquet", note: "bottle", price: "5" },
  { name: "Miller High Life", note: "bottle", price: "5" },
];

export const DISCLAIMER =
  "Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness. Wren & Wolf is a chef driven concept with a frequently changing menu.";

/**
 * Split a menu's courses into two reading columns of roughly equal height.
 *
 * CSS multi-column cannot do this here: each course is `break-inside-avoid`,
 * so a tall unbreakable block forces the balancer to give up and leaves half
 * a screen of dead space. Estimating the height instead and assigning columns
 * explicitly keeps both sides even, and keeps the reading order running down
 * the first column before the second, the way a printed menu does.
 */
export function balanceCourses(courses: Course[]): [Course[], Course[]] {
  const height = (c: Course) =>
    2.4 + // heading, kicker and rule
    c.items.reduce((sum, d) => {
      const note = d.note?.length ?? 0;
      return sum + 1 + (note > 58 ? 0.55 : 0) + (note > 130 ? 0.5 : 0);
    }, 0);

  if (courses.length < 2) return [courses, []];

  const weights = courses.map(height);
  const total = weights.reduce((a, b) => a + b, 0);

  // Courses have to stay in menu order, so the only choice is where to cut.
  // Walk every cut and keep the evenest — cheap, and provably the best split
  // available without breaking a course across columns.
  let cut = 1;
  let best = Infinity;
  let filled = 0;
  for (let i = 0; i < courses.length - 1; i++) {
    filled += weights[i];
    const diff = Math.abs(filled - (total - filled));
    if (diff < best) {
      best = diff;
      cut = i + 1;
    }
  }
  return [courses.slice(0, cut), courses.slice(cut)];
}
