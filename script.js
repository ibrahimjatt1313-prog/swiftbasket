const PHOTOS = {
  // Electronics (9 unique items, 9 unique photos)
  headphones: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85",
  headset: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=85",
  earbuds: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=85",
  keyboard: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85",
  mouse: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=85",
  webcam: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=800&q=85",
  charger: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=85",
  speaker: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=85",
  powerbank: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=85",

  // Home & Kitchen (9 unique items, 9 unique photos)
  flask: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85",
  coffee: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85",
  kettle: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=85",
  jars: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=800&q=85",
  frenchPress: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=85",
  utensils: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=85",
  mug: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=85",
  blanket: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=85",
  diffuser: "https://images.unsplash.com/photo-1608571423902-eed79ad59a4e?auto=format&fit=crop&w=800&q=85",

  // Workspace (9 unique items, 9 unique photos)
  chair: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=800&q=85",
  deskSetup: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=85",
  lamp: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85",
  laptopStand: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=85",
  deskMat: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=85",
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=85",
  workspace: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=85",
  keyboardAlt: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=85",
  mouseAlt: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=85",

  // Study & Books (9 unique items, 9 unique photos)
  notebook: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=85",
  journal: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=85",
  pens: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=85",
  stationery: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=800&q=85",
  calculator: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=800&q=85",
  folder: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=85",
  planner: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=85",
  mic: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=85",
  ssd: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=800&q=85",

  // Fitness (9 unique items, 9 unique photos)
  yogaMat: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=800&q=85",
  gym: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=85",
  shaker: "https://images.unsplash.com/photo-1593095948071-474c5806975d?auto=format&fit=crop&w=800&q=85",
  watch: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=800&q=85",
  waterBottleAlt: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=85",
  runningShoe: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",
  sneakerAlt: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=85",
  sportswear: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=85",
  duffelBag: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85",

  // Accessories (9 unique items, 9 unique photos)
  backpack: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85",
  hoodie: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85",
  wallet: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85",
  sunglasses: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=85",
  beanie: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=85",
  cap: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=85",
  umbrella: "https://images.unsplash.com/photo-1534309466160-70b22cc6552c?auto=format&fit=crop&w=800&q=85",
  watchClassic: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=85",
  toteBag: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85"
};

const CATEGORY_ICONS = {
  "Electronics": "bi-cpu",
  "Home & Kitchen": "bi-house-heart",
  "Workspace": "bi-laptop",
  "Study & Books": "bi-book",
  "Fitness": "bi-activity",
  "Accessories": "bi-bag"
};

const PRODUCT_TEMPLATES = [
  // Electronics (9 unique items, 9 unique photos)
  { name: "AeroSound ANC Headphones", category: "Electronics", basePrice: 14990, compare: 19990, badge: "Deal", photo: PHOTOS.headphones, desc: "Wireless over-ear headphones with active noise cancellation and 40-hour battery life." },
  { name: "Studio Wireless Gaming Headset", category: "Electronics", basePrice: 12400, compare: 14500, badge: "Gaming", photo: PHOTOS.headset, desc: "Low-latency wireless headset with detachable boom mic and cushioned ear cups." },
  { name: "Open-Ear Sport Earbuds", category: "Electronics", basePrice: 8600, compare: null, badge: "Sport", photo: PHOTOS.earbuds, desc: "Sweat-resistant wireless earbuds with secure fit for running and outdoor training." },
  { name: "Minimalist Mechanical Keyboard 75%", category: "Electronics", basePrice: 16500, compare: null, badge: "Popular", photo: PHOTOS.keyboard, desc: "Compact 75% mechanical keyboard with tactile switches and detachable USB-C cable." },
  { name: "Wireless Precision Mouse", category: "Electronics", basePrice: 5400, compare: 6400, badge: "Deal", photo: PHOTOS.mouse, desc: "Ergonomic wireless mouse with adjustable DPI, quiet clicks, and long battery life." },
  { name: "1080p Full HD Webcam", category: "Electronics", basePrice: 8800, compare: null, badge: "HD Video", photo: PHOTOS.webcam, desc: "Plug-and-play full HD webcam with built-in microphone for classes and video calls." },
  { name: "USB-C 100W GaN Fast Charger", category: "Electronics", basePrice: 7900, compare: 9500, badge: "Fast Charge", photo: PHOTOS.charger, desc: "High-efficiency GaN multi-port charger for laptops, tablets, and smartphones." },
  { name: "Portable Bluetooth Speaker", category: "Electronics", basePrice: 9200, compare: null, badge: "Audio", photo: PHOTOS.speaker, desc: "Compact wireless speaker with balanced sound and water-resistant housing." },
  { name: "20,000mAh PD Power Bank", category: "Electronics", basePrice: 8400, compare: 9900, badge: "20,000mAh", photo: PHOTOS.powerbank, desc: "High-capacity power bank with fast USB-C output for travel and daily backup." },

  // Home & Kitchen (9 unique items, 9 unique photos)
  { name: "Insulated Steel Flask 1L", category: "Home & Kitchen", basePrice: 4200, compare: 5200, badge: "1 Liter", photo: PHOTOS.flask, desc: "Double-wall vacuum insulated stainless steel flask for hot and cold drinks." },
  { name: "Pour-Over Glass Coffee Carafe", category: "Home & Kitchen", basePrice: 5850, compare: null, badge: "Coffee", photo: PHOTOS.coffee, desc: "Heat-resistant borosilicate glass server for clean pour-over coffee." },
  { name: "Stainless Electric Kettle 1.7L", category: "Home & Kitchen", basePrice: 7200, compare: 8500, badge: "1.7 Liter", photo: PHOTOS.kettle, desc: "Fast-boiling kettle with automatic shut-off and cordless base." },
  { name: "Glass Airtight Storage Jars (Set of 4)", category: "Home & Kitchen", basePrice: 4400, compare: null, badge: "4-Piece", photo: PHOTOS.jars, desc: "Clear pantry jars with sealed lids for tea, coffee, grains, and snacks." },
  { name: "French Press Coffee Maker 800ml", category: "Home & Kitchen", basePrice: 4900, compare: 5700, badge: "800ml", photo: PHOTOS.frenchPress, desc: "Stainless frame plunger brewer for rich coffee or loose-leaf tea." },
  { name: "Kitchen Utensil Set (6 pcs)", category: "Home & Kitchen", basePrice: 3350, compare: null, badge: "6-Piece", photo: PHOTOS.utensils, desc: "Heat-resistant spatulas, spoons, and ladle safe for non-stick cookware." },
  { name: "Ceramic Mug Duo (350ml)", category: "Home & Kitchen", basePrice: 2400, compare: null, badge: "Set of 2", photo: PHOTOS.mug, desc: "Glazed stoneware mugs with comfortable handles for daily tea or coffee." },
  { name: "Woven Cotton Throw Blanket", category: "Home & Kitchen", basePrice: 5600, compare: 6800, badge: "Cozy", photo: PHOTOS.blanket, desc: "Soft textured throw for sofas, beds, and cool evenings." },
  { name: "Aromatic Reed Diffuser Set", category: "Home & Kitchen", basePrice: 2750, compare: null, badge: "Home Scent", photo: PHOTOS.diffuser, desc: "Long-lasting room fragrance diffuser with natural reeds." },

  // Workspace (9 unique items, 9 unique photos)
  { name: "Ergonomic Mesh Task Chair", category: "Workspace", basePrice: 34500, compare: 39000, badge: "Ergonomic", photo: PHOTOS.chair, desc: "Breathable mesh backrest, lumbar support, and smooth height adjustment." },
  { name: "Dual-Screen Desk Setup Kit", category: "Workspace", basePrice: 8600, compare: null, badge: "Desk Kit", photo: PHOTOS.deskSetup, desc: "Clean workstation essentials designed for multi-tasking and organized desks." },
  { name: "Dimmable LED Study Lamp", category: "Workspace", basePrice: 4950, compare: null, badge: "Study Lamp", photo: PHOTOS.lamp, desc: "Adjustable brightness and color modes for reading and coding desks." },
  { name: "Laptop & Display Stand", category: "Workspace", basePrice: 4300, compare: null, badge: "Display Stand", photo: PHOTOS.laptopStand, desc: "Elevates your screen for comfortable posture and cleaner desk airflow." },
  { name: "Extended Desk Mat (90x40cm)", category: "Workspace", basePrice: 3200, compare: 3900, badge: "90x40cm", photo: PHOTOS.deskMat, desc: "Smooth surface desk mat protecting tabletops and supporting mouse glide." },
  { name: "Executive Office Desk Organizer", category: "Workspace", basePrice: 8450, compare: null, badge: "Office Set", photo: PHOTOS.office, desc: "Clean workspace essentials suited for modern study and office desks." },
  { name: "Planning & Meeting Board Kit", category: "Workspace", basePrice: 7100, compare: null, badge: "Planning", photo: PHOTOS.workspace, desc: "Clean board setup for project notes, sprints, and study schedules." },
  { name: "Tenkeyless Aluminum Keyboard", category: "Workspace", basePrice: 18900, compare: 21500, badge: "TKL", photo: PHOTOS.keyboardAlt, desc: "Brushed frame tenkeyless keyboard built for fast typing and clean desk space." },
  { name: "Vertical Ergonomic Trackball Mouse", category: "Workspace", basePrice: 7600, compare: null, badge: "Trackball", photo: PHOTOS.mouseAlt, desc: "Wrist-friendly mouse designed to reduce forearm strain during long hours." },

  // Study & Books (9 unique items, 9 unique photos)
  { name: "Dot-Grid Hardcover Notebook", category: "Study & Books", basePrice: 1850, compare: null, badge: "A5 Dot-Grid", photo: PHOTOS.notebook, desc: "Thick acid-free pages suitable for notes, sketches, and planners." },
  { name: "Spiral Engineering Lab Pad", category: "Study & Books", basePrice: 1450, compare: null, badge: "Lab Pad", photo: PHOTOS.journal, desc: "Ruled notebook built for coursework, formulas, and problem sets." },
  { name: "Fine-Line Gel Pen Set (4 Colors)", category: "Study & Books", basePrice: 1350, compare: 1700, badge: "Gel Pens", photo: PHOTOS.pens, desc: "Smooth 0.5mm pens with quick-drying ink for clean handwritten notes." },
  { name: "Study Highlighters & Markers", category: "Study & Books", basePrice: 1250, compare: null, badge: "Markers", photo: PHOTOS.stationery, desc: "Color markers that do not bleed through standard study pages." },
  { name: "Scientific Calculator FX-Series", category: "Study & Books", basePrice: 3900, compare: 4500, badge: "Scientific", photo: PHOTOS.calculator, desc: "Multi-line display calculator for math, statistics, and engineering." },
  { name: "Assignment & Exam Folder Set", category: "Study & Books", basePrice: 1700, compare: null, badge: "Organizer", photo: PHOTOS.folder, desc: "Keeps printed sheets, notes, and handouts neatly sorted." },
  { name: "Weekly Academic Planner", category: "Study & Books", basePrice: 2100, compare: null, badge: "Planner", photo: PHOTOS.planner, desc: "Structured weekly layout for lectures, deadlines, and study targets." },
  { name: "USB Condenser Lecture Mic", category: "Study & Books", basePrice: 11200, compare: 13000, badge: "Lecture Mic", photo: PHOTOS.mic, desc: "Cardioid desktop microphone for clear recordings, lectures, and study notes." },
  { name: "Portable NVMe SSD Enclosure", category: "Study & Books", basePrice: 4700, compare: null, badge: "Study Backup", photo: PHOTOS.ssd, desc: "Tool-free aluminum SSD case for external study backups and project files." },

  // Fitness (9 unique items, 9 unique photos)
  { name: "High-Density Yoga & Fitness Mat", category: "Fitness", basePrice: 4600, compare: 5500, badge: "6mm Mat", photo: PHOTOS.yogaMat, desc: "Non-slip cushioned exercise mat with carry strap for home workouts." },
  { name: "Strength & Conditioning Training Kit", category: "Fitness", basePrice: 5400, compare: 6400, badge: "Training", photo: PHOTOS.gym, desc: "Essential home workout gear for strength, mobility, and conditioning." },
  { name: "Protein Shaker Bottle 700ml", category: "Fitness", basePrice: 1850, compare: null, badge: "700ml", photo: PHOTOS.shaker, desc: "Leakproof gym shaker bottle for shakes, electrolytes, and water." },
  { name: "Smart Fitness Band", category: "Fitness", basePrice: 6200, compare: null, badge: "Tracker", photo: PHOTOS.watch, desc: "Lightweight wrist tracker for step count, sleep tracking, and workout reminders." },
  { name: "Daily Hydration Sport Bottle", category: "Fitness", basePrice: 2100, compare: null, badge: "Hydration", photo: PHOTOS.waterBottleAlt, desc: "Easy-carry bottle for gym sessions, walks, and sports practice." },
  { name: "Road Running Trainers", category: "Fitness", basePrice: 9400, compare: 11000, badge: "Running", photo: PHOTOS.runningShoe, desc: "Cushioned running shoes designed for daily track and road workouts." },
  { name: "Cross-Training Athletic Shoes", category: "Fitness", basePrice: 8900, compare: null, badge: "Athletic", photo: PHOTOS.sneakerAlt, desc: "Stable footwear suited for gym sessions, brisk walks, and mobility drills." },
  { name: "Active Training Apparel Set", category: "Fitness", basePrice: 5200, compare: null, badge: "Activewear", photo: PHOTOS.sportswear, desc: "Breathable workout wear built for comfort during exercise routines." },
  { name: "Gym & Track Duffel Bag", category: "Fitness", basePrice: 6700, compare: 7800, badge: "Duffel", photo: PHOTOS.duffelBag, desc: "Spacious bag for workout clothes, shoes, bottle, and training gear." },

  // Accessories (9 unique items, 9 unique photos)
  { name: "Everyday Commuter Backpack 24L", category: "Accessories", basePrice: 9800, compare: null, badge: "24 Liter", photo: PHOTOS.backpack, desc: "Water-resistant backpack with padded laptop sleeve and side pockets." },
  { name: "Heavyweight Cotton Hoodie", category: "Accessories", basePrice: 6400, compare: 7500, badge: "Fleece", photo: PHOTOS.hoodie, desc: "Warm brushed-fleece pullover hoodie for daily wear and travel." },
  { name: "Slim RFID Card Holder Wallet", category: "Accessories", basePrice: 2800, compare: 3400, badge: "Slim Wallet", photo: PHOTOS.wallet, desc: "Minimal front-pocket wallet holding cards, IDs, and folded bills." },
  { name: "Polarized UV400 Sunglasses", category: "Accessories", basePrice: 4200, compare: null, badge: "UV400", photo: PHOTOS.sunglasses, desc: "Lightweight frames with glare-reducing polarized lenses for outdoor days." },
  { name: "Ribbed Knit Beanie Cap", category: "Accessories", basePrice: 1650, compare: null, badge: "Winter", photo: PHOTOS.beanie, desc: "Soft stretch knit cap for cold mornings and evening walks." },
  { name: "Classic Cotton Baseball Cap", category: "Accessories", basePrice: 1950, compare: null, badge: "Adjustable", photo: PHOTOS.cap, desc: "Six-panel cap with curved brim and adjustable back strap." },
  { name: "Auto-Open Windproof Umbrella", category: "Accessories", basePrice: 2700, compare: null, badge: "Windproof", photo: PHOTOS.umbrella, desc: "Compact travel umbrella with reinforced ribs and one-hand open button." },
  { name: "Classic Analog Wristwatch", category: "Accessories", basePrice: 7500, compare: 8900, badge: "Wristwatch", photo: PHOTOS.watchClassic, desc: "Clean everyday watch with durable strap and clear dial." },
  { name: "Canvas Carry Tote Bag", category: "Accessories", basePrice: 3450, compare: null, badge: "Tote Bag", photo: PHOTOS.toteBag, desc: "Durable shoulder tote for daily errands, books, and weekend outings." }
];

function buildUniqueProducts(templates) {
  return templates.map((item, idx) => ({
    id: idx + 1,
    name: item.name,
    category: item.category,
    price: item.basePrice,
    compareAtPrice: item.compare,
    stock: 5 + ((idx * 7) % 26),
    badge: item.badge,
    image: item.photo,
    description: item.desc
  }));
}

const PRODUCTS = buildUniqueProducts(PRODUCT_TEMPLATES); // 54 unique items, 54 unique photos
const ITEMS_PER_PAGE = 12; // up to 3 rows x 4 cards

const COUPONS = {
  SAVE10: { type: "percent", value: 0.10, label: "10% off applied" },
  BASKET500: { type: "flat", value: 500, minSubtotal: 5000, label: "Rs. 500 off orders Rs. 5,000+" }
};

const CART_KEY = "swiftbasket_pkr_cart_v1";
const ORDERS_KEY = "swiftbasket_pkr_orders_v1";

let state = {
  category: "All",
  search: "",
  sort: "featured",
  page: 1,
  couponCode: null,
  cart: loadJson(CART_KEY, []),
  orders: loadJson(ORDERS_KEY, [])
};

function formatPKR(amount) {
  return `Rs. ${Math.round(Number(amount || 0)).toLocaleString("en-PK")}`;
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
}

function saveOrders() {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(state.orders));
}

function showAlert(message, type = "success") {
  const banner = document.getElementById("alertBanner");
  const text = document.getElementById("alertText");
  banner.className = `alert alert-${type} alert-dismissible fade show`;
  text.textContent = message;
}

function hideAlert() {
  const banner = document.getElementById("alertBanner");
  banner.className = "alert alert-success alert-dismissible fade d-none";
}

function renderCategories() {
  const container = document.getElementById("categoryFilters");
  const categories = ["All", ...new Set(PRODUCTS.map((p) => p.category))];

  container.innerHTML = categories
    .map((cat) => {
      const active = state.category === cat ? "btn-primary" : "btn-outline-secondary";
      return `<button type="button" class="btn btn-sm ${active}" onclick="setCategory('${cat}')">${cat}</button>`;
    })
    .join("");
}

function getFilteredProducts() {
  let list = PRODUCTS.filter((item) => {
    const matchesCategory = state.category === "All" || item.category === state.category;
    const query = state.search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === "name-asc") {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  }

  return list;
}

function renderPagination(totalItems) {
  const listEl = document.getElementById("paginationList");
  const infoEl = document.getElementById("pageInfo");
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));

  if (state.page > totalPages) {
    state.page = totalPages;
  }

  infoEl.textContent = `Page ${state.page} of ${totalPages}`;

  if (totalItems === 0) {
    listEl.innerHTML = "";
    return;
  }

  let html = `
    <li class="page-item ${state.page === 1 ? "disabled" : ""}">
      <button class="page-link" onclick="goToPage(${state.page - 1})">Previous</button>
    </li>`;

  for (let p = 1; p <= totalPages; p++) {
    html += `
      <li class="page-item ${p === state.page ? "active" : ""}">
        <button class="page-link" onclick="goToPage(${p})">${p}</button>
      </li>`;
  }

  html += `
    <li class="page-item ${state.page === totalPages ? "disabled" : ""}">
      <button class="page-link" onclick="goToPage(${state.page + 1})">Next</button>
    </li>`;

  listEl.innerHTML = html;
}

function goToPage(pageNum) {
  state.page = Math.max(1, pageNum);
  renderProducts();
  document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const countEl = document.getElementById("resultCount");
  const filtered = getFilteredProducts();

  countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="col-12 text-center py-5">
        <p class="text-muted fs-5 mb-3">No matching products found.</p>
        <button class="btn btn-primary" onclick="setCategory('All')">Show All Products</button>
      </div>`;
    renderPagination(0);
    return;
  }

  const startIndex = (state.page - 1) * ITEMS_PER_PAGE;
  const pageItems = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  grid.innerHTML = pageItems
    .map((p) => {
      const oldPriceHtml = p.compareAtPrice
        ? `<span class="sb-price-old">${formatPKR(p.compareAtPrice)}</span>`
        : "";
      const fallbackIcon = CATEGORY_ICONS[p.category] || "bi-bag";
      return `
        <div class="col-sm-6 col-lg-3 d-flex">
          <div class="card sb-product-card w-100">
            <div class="sb-product-thumb">
              <span class="badge bg-dark position-absolute top-0 start-0 m-2" style="z-index:2;">${p.badge}</span>
              <img
                src="${p.image}"
                alt="${p.name}"
                class="sb-product-img"
                onerror="this.style.display='none'; this.nextElementSibling.classList.remove('d-none');"
              />
              <div class="sb-img-fallback d-none"><i class="bi ${fallbackIcon}"></i></div>
            </div>
            <div class="sb-card-body">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="text-muted small">${p.category}</span>
                <button type="button" class="btn btn-link btn-sm p-0 text-decoration-none" onclick="openQuickView(${p.id})">
                  <i class="bi bi-eye me-1"></i>Details
                </button>
              </div>
              <h6 class="sb-product-title fw-bold">${p.name}</h6>
              <div class="sb-price-row">
                <span class="fs-6 fw-bold text-primary">${formatPKR(p.price)}</span>
                ${oldPriceHtml}
              </div>
              <p class="small text-success mb-3">
                <i class="bi bi-check-circle-fill me-1"></i>${p.stock} in stock
              </p>
              <button class="btn btn-primary mt-auto w-100" onclick="addToCart(${p.id})">
                <i class="bi bi-cart-plus me-1"></i>Add to Cart
              </button>
            </div>
          </div>
        </div>`;
    })
    .join("");

  renderPagination(filtered.length);
}

function openQuickView(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  document.getElementById("pmTitle").textContent = p.badge;
  document.getElementById("pmCategory").textContent = p.category;
  document.getElementById("pmName").textContent = p.name;
  document.getElementById("pmDesc").textContent = p.description;
  document.getElementById("pmPrice").textContent = formatPKR(p.price);
  document.getElementById("pmCompare").textContent = p.compareAtPrice ? formatPKR(p.compareAtPrice) : "";
  document.getElementById("pmStock").innerHTML = `<i class="bi bi-check-circle-fill me-1"></i>${p.stock} units available`;

  const img = document.getElementById("pmImg");
  const fallback = document.getElementById("pmFallback");
  const fallbackIcon = document.getElementById("pmFallbackIcon");
  img.style.display = "block";
  fallback.classList.add("d-none");
  fallbackIcon.className = `bi ${CATEGORY_ICONS[p.category] || "bi-bag"}`;
  img.src = p.image;
  img.alt = p.name;

  const qtyInput = document.getElementById("pmQty");
  qtyInput.max = p.stock;
  qtyInput.value = 1;

  const addBtn = document.getElementById("pmAddBtn");
  addBtn.onclick = () => {
    const qty = Math.max(1, Math.min(p.stock, parseInt(qtyInput.value || "1", 10)));
    addToCart(p.id, qty);
    const modal = bootstrap.Modal.getInstance(document.getElementById("productModal"));
    if (modal) modal.hide();
  };

  new bootstrap.Modal(document.getElementById("productModal")).show();
}

function calculateTotals() {
  const subtotal = state.cart.reduce((sum, entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.productId);
    return product ? sum + product.price * entry.qty : sum;
  }, 0);

  let discount = 0;
  let couponStatus = "";

  if (state.couponCode && COUPONS[state.couponCode]) {
    const coupon = COUPONS[state.couponCode];
    if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
      couponStatus = `Add ${formatPKR(coupon.minSubtotal - subtotal)} more to unlock ${state.couponCode}.`;
    } else if (coupon.type === "percent") {
      discount = subtotal * coupon.value;
      couponStatus = `${state.couponCode} active: ${coupon.label}.`;
    } else if (coupon.type === "flat") {
      discount = Math.min(coupon.value, subtotal);
      couponStatus = `${state.couponCode} active: ${coupon.label}.`;
    }
  }

  const total = Math.max(0, subtotal - discount);
  return { subtotal, discount, total, couponStatus };
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const badge = document.getElementById("cartCountBadge");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const clearBtn = document.getElementById("clearCartBtn");
  const couponMsg = document.getElementById("couponMessage");

  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalQty;
  checkoutBtn.disabled = state.cart.length === 0;
  clearBtn.classList.toggle("d-none", state.cart.length === 0);

  if (!state.cart.length) {
    container.innerHTML = `
      <div class="text-center text-muted py-5">
        <i class="bi bi-cart-x fs-1 d-block mb-2"></i>
        Your cart is empty.
      </div>`;
  } else {
    container.innerHTML = state.cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product) return "";
        return `
          <div class="sb-cart-item">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <div>
                <div class="fw-semibold small">${product.name}</div>
                <div class="text-muted small">${formatPKR(product.price)} each</div>
              </div>
              <button class="btn btn-sm btn-link text-danger p-0" onclick="removeFromCart(${product.id})" title="Remove">
                <i class="bi bi-trash"></i>
              </button>
            </div>
            <div class="d-flex justify-content-between align-items-center mt-2">
              <div class="btn-group btn-group-sm">
                <button class="btn btn-outline-secondary" onclick="updateQty(${product.id}, -1)">-</button>
                <button class="btn btn-outline-secondary disabled" style="color:#0f172a;opacity:1;">${entry.qty}</button>
                <button class="btn btn-outline-secondary" onclick="updateQty(${product.id}, 1)">+</button>
              </div>
              <span class="fw-semibold small">${formatPKR(product.price * entry.qty)}</span>
            </div>
          </div>`;
      })
      .join("");
  }

  const { subtotal, discount, total, couponStatus } = calculateTotals();
  document.getElementById("cartSubtotal").textContent = formatPKR(subtotal);
  document.getElementById("cartDiscount").textContent = `-${formatPKR(discount)}`;
  document.getElementById("cartTotal").textContent = formatPKR(total);

  couponMsg.className = discount > 0 ? "small text-success fw-semibold mb-3" : "small text-muted mb-3";
  couponMsg.textContent = couponStatus;
}

function addToCart(productId, qtyToAdd = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.productId === productId);
  const currentQty = existing ? existing.qty : 0;

  if (currentQty + qtyToAdd > product.stock) {
    showAlert(`Only ${product.stock} units of "${product.name}" are available.`, "warning");
    return;
  }

  if (existing) {
    existing.qty += qtyToAdd;
  } else {
    state.cart.push({ productId, qty: qtyToAdd });
  }

  saveCart();
  renderCart();
  showAlert(`Added ${qtyToAdd} x "${product.name}" to cart.`);
}

function updateQty(productId, delta) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const entry = state.cart.find((item) => item.productId === productId);
  if (!product || !entry) return;

  const nextQty = entry.qty + delta;
  if (nextQty <= 0) {
    removeFromCart(productId);
    return;
  }
  if (nextQty > product.stock) {
    showAlert(`Maximum stock reached (${product.stock}) for "${product.name}".`, "warning");
    return;
  }

  entry.qty = nextQty;
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.productId !== productId);
  saveCart();
  renderCart();
}

function clearCart() {
  state.cart = [];
  state.couponCode = null;
  document.getElementById("couponInput").value = "";
  saveCart();
  renderCart();
}

function applyCoupon() {
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  if (!code) {
    state.couponCode = null;
    renderCart();
    return;
  }
  if (!COUPONS[code]) {
    showAlert(`Invalid promo code "${code}". Try SAVE10 or BASKET500.`, "danger");
    return;
  }
  state.couponCode = code;
  renderCart();
  showAlert(`Promo code ${code} applied.`);
}

function quickApplyCoupon(code) {
  document.getElementById("couponInput").value = code;
  applyCoupon();
}

function setCategory(category) {
  state.category = category;
  state.page = 1;
  renderCategories();
  renderProducts();
}

function openCheckoutModal() {
  const { subtotal, discount, total } = calculateTotals();
  document.getElementById("modalSubtotal").textContent = formatPKR(subtotal);
  document.getElementById("modalDiscount").textContent = `-${formatPKR(discount)}`;
  document.getElementById("modalTotal").textContent = formatPKR(total);

  new bootstrap.Modal(document.getElementById("checkoutModal")).show();
}

function completeOrder(event) {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const city = document.getElementById("customerCity").value;
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const payment = document.getElementById("paymentMethod").value;
  const { subtotal, discount, total } = calculateTotals();

  const itemsSummary = state.cart
    .map((c) => {
      const p = PRODUCTS.find((prod) => prod.id === c.productId);
      return p ? `${p.name} x${c.qty}` : null;
    })
    .filter(Boolean);

  const orderRecord = {
    id: `SB-${Date.now().toString().slice(-6)}`,
    date: new Date().toLocaleString("en-PK"),
    customer: name,
    city,
    phone,
    address,
    payment,
    subtotal,
    discount,
    total,
    items: itemsSummary
  };

  state.orders.unshift(orderRecord);
  saveOrders();
  renderOrdersBadge();

  state.cart = [];
  state.couponCode = null;
  document.getElementById("couponInput").value = "";
  saveCart();
  renderCart();

  const modalEl = document.getElementById("checkoutModal");
  const modalInstance = bootstrap.Modal.getInstance(modalEl);
  if (modalInstance) modalInstance.hide();

  document.getElementById("checkoutForm").reset();
  showAlert(`Order ${orderRecord.id} placed for ${name} (${city}) — Total: ${formatPKR(total)}.`);
}

function renderOrdersBadge() {
  document.getElementById("ordersCountBadge").textContent = state.orders.length;
}

function openOrdersModal() {
  const body = document.getElementById("ordersListBody");
  if (!state.orders.length) {
    body.innerHTML = `<p class="text-muted text-center py-4 mb-0">No orders placed yet.</p>`;
  } else {
    body.innerHTML = state.orders
      .map(
        (o) => `
          <div class="border rounded-3 p-3 mb-3">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <strong>Order #${o.id}</strong>
              <span class="badge bg-success">${o.payment}</span>
            </div>
            <div class="small text-muted mb-2">${o.date} · ${o.customer} (${o.city}) · ${o.phone}</div>
            <div class="small mb-2"><strong>Items:</strong> ${o.items.join(", ")}</div>
            <div class="d-flex justify-content-between small border-top pt-2">
              <span>Discount: -${formatPKR(o.discount)}</span>
              <strong>Total: ${formatPKR(o.total)}</strong>
            </div>
          </div>`
      )
      .join("");
  }
  new bootstrap.Modal(document.getElementById("ordersModal")).show();
}

function clearOrders() {
  state.orders = [];
  saveOrders();
  renderOrdersBadge();
  openOrdersModal();
}

function openAiModal() {
  new bootstrap.Modal(document.getElementById("aiModal")).show();
}

async function sendAiQuestion(event) {
  event.preventDefault();
  const input = document.getElementById("aiPromptInput");
  const box = document.getElementById("aiResponseBox");
  const btn = document.getElementById("aiSubmitBtn");
  const message = input.value.trim();
  if (!message) return;

  const catalogSummary = PRODUCTS
    .map((p) => `${p.name} (${p.category}, ${formatPKR(p.price)})`)
    .join("; ");

  btn.disabled = true;
  box.textContent = "Thinking...";

  try {
    const res = await fetch("/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, catalog_summary: catalogSummary })
    });
    const data = await res.json();
    if (!res.ok) {
      box.textContent = `Error: ${data.error || "Failed to reach server.py"}`;
    } else {
      box.textContent = data.reply;
    }
  } catch {
    box.textContent = "Could not reach /api/assistant. Make sure server.py is running on http://127.0.0.1:5000.";
  } finally {
    btn.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    state.page = 1;
    renderProducts();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    state.page = 1;
    renderProducts();
  });

  renderCategories();
  renderProducts();
  renderCart();
  renderOrdersBadge();
});