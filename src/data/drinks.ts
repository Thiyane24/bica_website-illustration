export type Drink = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  theme: string;
  ink: string;
  eyebrow: string;
  word: string;
};

export const drinks: Drink[] = [
  {
    id: "fresh-fruit-mix",
    name: "Fresh Fruit Mix",
    description: "Mango, passion fruit, orange & pineapple blend",
    price: 380,
    image: `${import.meta.env.BASE_URL}drinks/fresh-fruit-mix.png`,
    theme: "#F3DA8A",
    ink: "#1a1715",
    eyebrow: "Fruit bar favourite",
    word: "FRUIT",
  },
  {
    id: "bica-cappuccino",
    name: "Bica Cappuccino",
    description: "Double shot specialty espresso, steamed milk & Nutella",
    price: 280,
    image: `${import.meta.env.BASE_URL}drinks/bica-cappuccino.png`,
    theme: "#E8C5B0",
    ink: "#f5f1eb",
    eyebrow: "A BICA original",
    word: "CAPPUCCINO",
  },
  {
    id: "vietnamese-coffee",
    name: "Vietnamese Coffee",
    description: "Chilled dark-roast espresso over sweet condensed milk & ice",
    price: 280,
    image: `${import.meta.env.BASE_URL}drinks/vietnamese-coffee.png`,
    theme: "#C2B0DC",
    ink: "#f5f1eb",
    eyebrow: "Cold coffee",
    word: "VIETNAMESE",
  },
  {
    id: "filthy-chai",
    name: "Filthy Chai",
    description: "Spiced masala chai infused with a bold espresso shot",
    price: 420,
    image: `${import.meta.env.BASE_URL}drinks/filthy-chai.jpg`,
    theme: "#E6B89C",
    ink: "#f5f1eb",
    eyebrow: "Tea with a shot",
    word: "FILTHY CHAI",
  },
  {
    id: "watermelon-mint-cooler",
    name: "Watermelon & Mint Freezo",
    description: "Fresh pressed Maputo watermelon with garden mint",
    price: 350,
    image: `${import.meta.env.BASE_URL}drinks/watermelon-mint.jpg`,
    theme: "#B4D58A",
    ink: "#f5f1eb",
    eyebrow: "Made for Maputo",
    word: "MINT",
  },
];
