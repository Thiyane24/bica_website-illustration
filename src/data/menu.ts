export type MenuCategory =
  | "Breakfast"
  | "DIY Croissants"
  | "Coffee (Hot)"
  | "Hot Drinks"
  | "Cold Drinks"
  | "Other Drinks"
  | "Extras";

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price: number;
  category: MenuCategory;
  askStaff?: boolean;
};

export const menuCategories: MenuCategory[] = [
  "Breakfast",
  "DIY Croissants",
  "Coffee (Hot)",
  "Hot Drinks",
  "Cold Drinks",
  "Other Drinks",
  "Extras",
];

export const menuItems: MenuItem[] = [
  { id: "breakfast-wrap", name: "Breakfast Wrap", description: "Tortilla with scrambled eggs, ham, cheese & avocado", price: 375, category: "Breakfast" },
  { id: "bica-croissant", name: "Bica Croissant", description: "Croissant filled with grilled halloumi, jam, cheese, rocket & onion rings", price: 500, category: "Breakfast" },
  { id: "french-toast", name: "French Toast", description: "Brioche bread served with seasonal fruits & honey", price: 450, category: "Breakfast" },
  { id: "granola-bowl", name: "Granola Bowl", description: "Yogurt served with granola & a mix of seasonal fruits", price: 400, category: "Breakfast" },
  { id: "avo-toast", name: "Avo Toast", description: "Sourdough toast with smashed avocado & poached eggs", price: 425, category: "Breakfast" },
  { id: "french-avo", name: "French Avo", description: "Brioche bread with smashed avocado, bacon, poached egg & chili honey", price: 550, category: "Breakfast" },
  { id: "eggs-benedict", name: "Eggs Benedict", description: "English muffin with ham, poached eggs & homemade hollandaise sauce", price: 475, category: "Breakfast" },
  { id: "eggs-royale", name: "Eggs Royale", description: "English muffin with smoked salmon, poached eggs & homemade hollandaise sauce", price: 650, category: "Breakfast" },
  { id: "eggs-florentine", name: "Eggs Florentine", description: "English muffin with spinach, avocado & poached eggs with homemade hollandaise sauce", price: 450, category: "Breakfast" },
  { id: "turkish-eggs", name: "Turkish Eggs", description: "Poached eggs served with creamy yogurt & chili oil, accompanied by sourdough toast", price: 400, category: "Breakfast" },

  { id: "plain-croissant", name: "Plain Croissant", price: 175, category: "DIY Croissants" },
  { id: "brie-honey-jam", name: "Brie, Honey and Jam", price: 400, category: "DIY Croissants" },
  { id: "cheese-ham-tomato", name: "Cheese, Ham & Tomato", price: 350, category: "DIY Croissants" },
  { id: "salmon-jam-cream-cheese-capers", name: "Salmon, Jam, Cream Cheese & Capers", price: 650, category: "DIY Croissants" },
  { id: "filling-avocado", name: "Add avocado", price: 160, category: "DIY Croissants" },
  { id: "filling-halloumi", name: "Add halloumi", price: 260, category: "DIY Croissants" },
  { id: "filling-salmon", name: "Add salmon", price: 320, category: "DIY Croissants" },
  { id: "filling-brie", name: "Add brie", price: 250, category: "DIY Croissants" },
  { id: "filling-bacon", name: "Add bacon", price: 160, category: "DIY Croissants" },
  { id: "filling-capers", name: "Add capers", price: 150, category: "DIY Croissants" },
  { id: "filling-nutella", name: "Add Nutella", price: 150, category: "DIY Croissants" },
  { id: "filling-banana", name: "Add banana", price: 80, category: "DIY Croissants" },
  { id: "filling-cream-cheese", name: "Add cream cheese", price: 130, category: "DIY Croissants" },
  { id: "filling-scrambled-eggs", name: "Add scrambled eggs", price: 120, category: "DIY Croissants" },
  { id: "filling-cherry-tomatoes", name: "Add sun-dried cherry tomatoes", price: 150, category: "DIY Croissants" },
  { id: "filling-cheddar-mozzarella", name: "Add cheddar & mozzarella", price: 150, category: "DIY Croissants" },

  { id: "cappuccino", name: "Cappuccino", description: "Double shot espresso with steamed milk", price: 240, category: "Coffee (Hot)" },
  { id: "flat-white", name: "Flat White", description: "Double shot espresso with textured milk", price: 300, category: "Coffee (Hot)" },
  { id: "cortado", name: "Cortado", description: "Equal parts espresso & steamed milk", price: 250, category: "Coffee (Hot)" },
  { id: "cafe-latte", name: "Café Latte", description: "Shot of espresso with steamed milk", price: 280, category: "Coffee (Hot)" },
  { id: "dirty-chai", name: "Dirty Chai", description: "Spiced chai with a shot of espresso", price: 300, category: "Coffee (Hot)" },
  { id: "mocha", name: "Mocha", description: "Espresso with chocolate & steamed milk", price: 375, category: "Coffee (Hot)" },
  { id: "espresso-single", name: "Espresso (Single)", price: 150, category: "Coffee (Hot)" },
  { id: "espresso-double", name: "Espresso (Double)", price: 200, category: "Coffee (Hot)" },
  { id: "macchiato", name: "Macchiato", description: "Double shot espresso with a dash of milk", price: 200, category: "Coffee (Hot)" },
  { id: "americano", name: "Americano", description: "Double shot espresso with hot water", price: 200, category: "Coffee (Hot)" },
  { id: "macchiatone", name: "Macchiatone", description: "Double shot espresso with steamed milk", price: 230, category: "Coffee (Hot)" },

  { id: "bica-cappuccino", name: "Bica Cappuccino", description: "Double shot espresso with steamed milk & Nutella", price: 280, category: "Hot Drinks" },
  { id: "chai-latte", name: "Chai Latte", description: "A spiced blend of tea & milk", price: 290, category: "Hot Drinks" },
  { id: "matcha-latte", name: "Matcha Latte", description: "Ground green tea whisked with milk", price: 380, category: "Hot Drinks" },
  { id: "hot-chocolate", name: "Hot Chocolate", description: "Rich chocolate melted into steamed milk", price: 320, category: "Hot Drinks" },
  { id: "nutella-hot-chocolate", name: "Nutella Hot Chocolate", description: "Rich chocolate melted into steamed milk with Nutella", price: 430, category: "Hot Drinks" },
  { id: "filthy-chai", name: "Filthy Chai", description: "The spiced chai you love turned into a latte", price: 420, category: "Hot Drinks" },

  { id: "vietnamese-coffee", name: "Vietnamese Coffee", description: "Chilled espresso poured over condensed milk & ice", price: 280, category: "Cold Drinks" },
  { id: "iced-latte", name: "Iced Latte", description: "Chilled espresso poured over cold milk & ice", price: 310, category: "Cold Drinks" },
  { id: "coffee-frappuccino", name: "Coffee Frappuccino", description: "Ice-blended coffee topped with whipped cream", price: 290, category: "Cold Drinks" },
  { id: "iced-americano", name: "Iced Americano", description: "Chilled espresso with cold water & ice", price: 250, category: "Cold Drinks" },
  { id: "iced-chai-latte", name: "Iced Chai Latte", description: "Chai milk & ice, blended & topped with chantilly", price: 290, category: "Cold Drinks" },
  { id: "chocolate-frappuccino", name: "Chocolate Frappuccino", description: "Ice-blended chocolate & milk topped with chantilly", price: 380, category: "Cold Drinks" },
  { id: "strawberry-frappuccino", name: "Strawberry Frappuccino", description: "Ice-blended fresh strawberries & milk topped with chantilly", price: 400, category: "Cold Drinks" },
  { id: "fruit-freeze", name: "Fruit Freeze", description: "Refreshing ice-blended mix of fresh fruits", price: 380, category: "Cold Drinks" },
  { id: "matcha-frappuccino", name: "Matcha Frappuccino", description: "Ice-blended matcha & milk topped with chantilly", price: 440, category: "Cold Drinks" },
  { id: "affogato", name: "Affogato", description: "Ice cream topped with hot espresso", price: 260, category: "Cold Drinks" },
  { id: "iced-dirty-chai", name: "Iced Dirty Chai", description: "Spiced chai with a shot of espresso over ice", price: 360, category: "Cold Drinks" },

  { id: "ginger-shot", name: "Ginger Shot", price: 240, category: "Other Drinks" },
  { id: "bica-iced-tea", name: "Bica Iced Tea", description: "Homemade iced tea", price: 200, category: "Other Drinks" },
  { id: "sparkling-water", name: "Sparkling Water", price: 200, category: "Other Drinks" },
  { id: "agua-das-pedras", name: "Água das Pedras", price: 250, category: "Other Drinks" },
  { id: "pumba-water", name: "Pumba Water (500 ml)", price: 100, category: "Other Drinks" },
  { id: "agua-das-pedras-lemon", name: "Água das Pedras Lemon", price: 250, category: "Other Drinks" },
  { id: "fresh-juice", name: "Fresh Juice", description: "Seasonal fresh-pressed juice", price: 0, category: "Other Drinks", askStaff: true },
  { id: "pomegranate-juice", name: "Pomegranate Juice", price: 350, category: "Other Drinks" },
  { id: "sodas", name: "Sodas", description: "Coca-Cola, Fanta Orange or Pineapple", price: 125, category: "Other Drinks" },
  { id: "happy-culture-kombucha", name: "Happy Culture Kombucha", description: "Organic kombucha, varied flavors", price: 290, category: "Other Drinks" },

  { id: "chantilly", name: "Chantilly", price: 100, category: "Extras" },
  { id: "almond-slices", name: "Almond Slices", price: 100, category: "Extras" },
  { id: "sun-dried-tomatoes", name: "Sun-dried Tomatoes", price: 150, category: "Extras" },
  { id: "extra-shot-espresso", name: "Extra Shot Espresso", price: 100, category: "Extras" },
  { id: "syrup", name: "Caramel, Hazelnut or Vanilla Syrup", price: 100, category: "Extras" },
  { id: "plant-milk", name: "Almond or Oat Milk", price: 100, category: "Extras" },
];
