// ============================================================================
// ANNU CAKE & PIZZA CAFE — CENTRAL CONFIGURATION & CONTENT
// Edit this file to update WhatsApp number, address, timings, menu items,
// pricing, and food photography paths.
// ============================================================================

export const IMAGES = {
  heroLab: '/src/assets/images/hero_oven_glow_lab_1797572952151.jpg',
  pizzaMakhani: '/src/assets/images/pizza_makhani_cheese_burst_1797572952122.jpg',
  pizzaFarmhouse: '/src/assets/images/pizza_farmhouse_ember_1797572953480.jpg',
  cakeBerryVelvet: '/src/assets/images/cake_midnight_berry_velvet_1797572953232.jpg',
  cakeButterscotch: '/src/assets/images/cake_butterscotch_crown_1797572952067.jpg',
  pastryLavaCombo: '/src/assets/images/pastry_lava_shake_combo_1797572951388.jpg',
  cafePrintedMenu: '/assets/aistudio/image_4ba59697.png',
} as const;

export const CAFE_CONFIG = {
  name: 'Annu Cake & Pizza Cafe',
  shortBrand: 'Annu Cake & Pizza',
  labTag: 'Bake Temp 450°C · Proof 24H · Batch #0147',
  city: 'Lucknow',
  address: 'Shop 12, Central Market Road, Sector 4, Lucknow 226010',
  timings: '11:00 AM – 2:00 AM (Midnight Delivery Open)',
  displayPhone: '06386640894',
  // WhatsApp international format without '+'
  whatsappNumber: '916386640894',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Lucknow+Central+Market&output=embed',
  mapDirectionsUrl:
    'https://maps.google.com/?q=Annu+Cake+and+Pizza+Cafe+Lucknow',
  instagramHandle: '@annucakepizzalab',
  typingSublines: [
    'Fresh pizza. Custom cakes. Zero boring.',
    'Cheese itna ki gravity bhi confuse ho jaye.',
    'Birthday ho ya breakup, cake humare paas hai.',
    'Wood-fired at 450°C. Delivered warm till 2 AM.',
  ],
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export type MenuCategory = 'Pizzas' | 'Cakes' | 'Pastries' | 'Drinks & Soups' | 'Combos';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  originalPrice?: number;
  description: string;
  ingredients: string[];
  spiceLevel: 0 | 1 | 2 | 3; // 0 = Sweet/Mild, 3 = Fiery
  isVeg: boolean;
  isEggless?: boolean;
  bestseller?: boolean;
  image: string;
  accentColor: 'ember' | 'cheese' | 'berry' | 'mint';
  prepTime: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // PIZZAS (incorporating classics from the cafe's real menu + lab specials)
  {
    id: 'pz-makhani-burst',
    name: 'Tandoori Paneer Makhani Burst',
    category: 'Pizzas',
    price: 299,
    originalPrice: 349,
    description:
      'Charred sourdough crust flooded with smoky makhani gravy, roasted malai paneer cubes, red paprika, and molten cheese burst.',
    ingredients: ['24h Fermented Dough', 'Smoky Makhani Sauce', 'Malai Paneer', 'Double Mozzarella', 'Red Paprika'],
    spiceLevel: 2,
    isVeg: true,
    bestseller: true,
    image: IMAGES.pizzaMakhani,
    accentColor: 'ember',
    prepTime: '14 min',
  },
  {
    id: 'pz-farmhouse-ember',
    name: '450°C Farmhouse Overload',
    category: 'Pizzas',
    price: 249,
    description:
      'Crisp onion, trio bell peppers, golden sweet corn, jalapenos, and juicy tomatoes baked over live embers.',
    ingredients: ['San Marzano Tomato', 'Roasted Capsicum', 'Sweet Corn', 'Jalapenos', 'Fresh Mozzarella'],
    spiceLevel: 2,
    isVeg: true,
    bestseller: true,
    image: IMAGES.pizzaFarmhouse,
    accentColor: 'cheese',
    prepTime: '12 min',
  },
  {
    id: 'pz-classic-margherita',
    name: 'Molten Gold Margherita',
    category: 'Pizzas',
    price: 169,
    description:
      'Cheese itna ki gravity bhi confuse ho jaye. Pure mozzarella pull on a leopard-spotted wood-fired crust.',
    ingredients: ['24h Crust', 'Crushed Plum Tomato', 'Extra Mozzarella', 'Fresh Basil', 'Garlic Oil'],
    spiceLevel: 1,
    isVeg: true,
    image: IMAGES.heroLab,
    accentColor: 'cheese',
    prepTime: '10 min',
  },
  {
    id: 'pz-deluxe-veggie',
    name: 'Deluxe Veggie Volcano',
    category: 'Pizzas',
    price: 269,
    description:
      'Onion, mushroom, paneer tikka chunks, capsicum, and sweet corn under a bubbling cheddar-mozzarella blanket.',
    ingredients: ['Button Mushroom', 'Capsicum', 'Sweet Corn', 'Paneer Cubes', 'Oregano Dust'],
    spiceLevel: 2,
    isVeg: true,
    image: IMAGES.pizzaFarmhouse,
    accentColor: 'ember',
    prepTime: '14 min',
  },
  {
    id: 'pz-peri-mexicana',
    name: 'Peri-Peri Jalapeno Reactor',
    category: 'Pizzas',
    price: 279,
    description:
      'Spicy Mexican salsa base with pickled jalapenos, red paprika, crunchy corn, and peri-peri drizzled cheese.',
    ingredients: ['Peri-Peri Base', 'Pickled Jalapenos', 'Red Paprika', 'Sweet Corn', 'Aged Cheddar'],
    spiceLevel: 3,
    isVeg: true,
    image: IMAGES.pizzaMakhani,
    accentColor: 'ember',
    prepTime: '13 min',
  },
  {
    id: 'pz-plain-cheese',
    name: 'Classic Plain Cheese Pizza',
    category: 'Pizzas',
    price: 119,
    description:
      'Neighbourhood favourite since day one — crisp hand-stretched base with warm marinara and generous melted cheese.',
    ingredients: ['Fresh Dough', 'House Marinara', 'Mozzarella Blend', 'Mixed Herbs'],
    spiceLevel: 1,
    isVeg: true,
    image: IMAGES.pizzaFarmhouse,
    accentColor: 'cheese',
    prepTime: '9 min',
  },

  // CAKES
  {
    id: 'ck-midnight-berry',
    name: 'Midnight Berry & Belgian Ganache',
    category: 'Cakes',
    price: 699,
    description:
      '100% eggless dark cocoa sponge layered with silky 54% Belgian ganache and tangy raspberry compote.',
    ingredients: ['Eggless Cocoa Sponge', '54% Dark Ganache', 'Raspberry Compote', 'Fresh Berries', 'Edible Gold'],
    spiceLevel: 0,
    isVeg: true,
    isEggless: true,
    bestseller: true,
    image: IMAGES.cakeBerryVelvet,
    accentColor: 'berry',
    prepTime: '45 min',
  },
  {
    id: 'ck-butterscotch-crown',
    name: 'Salted Caramel Butterscotch Crown',
    category: 'Cakes',
    price: 549,
    description:
      'Cloud-soft vanilla sponge soaked in caramel syrup, stacked with hand-cracked cashew praline crunch.',
    ingredients: ['Eggless Vanilla Sponge', 'Salted Caramel', 'Cashew Praline', 'Whipped Chantilly'],
    spiceLevel: 0,
    isVeg: true,
    isEggless: true,
    bestseller: true,
    image: IMAGES.cakeButterscotch,
    accentColor: 'cheese',
    prepTime: '40 min',
  },
  {
    id: 'ck-red-velvet-orbit',
    name: 'Red Velvet Cream Cheese Orbit',
    category: 'Cakes',
    price: 649,
    description:
      'Birthday ho ya breakup, cake humare paas hai. Tangy cream cheese frosting wrapped around crimson velvet crumb.',
    ingredients: ['Crimson Cocoa Crumb', 'Cream Cheese Frosting', 'White Chocolate Shards', 'Eggless Batter'],
    spiceLevel: 0,
    isVeg: true,
    isEggless: true,
    image: IMAGES.cakeBerryVelvet,
    accentColor: 'berry',
    prepTime: '45 min',
  },
  {
    id: 'ck-pineapple-cloud',
    name: 'Fresh Pineapple Frost Cloud',
    category: 'Cakes',
    price: 449,
    description:
      'Light bakery classic with juicy caramelized pineapple chunks and airy fresh cream frosting.',
    ingredients: ['Vanilla Sponge', 'Pineapple Compote', 'Fresh Cream', 'Toasted Coconut'],
    spiceLevel: 0,
    isVeg: true,
    isEggless: true,
    image: IMAGES.cakeButterscotch,
    accentColor: 'mint',
    prepTime: '35 min',
  },

  // PASTRIES
  {
    id: 'ps-choco-lava',
    name: 'Molten Core Choco Lava',
    category: 'Pastries',
    price: 119,
    description:
      'Served oven-warm so the first spoon cracks a crisp shell into flowing dark chocolate lava.',
    ingredients: ['70% Dark Chocolate', 'Warm Cocoa Crust', 'Raspberry Garnish', 'Eggless'],
    spiceLevel: 0,
    isVeg: true,
    isEggless: true,
    bestseller: true,
    image: IMAGES.pastryLavaCombo,
    accentColor: 'ember',
    prepTime: '8 min',
  },
  {
    id: 'ps-truffle-slice',
    name: 'Dutch Truffle Tower Slice',
    category: 'Pastries',
    price: 139,
    description:
      'Four-layer dense chocolate truffle pastry glazed in mirror cocoa shine.',
    ingredients: ['Dutch Cocoa', 'Silky Truffle Cream', 'Dark Choco Flakes'],
    spiceLevel: 0,
    isVeg: true,
    isEggless: true,
    image: IMAGES.cakeBerryVelvet,
    accentColor: 'berry',
    prepTime: 'Ready',
  },
  {
    id: 'ps-caramel-jar',
    name: 'Butterscotch Crunch Cake Slice',
    category: 'Pastries',
    price: 109,
    description:
      'Rich caramel sponge topped with roasted nut brittle and whipped buttercream.',
    ingredients: ['Caramel Sponge', 'Nut Praline', 'Vanilla Cream'],
    spiceLevel: 0,
    isVeg: true,
    isEggless: true,
    image: IMAGES.cakeButterscotch,
    accentColor: 'cheese',
    prepTime: 'Ready',
  },

  // DRINKS & SOUPS
  {
    id: 'dr-cold-coffee',
    name: 'Cryo Belgian Cold Coffee',
    category: 'Drinks & Soups',
    price: 149,
    description:
      'Double-shot espresso blended with Belgian chocolate ice cream and dusted cocoa foam.',
    ingredients: ['Arabica Espresso', 'Chilled Milk', 'Chocolate Ice Cream', 'Whipped Cream'],
    spiceLevel: 0,
    isVeg: true,
    bestseller: true,
    image: IMAGES.pastryLavaCombo,
    accentColor: 'mint',
    prepTime: '5 min',
  },
  {
    id: 'dr-sweet-corn-soup',
    name: 'Golden Sweet Corn Velouté Soup',
    category: 'Drinks & Soups',
    price: 99,
    description:
      'Steaming classic cafe bowl loaded with sweet corn kernels, crunchy veggies, and cracked black pepper.',
    ingredients: ['Sweet Corn', 'Diced Carrot & Beans', 'Cracked Pepper', 'Spring Onion'],
    spiceLevel: 1,
    isVeg: true,
    image: IMAGES.pizzaFarmhouse,
    accentColor: 'cheese',
    prepTime: '8 min',
  },
  {
    id: 'dr-hot-sour-soup',
    name: 'Ember Hot & Sour Soup',
    category: 'Drinks & Soups',
    price: 109,
    description:
      'Bold garlicky broth with julienned cabbage, carrots, crispy noodles, and chilli oil finish.',
    ingredients: ['Garlic Ginger Broth', 'Crispy Noodles', 'Soy & Chilli', 'Fresh Coriander'],
    spiceLevel: 3,
    isVeg: true,
    image: IMAGES.pizzaMakhani,
    accentColor: 'ember',
    prepTime: '8 min',
  },

  // COMBOS
  {
    id: 'cb-midnight-duo',
    name: 'Midnight Craving Lab Box',
    category: 'Combos',
    price: 399,
    originalPrice: 517,
    description:
      '1 Medium Farmhouse Pizza + 1 Warm Choco Lava Pastry + 1 Cryo Cold Coffee. Late-night fuel sorted.',
    ingredients: ['Medium Farmhouse Pizza', 'Molten Choco Lava', 'Cryo Cold Coffee'],
    spiceLevel: 2,
    isVeg: true,
    isEggless: true,
    bestseller: true,
    image: IMAGES.pastryLavaCombo,
    accentColor: 'ember',
    prepTime: '15 min',
  },
  {
    id: 'cb-party-celebration',
    name: 'Birthday Squad Celebration Pack',
    category: 'Combos',
    price: 999,
    originalPrice: 1247,
    description:
      '500g Custom Eggless Celebration Cake + 2 Medium Signature Pizzas + 2 Cold Coffees.',
    ingredients: ['500g Custom Cake', 'Paneer Makhani Pizza', 'Margherita Pizza', '2x Cold Coffee'],
    spiceLevel: 1,
    isVeg: true,
    isEggless: true,
    image: IMAGES.heroLab,
    accentColor: 'berry',
    prepTime: '35 min',
  },
];

export const BENTO_HIGHLIGHTS = [
  {
    id: 'pz-makhani-burst',
    kicker: 'Wood-Fired Signature',
    title: 'Tandoori Paneer Makhani Burst',
    subtitle: 'Smoky makhani gravy, malai paneer & double cheese pull',
    price: 299,
    image: IMAGES.pizzaMakhani,
    span: 'md:col-span-2 md:row-span-2',
    cursorType: 'pizza' as const,
  },
  {
    id: 'ck-midnight-berry',
    kicker: '100% Eggless Studio',
    title: 'Midnight Berry Ganache',
    subtitle: '54% Belgian dark cocoa & raspberry compote',
    price: 699,
    image: IMAGES.cakeBerryVelvet,
    span: 'md:col-span-1 md:row-span-2',
    cursorType: 'cake' as const,
  },
  {
    id: 'pz-farmhouse-ember',
    kicker: '450°C Blistered',
    title: 'Farmhouse Overload',
    subtitle: 'Charred peppers, sweet corn & jalapenos',
    price: 249,
    image: IMAGES.pizzaFarmhouse,
    span: 'md:col-span-1 md:row-span-1',
    cursorType: 'pizza' as const,
  },
  {
    id: 'ck-butterscotch-crown',
    kicker: 'Crunchy Praline',
    title: 'Butterscotch Crown',
    subtitle: 'Salted caramel drip & roasted cashew brittle',
    price: 549,
    image: IMAGES.cakeButterscotch,
    span: 'md:col-span-1 md:row-span-1',
    cursorType: 'cake' as const,
  },
  {
    id: 'ps-choco-lava',
    kicker: 'Molten Core',
    title: 'Choco Lava & Cold Coffee',
    subtitle: 'Warm ganache center paired with cryo espresso shake',
    price: 249,
    image: IMAGES.pastryLavaCombo,
    span: 'md:col-span-2 md:row-span-1',
    cursorType: 'cake' as const,
  },
  {
    id: 'cb-party-celebration',
    kicker: 'Squad Combo',
    title: 'Birthday Lab Box',
    subtitle: 'Cake + 2 Wood-Fired Pizzas + Shakes',
    price: 999,
    image: IMAGES.heroLab,
    span: 'md:col-span-1 md:row-span-1',
    cursorType: 'pizza' as const,
  },
];

// Pizza Configurator Options
export const PIZZA_SIZES = [
  { id: 'reg', label: 'Regular 7"', multiplier: 1, baseKcal: 520, slices: 4 },
  { id: 'med', label: 'Medium 10"', multiplier: 1.45, baseKcal: 860, slices: 6 },
  { id: 'lrg', label: 'Large 12"', multiplier: 1.9, baseKcal: 1240, slices: 8 },
];

export const PIZZA_CRUSTS = [
  { id: 'hand', label: 'Classic Hand-Tossed', price: 129, kcal: 0, note: '24h cold proofed' },
  { id: 'thin', label: 'Crisp Thin Crust', price: 149, kcal: -40, note: 'Crackly charred edge' },
  { id: 'burst', label: 'Molten Cheese Burst', price: 199, kcal: 190, note: 'Liquid cheddar core' },
];

export const PIZZA_SAUCES = [
  { id: 'marinara', label: 'San Marzano Marinara', color: '#D9381E', spice: 1, price: 0 },
  { id: 'makhani', label: 'Smoky Paneer Makhani', color: '#E86F25', spice: 2, price: 30 },
  { id: 'tandoori', label: 'Fiery Peri-Tandoori', color: '#FF3B1D', spice: 3, price: 35 },
];

export interface PizzaTopping {
  id: string;
  label: string;
  price: number;
  kcal: number;
  protein: number;
  spice: number;
  color: string;
  shape: 'ring' | 'cube' | 'circle' | 'oval' | 'dot';
}

export const PIZZA_TOPPINGS: PizzaTopping[] = [
  { id: 'onion', label: 'Red Onion', price: 25, kcal: 15, protein: 0.5, spice: 0, color: '#D883B7', shape: 'ring' },
  { id: 'capsicum', label: 'Charred Capsicum', price: 25, kcal: 18, protein: 0.6, spice: 0, color: '#39D98A', shape: 'cube' },
  { id: 'corn', label: 'Sweet Corn', price: 30, kcal: 42, protein: 1.5, spice: 0, color: '#FFC83D', shape: 'dot' },
  { id: 'jalapeno', label: 'Pickled Jalapeno', price: 35, kcal: 12, protein: 0.3, spice: 2, color: '#7EE04F', shape: 'ring' },
  { id: 'paprika', label: 'Red Paprika', price: 35, kcal: 14, protein: 0.4, spice: 2, color: '#FF3355', shape: 'circle' },
  { id: 'mushroom', label: 'Button Mushroom', price: 40, kcal: 22, protein: 2.2, spice: 0, color: '#C9B8A8', shape: 'oval' },
  { id: 'olives', label: 'Black Olives', price: 40, kcal: 38, protein: 0.4, spice: 0, color: '#272329', shape: 'ring' },
  { id: 'paneer', label: 'Tandoori Paneer', price: 65, kcal: 135, protein: 9.5, spice: 1, color: '#FFF0C2', shape: 'cube' },
  { id: 'cheese', label: 'Extra Mozzarella', price: 60, kcal: 150, protein: 8.0, spice: 0, color: '#FFE082', shape: 'oval' },
];

// Cake Designer Studio Options
export const CAKE_FLAVOURS = [
  { id: 'choc', label: 'Belgian Chocolate', basePrice: 480, spongeColor: '#3A1F18', fillingColor: '#24100C' },
  { id: 'velvet', label: 'Red Velvet', basePrice: 550, spongeColor: '#8C1D35', fillingColor: '#FFF5EB' },
  { id: 'butterscotch', label: 'Butterscotch Crunch', basePrice: 460, spongeColor: '#D69445', fillingColor: '#F7D294' },
  { id: 'blackforest', label: 'Black Forest', basePrice: 470, spongeColor: '#2E1A18', fillingColor: '#FFEBF0' },
  { id: 'pineapple', label: 'Fresh Pineapple', basePrice: 420, spongeColor: '#F4D88A', fillingColor: '#FFF9E2' },
  { id: 'fruit', label: 'Exotic Fresh Fruit', basePrice: 580, spongeColor: '#F5DFAA', fillingColor: '#FFE7EC' },
];

export const CAKE_FROSTING_SWATCHES = [
  { id: 'berry', label: 'Berry Neon', hex: '#FF2E7E', dripHex: '#8C0D40' },
  { id: 'cocoa', label: 'Midnight Cocoa', hex: '#3E221B', dripHex: '#1C0D0A' },
  { id: 'cream', label: 'Ivory Chantilly', hex: '#FFF3E0', dripHex: '#FFC83D' },
  { id: 'mint', label: 'Pistachio Mint', hex: '#3DFFC4', dripHex: '#107D5C' },
  { id: 'mango', label: 'Mango Gold', hex: '#FFC83D', dripHex: '#FF4D1C' },
];

export const CAKE_WEIGHTS = [
  { id: '500g', label: '500 g', multiplier: 1, serves: '4–6 guests' },
  { id: '1kg', label: '1.0 kg', multiplier: 1.85, serves: '10–12 guests' },
  { id: '1.5kg', label: '1.5 kg', multiplier: 2.65, serves: '15–18 guests' },
  { id: '2kg', label: '2.0 kg', multiplier: 3.4, serves: '20–25 guests' },
];

export const STORY_MILESTONES = [
  {
    year: '2018',
    title: 'One brick oven & a neighbourhood dream',
    detail:
      'Annu started with a single deck oven, fresh hand-kneaded dough, and late-evening cake orders for friends and families nearby.',
  },
  {
    year: '2021',
    title: '100% Eggless Celebration Studio',
    detail:
      'Perfected airy, cloud-soft eggless sponges and Belgian chocolate ganaches so nobody at the table ever sits out of a slice.',
  },
  {
    year: '2024',
    title: '24-Hour Cold Fermentation + Midnight Kitchen',
    detail:
      'Upgraded to slow-proofed sourdough bases and stayed open till 2:00 AM for midnight birthdays, exam cramming, and pizza cravings.',
  },
  {
    year: '2087',
    title: 'The Oven-Glow Lab',
    detail:
      'Annu’s original warmth rebuilt for tomorrow — custom pizza telemetry, live cake architecture, and instant WhatsApp kitchen dispatch.',
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    name: 'Riya Verma',
    role: 'Midnight Cake Regular · Sector 4',
    rating: 5,
    quote:
      '11:45 PM pe cousin ka surprise birthday plan hua, Annu Cafe ne 40 minute mein fresh Red Velvet bhej diya. Frosting bilkul bakery perfection thi.',
    orderTag: 'Red Velvet 1kg · Eggless',
  },
  {
    id: 'rev-2',
    name: 'Kabir Malhotra',
    role: 'Food Blogger · Local Guide',
    rating: 5,
    quote:
      'Tandoori Paneer Makhani Cheese Burst ka cheese pull real hai — crust crisp rehta hai delivery ke baad bhi, zero soggy base.',
    orderTag: 'Paneer Makhani Burst',
  },
  {
    id: 'rev-3',
    name: 'Sneha & Aarav',
    role: 'Anniversary Order · Gomti Nagar',
    rating: 5,
    quote:
      'Designed our two-tier Butterscotch Crunch right on the studio tool and sent it on WhatsApp. Got exact pastel gold drip and zero extra sugar overload.',
    orderTag: '2-Tier Custom Cake',
  },
  {
    id: 'rev-4',
    name: 'Devansh Tiwari',
    role: 'Hostel Squad · Late Night',
    rating: 5,
    quote:
      '2 AM ko jab sab band ho jata hai, tab inka Midnight Craving Box aur Cryo Cold Coffee lifesaver lagta hai.',
    orderTag: 'Midnight Lab Box',
  },
];

export const COMBO_DEALS = [
  {
    id: 'deal-midnight',
    code: 'GLOW2AM',
    title: 'Midnight Craving Reactor',
    description: 'Medium Farmhouse Pizza + Molten Choco Lava + Cryo Cold Coffee',
    price: 399,
    saveAmount: 118,
    accent: 'ember' as const,
    menuItemId: 'cb-midnight-duo',
  },
  {
    id: 'deal-birthday',
    code: 'CAKEPIZZA',
    title: 'Birthday Squad Lab Pack',
    description: '500g Custom Eggless Cake + 2 Medium Pizzas + 2 Cold Coffees',
    price: 999,
    saveAmount: 248,
    accent: 'berry' as const,
    menuItemId: 'cb-party-celebration',
  },
];
