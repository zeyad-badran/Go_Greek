// ─────────────────────────────────────────────────────────────
// EVERYTHING THE CLIENT MAY WANT TO CHANGE LIVES IN THIS FILE.
// [English, Arabic] pairs everywhere. After editing: npm run build
// ─────────────────────────────────────────────────────────────

export const config = {
  // Online ordering is fully built but switched off. Set to true to show "Add to bag" buttons and the bag.
  ordering: false,
  // Where a finished bag is sent. The brand already takes orders here.
  orderUrl: 'https://order.thanx.com/gogreekyogurt',
  // The project owner states the food is halal. Keep the certificate on file before public launch.
  showHalal: true,
  siteUrl: 'https://gogreekyogurt.com',
};

// Prices are per country. null = "price in store" until the client confirms it.
export const countries = {
  US: { name: ['United States', 'الولايات المتحدة'], currency: 'USD', view: [135, 95, 230] },
  SA: { name: ['Saudi Arabia', 'السعودية'], currency: 'SAR', view: [560, 130, 160] },
  KW: { name: ['Kuwait', 'الكويت'], currency: 'KWD', view: [560, 130, 160] },
  AE: { name: ['United Arab Emirates', 'الإمارات'], currency: 'AED', view: [560, 130, 160] },
  JO: { name: ['Jordan', 'الأردن'], currency: 'JOD', view: [545, 110, 160] },
  GB: { name: ['United Kingdom', 'المملكة المتحدة'], currency: 'GBP', view: [425, 55, 150] },
};
const usd = (n) => ({ US: n, SA: null, KW: null, AE: null, JO: null, GB: null });

// Allergen keys are derived ONLY from the listed ingredients.
export const allergens = {
  milk: ['Milk', 'حليب'], nuts: ['Tree nuts', 'مكسرات'], peanut: ['Peanut', 'فول سوداني'],
  gluten: ['Gluten (wheat or oats)', 'غلوتين (قمح أو شوفان)'], soy: ['Soy (often in chocolate)', 'صويا (شائعة في الشوكولاتة)'],
};

// id: [English, Arabic, allergens[], look on the cup, colours]
export const ingredients = {
  yogurt: ['Greek yogurt', 'زبادي يوناني', ['milk']], honeyYogurt: ['Greek Honey yogurt', 'زبادي بالعسل اليوناني', ['milk']],
  tartFroyo: ['Plain Tart frozen yogurt', 'زبادي مثلج سادة', ['milk']], chocFroyo: ['Frozen Greek chocolate', 'زبادي مثلج بالشوكولاتة', ['milk', 'soy']],
  milk: ['Milk', 'حليب', ['milk']], chocEspresso: ['Chocolate espresso', 'إسبريسو بالشوكولاتة', ['soy']], espresso: ['Espresso powder', 'مسحوق الإسبريسو', []],
  matcha: ['Green tea matcha', 'ماتشا الشاي الأخضر', []], twoFruits: ['Any two fruits you choose', 'أي فاكهتين من اختيارك', []],
  strawberry: ['Strawberries', 'فراولة', []], banana: ['Banana', 'موز', []], blueberry: ['Blueberries', 'توت أزرق', []], blackberry: ['Blackberries', 'توت أسود', []], raspberry: ['Raspberries', 'توت أحمر', []],
  mango: ['Mango', 'مانجو', []], kiwi: ['Kiwi', 'كيوي', []], pineapple: ['Pineapple', 'أناناس', []], pomegranate: ['Pomegranate', 'رمان', []], dates: ['Dates', 'تمر', []], goji: ['Goji berries', 'توت الغوجي', []],
  hemp: ['Hemp seeds', 'بذور القنب', []], chia: ['Chia seeds', 'بذور الشيا', []], flax: ['Flax seeds', 'بذور الكتان', []],
  almonds: ['Almonds', 'لوز', ['nuts']], sliveredAlmonds: ['Slivered almonds', 'شرائح لوز', ['nuts']], walnuts: ['Walnuts', 'جوز', ['nuts']],
  granola: ['Honey granola', 'غرانولا بالعسل', ['gluten', 'nuts']], peanutButter: ['Peanut butter', 'زبدة الفول السوداني', ['peanut']],
  toastedCoconut: ['Toasted coconut', 'جوز هند محمص', []], shavedChocolate: ['Shaved chocolate', 'شوكولاتة مبشورة', ['milk', 'soy']],
  honey: ['Authentic Greek honey', 'عسل يوناني أصلي', []], cucumber: ['Persian cucumbers', 'خيار', []], tomato: ['Grape tomatoes', 'طماطم عنبية', []], olives: ['Kalamata olives', 'زيتون كالاماتا', []],
  oliveOil: ['Olive oil', 'زيت زيتون', []], oregano: ['Oregano', 'أوريغانو', []], salt: ['Himalayan salt', 'ملح الهيمالايا', []], pepper: ['Crushed black pepper', 'فلفل أسود مجروش', []],
  avocado: ['Avocado', 'أفوكادو', []], serrano: ['Serrano chili', 'فلفل سيرانو الحار', []], lemon: ['Fresh lemon juice', 'عصير ليمون طازج', []],
  chocChips: ['Chocolate chips', 'رقائق شوكولاتة', ['milk', 'soy']], whiteChips: ['White chocolate chips', 'رقائق شوكولاتة بيضاء', ['milk', 'soy']], cocoCoconut: ['Chocolate toasted coconut chips', 'رقائق جوز هند بالشوكولاتة', ['milk', 'soy']],
  cacao: ['Dark chocolate cacao nibs', 'حبيبات كاكاو داكنة', ['soy']], rainbow: ['Milk chocolate rainbow drops', 'حبات شوكولاتة ملونة', ['milk', 'soy']], gummies: ['Organic gummies', 'حلوى جيلاتينية عضوية', []],
  cherrySweet: ['Sour cherry spoon sweet', 'مربى الكرز الحامض', []], strawberrySweet: ['Strawberry spoon sweet', 'مربى الفراولة', []], roseSweet: ['Rose petal spoon sweet', 'مربى الورد', []], grapeSweet: ['Grape spoon sweet', 'مربى العنب', []],
};

// Toppings for the menu and the cup builder: id → [shape, colour]
export const toppings = {
  regular: { price: usd(0.75), items: { strawberry: ['slice', '#d5273a'], blueberry: ['photo', 'top-blueberry'], blackberry: ['photo', 'top-blackberry'], raspberry: ['berry', '#c9304f'], mango: ['cube', '#f7b21b'], kiwi: ['disc', '#8dbb3c'], pineapple: ['cube', '#f3d64e'], dates: ['nut', '#6d3b1e'], almonds: ['nut', '#b5713a'], sliveredAlmonds: ['flake', '#ecd2a2'], walnuts: ['nut', '#a9743f'], granola: ['crumb', '#c98d45'], chia: ['seed', '#3a3734'], chocChips: ['chip', '#4a2a1b'], whiteChips: ['chip', '#f4e6c8'], cocoCoconut: ['flake', '#5a3521'], cacao: ['crumb', '#3a2118'], rainbow: ['drop', 'multi'], gummies: ['drop', 'multi'] } },
  premium: { price: usd(1.29), items: { honey: ['drizzle', '#d98a12'], peanutButter: ['drizzle', '#b97b3c'], banana: ['photo', 'top-banana'], pomegranate: ['drop', '#b0163a'], goji: ['nut', '#d2452b'], toastedCoconut: ['flake', '#d9a866'], shavedChocolate: ['flake', '#4a2a1b'], hemp: ['seed', '#cfc795'], flax: ['seed', '#8a5a2b'] } },
  spoon: { price: usd(1.29), items: { cherrySweet: ['berry', '#7d1230'], strawberrySweet: ['berry', '#c22338'], roseSweet: ['flake', '#d86a8a'], grapeSweet: ['drop', '#b9c26a'] } },
};

// ── Nutrition ──
// Go Greek has not published nutrition figures. Until it sends them, the site calculates ESTIMATES and labels them that way:
// grams of each ingredient in `recipes` x the values per 100 g in `foodValues`.
// When the official figures arrive, paste them on the product, one entry per size, and the "estimated" label disappears:
//   nutrition: [{ calories: 0, protein: 0, sugar: 0, fat: 0 }]
const N = null;

// Per 100 g: [calories, protein g, sugar g, fat g]. Source: USDA FoodData Central, SR Legacy (food id in the comment).
export const foodValues = {
  yogurt: [97, 9, 4, 5], // 171304 Greek yogurt, plain, whole milk
  honeyYogurt: [114, 8.3, 10.2, 4.6], // 92% yogurt + 8% honey (our assumption)
  tartFroyo: [127, 3, 19.92, 3.6], // 168105 frozen yogurt, flavors other than chocolate
  chocFroyo: [131, 3, 19.24, 3.6], // 168104 frozen yogurt, chocolate
  milk: [61, 3.15, 5.05, 3.25], // 171265 whole milk
  chocEspresso: [350, 4.6, 34.82, 8.9], // 168835 chocolate syrup, fudge type
  espresso: [353, 12.2, 0, 0.5], // 171893 instant coffee powder
  matcha: [315, 20.21, 5.53, 0], // 173230 unsweetened tea powder
  strawberry: [32, 0.67, 4.89, 0.3], banana: [89, 1.09, 12.23, 0.33], blueberry: [57, 0.74, 9.96, 0.33], // 167762, 173944, 171711
  blackberry: [43, 1.39, 4.88, 0.49], raspberry: [52, 1.2, 4.42, 0.65], mango: [60, 0.82, 13.66, 0.38], // 173946, 167755, 169910
  goji: [349, 14.26, 45.61, 0.39], avocado: [160, 2, 0.66, 14.66], // 173032, 171705
  hemp: [553, 31.56, 1.5, 48.75], chia: [486, 16.54, 0, 30.74], almonds: [579, 21.15, 4.35, 49.93], // 170148, 170554, 170567
  granola: [489, 13.67, 19.8, 24.31], peanutButter: [598, 22.21, 10.49, 51.36], toastedCoconut: [592, 5.3, 7.4, 47], // 171646, 172470, 170579 (sugar assumed)
  shavedChocolate: [546, 4.88, 47.9, 31.28], honey: [304, 0.3, 82.12, 0], // 170271, 169640
  cucumber: [15, 0.65, 1.67, 0.11], tomato: [18, 0.88, 2.63, 0.2], olives: [116, 0.84, 0, 10.9], oliveOil: [884, 0, 0, 100], // 168409, 170457, 169094, 171413
  serrano: [32, 1.74, 3.83, 0.44], lemon: [22, 0.35, 2.52, 0.24], // 169395, 167747
};
// Grams per serving, one entry per size. These are OUR assumptions for a filled cup: ask the kitchen for the real weights.
// Classic cups are 7, 10 and 24 oz on Go Greek's own ordering page.
export const recipes = {
  'frozen-yogurt': [{ tartFroyo: 28.35 }],
  'classic-yogurt': [{ yogurt: 198 }, { yogurt: 283 }, { yogurt: 680 }],
  energia: [{ honeyYogurt: 172, strawberry: 25, banana: 25, blueberry: 20, hemp: 6, almonds: 8, granola: 20, chia: 6 }],
  proteini: [{ yogurt: 165, peanutButter: 32, blueberry: 25, blackberry: 25, granola: 16, toastedCoconut: 8, honey: 12 }],
  althea: [{ yogurt: 172, strawberry: 20, raspberry: 20, blackberry: 20, blueberry: 20, goji: 8, shavedChocolate: 8, honey: 14 }],
  'greek-salad': [{ yogurt: 152, cucumber: 50, tomato: 50, olives: 20, oliveOil: 10 }],
  aceso: [{ yogurt: 162, mango: 50, avocado: 45, serrano: 3, oliveOil: 10, lemon: 5, hemp: 8 }],
  'yogo-breeze': [{ tartFroyo: 250, strawberry: 75, mango: 75 }],
  'yogo-matcha': [{ tartFroyo: 280, milk: 116, matcha: 4 }],
  'gogreek-cino': [{ chocFroyo: 270, milk: 113, chocEspresso: 15, espresso: 2 }],
  'yogo-greek-experience': [{ tartFroyo: 250, strawberry: 75, mango: 75 }],
};
export const nutritionNotes = {
  'frozen-yogurt': ['Shown for Plain Tart, per ounce. Other flavors vary.', 'القيم لنكهة السادة لكل أونصة، وتختلف في النكهات الأخرى.'],
  'classic-yogurt': ['Shown for Plain Tart. Sweeter flavors have more sugar and calories.', 'القيم لنكهة السادة. النكهات الأحلى تحتوي على سكر وسعرات أكثر.'],
  'yogo-greek-experience': ['Calculated with strawberry and mango. Your fruit changes the figures.', 'محسوبة مع الفراولة والمانجو، وتتغير حسب الفاكهة التي تختارها.'],
};
// Size names used in the nutrition section only, where they need more detail than the price list.
export const nutritionSizes = { 'classic-yogurt': [['Small, 7 oz', 'صغير، ٧ أونصات'], ['Medium, 10 oz', 'وسط، ١٠ أونصات'], ['Large, 24 oz', 'كبير، ٢٤ أونصة']] };

export const products = [
  { id: 'frozen-yogurt', cat: 'frozen', img: 'froyo-tart', tone: 'cobalt', name: ['Greek Frozen Yogurt', 'زبادي يوناني مثلج'],
    line: ['Self-serve swirls, priced by weight. Four house flavors and two that change every month.', 'اسكبه بنفسك وادفع حسب الوزن. أربع نكهات ثابتة ونكهتان تتغيران كل شهر.'],
    sizes: [{ n: ['Per ounce', 'للأونصة'], price: usd(1.35) }], ing: ['tartFroyo'], ingNote: ['Each flavor has its own recipe. Ask the team for the full list.', 'لكل نكهة وصفتها الخاصة. اسأل الفريق عن القائمة الكاملة.'], tags: [], nutrition: N, flavors: 'frozen' },
  { id: 'classic-yogurt', cat: 'classic', img: 'classic-tart', tone: 'navy', name: ['Classic Greek Yogurt', 'زبادي يوناني كلاسيكي'],
    line: ['Imported Greek yogurt, thick and creamy, served fresh from the yogurt bar.', 'زبادي يوناني مستورد، كثيف وكريمي، يُقدَّم طازجًا من بار الزبادي.'],
    sizes: [{ n: ['Small', 'صغير'], price: usd(10.99) }, { n: ['Medium', 'وسط'], price: usd(13.99) }, { n: ['Large', 'كبير'], price: usd(25.99) }], ing: ['yogurt'], tags: ['protein', 'probiotic'], nutrition: N, flavors: 'classic' },
  { id: 'energia', cat: 'bowls', img: 'energia', tone: 'sky', name: ['Energia', 'إنرجيا'], line: ['Three fruits, seeds and granola over Greek Honey yogurt.', 'ثلاث فواكه وبذور وغرانولا فوق زبادي بالعسل اليوناني.'],
    sizes: [{ n: ['10 oz cup', 'كوب ١٠ أونصات'], price: usd(12.5) }], ing: ['honeyYogurt', 'strawberry', 'banana', 'blueberry', 'hemp', 'almonds', 'granola', 'chia'], tags: ['protein', 'probiotic', 'sweet'], nutrition: N },
  { id: 'proteini', cat: 'bowls', img: 'proteini', tone: 'honey', name: ['Proteini', 'بروتيني'], line: ['Peanut butter and dark berries, finished with Greek honey.', 'زبدة الفول السوداني وتوت داكن، مع لمسة من العسل اليوناني.'],
    sizes: [{ n: ['10 oz cup', 'كوب ١٠ أونصات'], price: usd(12.5) }], ing: ['yogurt', 'peanutButter', 'blueberry', 'blackberry', 'granola', 'toastedCoconut', 'honey'], tags: ['protein', 'probiotic', 'sweet'], nutrition: N },
  { id: 'althea', cat: 'bowls', img: 'classic-tart', imgNote: ['Shown before toppings', 'الصورة قبل إضافة المكونات'], tone: 'rose', name: ['Althea', 'ألثيا'], line: ['Four berries, goji and shaved chocolate under a drizzle of Greek honey.', 'أربعة أنواع من التوت وغوجي وشوكولاتة مبشورة مع عسل يوناني.'],
    sizes: [{ n: ['10 oz cup', 'كوب ١٠ أونصات'], price: usd(12.5) }], ing: ['yogurt', 'strawberry', 'raspberry', 'blackberry', 'blueberry', 'goji', 'shavedChocolate', 'honey'], tags: ['protein', 'probiotic', 'sweet'], nutrition: N },
  { id: 'greek-salad', cat: 'bowls', img: 'salad', tone: 'olive', name: ['Greek Salad', 'السلطة اليونانية'], line: ['The village salad, served over cool Greek yogurt.', 'سلطة القرية اليونانية فوق زبادي يوناني بارد.'],
    sizes: [{ n: ['10 oz cup', 'كوب ١٠ أونصات'], price: usd(12.5) }], ing: ['yogurt', 'cucumber', 'tomato', 'olives', 'oliveOil', 'oregano', 'salt', 'pepper'], tags: ['protein', 'probiotic', 'savory'], nutrition: N },
  { id: 'aceso', cat: 'bowls', img: 'aceso', tone: 'mango', name: ['Aceso', 'أكيسو'], line: ['Mango and avocado with a little serrano heat.', 'مانجو وأفوكادو مع لمسة حارة من فلفل سيرانو.'],
    sizes: [{ n: ['10 oz cup', 'كوب ١٠ أونصات'], price: usd(12.5) }], ing: ['yogurt', 'mango', 'avocado', 'serrano', 'oliveOil', 'lemon', 'salt', 'hemp', 'pepper'], tags: ['protein', 'probiotic', 'savory'], nutrition: N },
  { id: 'yogo-breeze', cat: 'smoothies', img: 'breeze', tone: 'rose', name: ['YoGo Breeze', 'يوغو بريز'], line: ['Strawberry and mango blended with Plain Tart frozen yogurt.', 'فراولة ومانجو مع زبادي مثلج سادة.'],
    sizes: [{ n: ['16 oz cup', 'كوب ١٦ أونصة'], price: usd(11.99) }], ing: ['tartFroyo', 'strawberry', 'mango'], tags: [], nutrition: N },
  { id: 'yogo-matcha', cat: 'smoothies', img: 'matcha', tone: 'olive', name: ['YoGo Matcha', 'يوغو ماتشا'], line: ['Green tea matcha, Plain Tart frozen yogurt and milk.', 'ماتشا الشاي الأخضر مع زبادي مثلج سادة وحليب.'],
    sizes: [{ n: ['16 oz cup', 'كوب ١٦ أونصة'], price: usd(11.99) }], ing: ['matcha', 'tartFroyo', 'milk'], tags: [], nutrition: N },
  { id: 'gogreek-cino', cat: 'smoothies', img: 'chino', tone: 'cocoa', name: ['GoGreek Cino', 'غو غريك تشينو'], line: ['Chocolate and espresso, thick enough for a spoon.', 'شوكولاتة وإسبريسو بقوام غني.'],
    sizes: [{ n: ['16 oz cup', 'كوب ١٦ أونصة'], price: usd(11.99) }], ing: ['chocEspresso', 'chocFroyo', 'milk', 'espresso'], tags: [], nutrition: N },
  { id: 'yogo-greek-experience', cat: 'smoothies', img: 'smoothie', imgNote: ['Shown with strawberry and mango', 'الصورة مع الفراولة والمانجو'], tone: 'mango', name: ['YoGo Greek Experience', 'تجربة يوغو غريك'], line: ['Plain Tart frozen yogurt with any two fruits you like.', 'زبادي مثلج سادة مع أي فاكهتين تحبهما.'],
    sizes: [{ n: ['16 oz cup', 'كوب ١٦ أونصة'], price: usd(11.99) }], ing: ['tartFroyo', 'twoFruits'], tags: [], nutrition: N },
];

export const cats = { frozen: ['Frozen yogurt', 'زبادي مثلج'], classic: ['Classic yogurt', 'زبادي كلاسيكي'], bowls: ['Greek bowls', 'أطباق يونانية'], smoothies: ['Smoothies', 'سموذي'], toppings: ['Toppings', 'الإضافات'] };
export const tags = { protein: ['Source of protein', 'مصدر للبروتين'], probiotic: ['Probiotic', 'بروبيوتيك'], vegan: ['Vegan', 'نباتي'], sweet: ['Sweet', 'حلو'], savory: ['Savory', 'مالح'] };

export const flavors = {
  frozen: { house: ['tart', 'honey', 'chocolate', 'biscuit'], rotating: ['vanilla', 'coconut', 'peanutbutter', 'chocchip', 'hazelnut', 'lemon', 'pineapple', 'rose', 'strawberry', 'whitechoc', 'sourcherry', 'stracciatella', 'acai'], vegan: ['moka', 'wildberry', 'chocolate', 'hazelnut', 'vanilla'] },
  classic: { house: ['tart', 'honey', 'hazelnut', 'chocolate'], rotating: ['rose', 'strawberry', 'sourcherry', 'mango', 'guava', 'passionfruit'], vegan: [] },
};
// id: [English, Arabic, swirl colour, note EN, note AR, extra allergens]
export const flavorInfo = {
  tart: ['Plain Tart', 'سادة', '#fbfaf5', 'The original. Clean, bright and very tart.', 'الأصلي. نقي ومنعش وحامض.', []], honey: ['Greek Honey', 'العسل اليوناني', '#f6e2b0', 'Plain yogurt softened with Greek honey.', 'زبادي مع حلاوة العسل اليوناني.', []],
  chocolate: ['Chocolate', 'شوكولاتة', '#a5745a', 'Deep cocoa with a yogurt finish.', 'كاكاو غني بنهاية زبادي منعشة.', ['soy']], biscuit: ['Greek Biscuit', 'البسكويت اليوناني', '#f5e9a5', 'Tastes like a sugared village biscuit.', 'بطعم بسكويت القرية المغطى بالسكر.', ['gluten']],
  vanilla: ['Vanilla', 'فانيليا', '#f7edcf'], coconut: ['Coconut', 'جوز الهند', '#ffffff'], peanutbutter: ['Peanut Butter', 'زبدة الفول السوداني', '#d7a266', '', '', ['peanut']], chocchip: ['Chocolate Chip', 'رقائق الشوكولاتة', '#efe2cf', '', '', ['soy']], hazelnut: ['Hazelnut', 'بندق', '#dfc3a0', '', '', ['nuts']], lemon: ['Lemon', 'ليمون', '#f8efa0'], pineapple: ['Pineapple', 'أناناس', '#f9e489'], rose: ['Rose', 'ورد', '#f3c3cd'], strawberry: ['Strawberry', 'فراولة', '#ef9ba3'], whitechoc: ['White Chocolate', 'شوكولاتة بيضاء', '#f8eed8', '', '', ['soy']], sourcherry: ['Sour Cherry', 'كرز حامض', '#c65468'], stracciatella: ['Stracciatella', 'ستراتشاتيلا', '#ece6dd', '', '', ['soy']], acai: ['Acai', 'أساي', '#7b4a78'], moka: ['Moka', 'موكا', '#a07a5e'], wildberry: ['Wild Berry', 'توت بري', '#a5527e'], mango: ['Mango', 'مانجو', '#f9c766'], guava: ['Guava', 'جوافة', '#f1a096'], passionfruit: ['Passion Fruit', 'باشن فروت', '#f5cf5e'],
};

export const shop = [
  { id: 'olive-oil', url: 'https://gogreekyogurt.com/products/gg-premium-olive-oil', imgs: ['oil-bottle', 'oil-table', 'oil-pour', 'oil-gift'], name: ['GG Premium Olive Oil', 'زيت زيتون GG الفاخر'], price: usd(44), line: ['Cold-pressed extra virgin olive oil from ancient Cretan groves.', 'زيت زيتون بكر ممتاز معصور على البارد من بساتين كريت العريقة.'],
    body: ['Rich and smooth, with a fresh finish. Pour it over Greek yogurt, salads, vegetables or warm bread. Each bottle carries hand-painted artwork by co-founder Tanja Murgel-Subotić.', 'غني وناعم بنهاية منعشة. اسكبه فوق الزبادي اليوناني أو السلطات أو الخضار أو الخبز الدافئ. الرسومات على الزجاجة من إبداع الشريكة المؤسسة تانيا مورغل سوبوتيتش.'],
    facts: [[['Size', 'الحجم'], ['500 ml glass bottle', 'زجاجة ٥٠٠ مل']], [['Origin', 'المنشأ'], ['Crete, Greece', 'كريت، اليونان']], [['Pressing', 'العصر'], ['Cold-pressed, extra virgin', 'على البارد، بكر ممتاز']], [['Known for', 'يتميز بـ'], ['High polyphenol content', 'محتوى عالٍ من البوليفينول']]] },
  { id: 'culture-collective', url: 'https://gogreekyogurt.com/products/annual-membership', imgs: ['member-main', 'member-terra', 'member-mare', 'member-sol'], name: ['Culture Collective', 'كلتشر كولكتيف'], price: usd(500), from: true, line: ['An annual membership in three tiers: Terra, Mare and Sol.', 'عضوية سنوية بثلاث فئات: تيرا وماري وسول.'],
    body: ['A year of Mediterranean living with handcrafted Greek yogurt at its center. Every membership includes a free bottle of GG olive oil. Add the membership to your cart, then claim the oil on the cart page.', 'عام كامل من أسلوب الحياة المتوسطي مع الزبادي اليوناني. تشمل كل عضوية زجاجة مجانية من زيت زيتون GG. أضف العضوية إلى السلة ثم اطلب الزيت من صفحة السلة.'],
    tiers: [['Terra', 'تيرا', usd(500), 'Grounded in the Mediterranean. Essential access and foundational benefits.', 'متجذرة في المتوسط. مزايا أساسية لروتينك اليومي.'], ['Mare', 'ماري', usd(1000), 'Made for the Mediterranean state of mind. Enhanced perks and priority access.', 'لعشاق روح المتوسط. مزايا أوسع وأولوية في الوصول.'], ['Sol', 'سول', usd(2000), 'Live in the light. The top tier, with exclusive premium benefits.', 'عش في النور. الفئة الأعلى بمزايا حصرية.']],
    facts: [[['Length', 'المدة'], ['One year', 'سنة واحدة']], [['Included', 'يشمل'], ['One bottle of GG olive oil', 'زجاجة زيت زيتون GG']]] },
  { id: 'yopp-activity-pack', url: 'https://gogreekyogurt.com/products/yopp-activity-box', imgs: ['yopp-1', 'yopp-2', 'yopp-3', 'yopp-4'], name: ['Yopp’s Big Book of Wellness', 'كتاب يوب الكبير للعافية'], price: usd(8.88), line: ['Two activity books and a set of crayons for young explorers.', 'كتابا أنشطة ومجموعة أقلام تلوين للمستكشفين الصغار.'],
    body: ['YOPP, the Go Greek swirl, takes children through Greek myths, nature, puzzles and coloring. They can even invent their own yogurt bowls. No screen needed.', 'يأخذ يوب، شخصية غو غريك، الأطفال في رحلة بين الأساطير اليونانية والطبيعة والألغاز والتلوين، ويمكنهم ابتكار أطباق الزبادي الخاصة بهم. بلا شاشات.'],
    facts: [[['In the pack', 'المحتويات'], ['Two books and crayons', 'كتابان وأقلام تلوين']], [['Inside', 'في الداخل'], ['Stories, games, puzzles and coloring', 'قصص وألعاب وألغاز وتلوين']]] },
];

// ll = [longitude, latitude]; soon = not open yet; hours null = to confirm
const s = (id, c, city, name, addr, ll, o = {}) => ({ id, c, city, name, addr, ll, ...o });
const LA = ['Los Angeles', 'لوس أنجلوس'], OC = ['Orange County', 'أورنج كاونتي'], MI = ['Miami', 'ميامي'], RI = ['Riyadh', 'الرياض'], KH = ['Al Khobar', 'الخبر'];
const daily = (a, b) => [`Daily ${a} to ${b}`, `يوميًا من ${a} إلى ${b}`];
export const stores = [
  s('beverly-hills', 'US', LA, ['Beverly Hills', 'بيفرلي هيلز'], '452 N Bedford Dr, Beverly Hills, CA 90210', [-118.41, 34.07], { hours: daily('8:30 AM', '12 AM'), tel: '(424) 279-9191', img: 'store-bh', order: { 'Uber Eats': 'https://www.ubereats.com/store/go-greek-yogurt-beverly-hills/3StJdMTDSGCr7xKVPdtzQw', DoorDash: 'https://www.doordash.com/store/go-greek-togo-beverly-hills-70057/', Grubhub: 'https://www.grubhub.com/restaurant/go-greek-yogurt-452-n-bedford-dr-beverly-hills/1095932' } }),
  s('santa-monica', 'US', LA, ['Santa Monica', 'سانتا مونيكا'], '1431 Ocean Ave, Santa Monica, CA 90401', [-118.5, 34.01], { hours: ['Sun to Thu 9 AM to 11 PM, Fri and Sat 9 AM to 12 AM', 'الأحد إلى الخميس 9 AM إلى 11 PM، الجمعة والسبت 9 AM إلى 12 AM'], tel: '(310) 310-3348', img: 'store-sm', order: { 'Uber Eats': 'https://www.ubereats.com/store/go-greek-yogurt-santa-monica/enS5Z4kpTsyPFv4-tPXDiQ', DoorDash: 'https://www.doordash.com/store/go-greek-togo-santa-monica-151134/', Grubhub: 'https://www.grubhub.com/restaurant/go-greek-yogurt-1431-ocean-ave-santa-monica/1095930' } }),
  s('studio-city', 'US', LA, ['Studio City', 'ستوديو سيتي'], '12930 Ventura Blvd #114, Studio City, CA 91604', [-118.41, 34.14], { hours: daily('10 AM', '10 PM'), tel: '(747) 264-1113', img: 'store-studio', order: { 'Uber Eats': 'https://www.ubereats.com/store/go-greek-yogurt/ctvYfS6DWTyy0Qmgs6Kt4w', DoorDash: 'https://www.doordash.com/store/go-greek-yogurt-studio-city-28969236/', Grubhub: 'https://www.grubhub.com/restaurant/go-greek-yogurt-12930-ventura-blvd-studio-city/8447904' } }),
  s('larchmont', 'US', LA, ['Larchmont', 'لارشمونت'], '148 N Larchmont Blvd, Los Angeles, CA 90004', [-118.32, 34.07]), s('brentwood', 'US', LA, ['Brentwood Gardens', 'برينتوود غاردنز'], 'Brentwood Gardens, Los Angeles, CA', [-118.47, 34.05]),
  s('irvine', 'US', OC, ['Irvine Spectrum', 'إرفاين سبكتروم'], '670 Spectrum Center Dr, Suite 611, Irvine, CA 92618', [-117.74, 33.65], { hours: daily('10 AM', '10 PM'), tel: '(561) 371-4782', img: 'store-irvine' }),
  s('newport-beach', 'US', OC, ['Newport Beach', 'نيوبورت بيتش'], '191 Riverside Ave, Unit C, Newport Beach, CA 92663', [-117.92, 33.62], { hours: daily('9:30 AM', '11 PM'), tel: '(949) 287-6124', img: 'store-newport' }), s('corona-del-mar', 'US', OC, ['Corona del Mar', 'كورونا ديل مار'], 'Corona del Mar, CA', [-117.87, 33.6]),
  s('san-diego', 'US', ['San Diego', 'سان دييغو'], ['Del Mar Highlands', 'ديل مار هايلاندز'], 'Del Mar Highlands Town Center, San Diego, CA', [-117.23, 32.95]),
  s('miami-worldcenter', 'US', MI, ['Miami Worldcenter', 'ميامي وورلد سنتر'], '851 NE 1st Ave, Miami, FL 33132', [-80.19, 25.78], { hours: ['Mon to Thu 11 AM to 12 AM, Fri to Sun 10 AM to 1 AM', 'الاثنين إلى الخميس 11 AM إلى 12 AM، الجمعة إلى الأحد 10 AM إلى 1 AM'], tel: '(305) 704-7441', img: 'store-miami', order: { DoorDash: 'https://www.doordash.com/store/go-greek-togo-miami-33972697/70980990/' } }),
  s('coconut-grove', 'US', MI, ['Coconut Grove', 'كوكونت غروف'], '3000 Florida Ave, Unit 114, Miami, FL 33133', [-80.24, 25.73], { hours: ['Sun to Thu 10 AM to 12 AM, Fri and Sat 10 AM to 1 AM', 'الأحد إلى الخميس 10 AM إلى 12 AM، الجمعة والسبت 10 AM إلى 1 AM'], tel: '(786) 391-2602', img: 'store-grove' }), s('dadeland', 'US', MI, ['Dadeland Mall', 'داديلاند مول'], 'Dadeland Mall, Miami, FL', [-80.31, 25.69]),
  s('st-petersburg', 'US', ['St. Petersburg', 'سانت بطرسبرغ'], ['The Sundial', 'ذا صن دايل'], 'The Sundial, St. Petersburg, FL', [-82.63, 27.77]),
  s('noho', 'US', ['New York', 'نيويورك'], ['NoHo', 'نوهو'], '683 Broadway, New York, NY 10012', [-73.99, 40.73], { hours: daily('11 AM', '11 PM'), tel: '(646) 429-9283', img: 'store-nyc' }),
  s('dallas', 'US', ['Dallas', 'دالاس'], ['Hillcrest', 'هيلكريست'], '6401 Hillcrest Ave, Suite 102, Dallas, TX', [-96.79, 32.84]), s('georgetown', 'US', ['Washington, DC', 'واشنطن'], ['Georgetown', 'جورج تاون'], 'Georgetown, Washington, DC', [-77.06, 38.91]),
  s('esplanade', 'SA', RI, ['The Esplanade', 'ذا إسبلاناد'], 'RPGH+F7X, Qurtubah, Riyadh 13248', [46.72, 24.82], { hours: ['Sat to Thu 9 AM to 4 AM, Fri 12:30 PM to 4 AM', 'السبت إلى الخميس 9 AM إلى 4 AM، الجمعة 12:30 PM إلى 4 AM'], img: 'store-saudi' }), s('panorama', 'SA', RI, ['Panorama Mall', 'بانوراما مول'], 'Al Mathar Ash Shamali, Riyadh 12271', [46.67, 24.69], { hours: ['Sat to Thu 9 AM to 1 AM, Fri 12 PM to 1 AM', 'السبت إلى الخميس 9 AM إلى 1 AM، الجمعة 12 PM إلى 1 AM'] }), s('alfaisal', 'SA', RI, ['Alfaisal University', 'جامعة الفيصل'], '8392 Prince Turki Bin Abdulaziz Al Awal Rd, Riyadh 12371', [46.67, 24.71], { hours: daily('7:30 AM', '6:30 PM') }), s('1364-mall', 'SA', RI, ['1364 Mall', '1364 مول'], '3652 Amr Aldamri, Al Safarat, Riyadh 12512', [46.62, 24.68], { hours: daily('9 AM', '12 AM') }), s('faisaliah', 'SA', RI, ['Al Faisaliah Mall', 'الفيصلية مول'], 'King Fahd Rd, Al Olaya, Riyadh', [46.68, 24.69], { hours: ['Sat to Thu 10 AM to 11 PM, Fri 2 PM to 11 PM', 'السبت إلى الخميس 10 AM إلى 11 PM، الجمعة 2 PM إلى 11 PM'] }), s('mamlaka', 'SA', RI, ['Al Mamlaka Social Dining', 'المملكة سوشال دايننغ'], 'Kingdom Centre, Olaya St, Riyadh', [46.67, 24.71], { hours: ['Sat to Thu 8 AM to 1 AM, Fri 1 PM to 1 AM', 'السبت إلى الخميس 8 AM إلى 1 AM، الجمعة 1 PM إلى 1 AM'] }), s('la-strada', 'SA', RI, ['La Strada', 'لا سترادا'], 'La Strada Yard, An Nuzhah, Riyadh 12472', [46.71, 24.76], { hours: daily('10 AM', '3 AM') }), s('roshn', 'SA', RI, ['Roshn Front', 'روشن فرونت'], '8793 King Khalid International Airport, Riyadh', [46.73, 24.84], { hours: daily('10 AM', '2 AM') }),
  s('bayfront', 'SA', KH, ['Go Greek Bayfront', 'غو غريك باي فرونت'], 'The corniche, Al Khobar', [50.22, 26.3]), s('khobar-x', 'SA', KH, ['Khobar X', 'الخبر إكس'], 'Prince Faisal Bin Fahd Rd, Al Hada, Al Khobar', [50.19, 26.27]), s('jewar', 'SA', KH, ['Jewar Harbour', 'جوار هاربر'], 'Al Sadafah, Al Khobar 34215', [50.21, 26.33]), s('la-paz', 'SA', ['Jeddah', 'جدة'], ['La Paz Plaza', 'لا باز بلازا'], 'Jeddah 23525', [39.13, 21.6], { soon: true }),
  s('arraya', 'KW', ['Kuwait City', 'مدينة الكويت'], ['Arraya Centre', 'مركز الراية'], 'Block 6, Alshuhada St, Kuwait City', [47.99, 29.37], { hours: daily('10 AM', '10 PM') }), s('al-arabi', 'KW', ['Kuwait City', 'مدينة الكويت'], ['Al Arabi Club', 'النادي العربي'], 'Al Arabi St, Mansouriya, Kuwait', [47.99, 29.36], { soon: true }),
  s('dubai-mall', 'AE', ['Dubai', 'دبي'], ['The Dubai Mall', 'دبي مول'], 'Second Floor, Mohammed Bin Rashid Blvd, Dubai', [55.28, 25.2]), s('al-wasl', 'AE', ['Dubai', 'دبي'], ['Al Wasl Road', 'شارع الوصل'], 'Umm Suqeim 2, Jumeirah, Dubai', [55.21, 25.15]),
  s('swefieh', 'JO', ['Amman', 'عمّان'], ['Swefieh Village', 'قرية الصويفية'], 'Swefieh Village, Amman', [35.86, 31.96]),
  s('mayfair', 'GB', ['London', 'لندن'], ['Mayfair', 'مايفير'], '36 South Molton St, Mayfair, London W1K 5RH', [-0.15, 51.51], { hours: daily('9 AM', '10 PM'), img: 'store-london' }),
];

export const timeline = [
  ['2012', ['Founded in Beverly Hills', 'التأسيس في بيفرلي هيلز']], ['2013', ['The first shop opens on Bedford Drive', 'افتتاح أول متجر في بيدفورد درايف']], ['2017', ['Santa Monica, across from the Pacific', 'سانتا مونيكا، مقابل المحيط الهادئ']], ['2021', ['Saudi Arabia, the first store abroad', 'السعودية، أول متجر خارج أمريكا']], ['2025', ['Florida begins at Miami Worldcenter', 'البداية في فلوريدا من ميامي']], ['2026', ['Dubai, New York, Amman and London', 'دبي ونيويورك وعمّان ولندن']],
];
export const press = [['SFGATE', 'https://www.sfgate.com/la/article/go-greek-expansion-22361798.php'], ['Los Angeles Times', 'https://www.latimes.com/socal/daily-pilot/news/story/2025-09-09/newport-beach-goes-greek-with-a-new-go-greek-yogurt-location'], ['Time Out', 'https://www.timeout.com/newyork/news/celeb-magnet-go-greek-yogurt-is-nycs-new-it-greek-yogurt-spot-041626'], ['Entrepreneur Middle East', 'https://mena.entrepreneur.com/leadership/the-100-tanja-subotic-co-founder-go-greek-yogurt/484784'], ['Filmfare Middle East', 'https://filmfaremiddleeast.com/ahead-of-the-curve-go-greek-yogurt-and-the-rise-of-a-global-obsession/']];
export const collabs = [[['Meredith Marks Caviar', 'ميريديث ماركس كافيار'], ['The Black Pearl Bowl: tart frozen yogurt, Ossetra caviar, Greek honey and a blini.', 'طبق اللؤلؤة السوداء: زبادي مثلج حامض وكافيار أوسيترا وعسل يوناني وبليني.']], [['YISE Beauty', 'YISE Beauty'], ['The Barrier Bowl, made with Molly Sims’ skincare brand.', 'طبق باريير مع علامة مولي سيمز للعناية بالبشرة.']], [['Kiehl’s', 'كيلز'], ['A limited frozen yogurt bowl.', 'طبق زبادي مثلج بإصدار محدود.']], [['McCormick', 'ماكورميك'], ['Black currant, its 2026 Flavor of the Year.', 'الكشمش الأسود، نكهة العام 2026 لديها.']]];
