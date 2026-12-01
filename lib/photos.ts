/**
 * The photography catalogue — the single place a slot is defined.
 *
 * Wren & Wolf publish no photography of their own, so every image here is
 * CC0 / public-domain stock standing in until they shoot. None of it is their
 * actual food. Each slot keeps a fixed ratio and a fixed filename, so a real
 * photo dropped over assets/photos/<id>.jpg and re-graded lands in exactly
 * the same place with no layout change.
 *
 * `house` picks the grade: Wren photos are lifted into the ivory morning,
 * Wolf photos sunk into the charcoal evening. See scripts/grade-photos.mjs.
 */
export type Photo = {
  id: string;
  house: "wren" | "wolf";
  /** Openverse query and result index used to source the placeholder. */
  query: string;
  pick: number;
  ratio: [number, number];
  label: string;
  caption: string;
  alt: string;
};

export const PHOTOS: Photo[] = [
  {
    id: "coffee-bar", house: "wren", query: "espresso coffee cup", pick: 1, ratio: [4, 3],
    label: "The coffee bar",
    caption: "Open at seven, weekdays.",
    alt: "A cappuccino with poured latte art, held over the bar.",
  },
  {
    id: "pastry", house: "wren", query: "croissant pastry", pick: 0, ratio: [4, 5],
    label: "Fresh baked, daily",
    caption: "House made pastries, $4 – $6.",
    alt: "A croissant on a plate in warm morning light.",
  },
  {
    id: "avocado-toast", house: "wren", query: "avocado toast", pick: 0, ratio: [4, 5],
    label: "Smashed avocado & english pea toast",
    caption: "Whipped herb feta, fennel, za'atar, candied pistachios.",
    alt: "Avocado toast on dark bread, served on a black plate.",
  },
  {
    id: "breakfast", house: "wren", query: "eggs breakfast plate", pick: 0, ratio: [16, 10],
    label: "Brunch, Saturday",
    caption: "Ten until two, both weekend days.",
    alt: "A brunch table seen from above, spread with plates, coffee and waffles.",
  },
  {
    id: "oysters", house: "wolf", query: "oysters on ice", pick: 0, ratio: [4, 5],
    label: "Oysters, east or west",
    caption: "Cocktail sauce, pomegranate mignonette, horseradish.",
    alt: "Opened oysters on a bed of rock salt.",
  },
  {
    id: "entree", house: "wolf", query: "fine dining plate", pick: 1, ratio: [16, 10],
    label: "From the kitchen",
    caption: "Plated to order, every night until eleven.",
    alt: "A plated fillet with glazed carrots and a dark reduction.",
  },
  {
    id: "pasta", house: "wolf", query: "pasta bolognese", pick: 0, ratio: [1, 1],
    label: "Wild boar bolognese",
    caption: "Creste di gallo, san marzano tomato, parmigiano reggiano.",
    alt: "A bowl of ragù pasta under a heavy blanket of grated parmesan.",
  },
  {
    id: "bar", house: "wolf", query: "whisky bar counter", pick: 1, ratio: [16, 10],
    label: "The bar within the bar",
    caption: "Two lists. One approachable, one serious.",
    alt: "A cocktail glass on the bar counter, bottles behind it.",
  },
  {
    id: "backbar", house: "wolf", query: "whisky bar counter", pick: 0, ratio: [4, 5],
    label: "The back bar",
    caption: "Every cocktail named like it knows it.",
    alt: "Rows of bottles on the back bar shelves in low light.",
  },
  {
    id: "dining-room", house: "wolf", query: "taxidermy wall", pick: 0, ratio: [16, 10],
    label: "The dining room",
    caption: "Striking design, rich materials, taxidermy.",
    alt: "Mounted animal heads on a wood-panelled wall above framed pictures.",
  },
];

export const photo = (id: string) => {
  const p = PHOTOS.find((x) => x.id === id);
  if (!p) throw new Error(`unknown photo: ${id}`);
  return p;
};
