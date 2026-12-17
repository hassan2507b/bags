// Single source of truth for the shop.
// Images live in /public/img as WebP. `hover` (optional) is shown when the card is hovered.

export const brands = [
  { slug: 'lv', name: 'Louis Vuitton', city: 'Paris', img: 'lv',
    blurb: 'Monogram canvas, Damier and Empreinte leather — travel heritage turned into everyday icons.' },
  { slug: 'prada', name: 'Prada', city: 'Milan', img: 'prada',
    blurb: 'Re-Nylon, soft suede and sharp leather: quiet, modern Italian minimalism.' },
  { slug: 'gucci', name: 'Gucci', city: 'Florence', img: 'gc',
    blurb: 'GG Supreme, Horsebit and Marmont — bold Florentine craft with a playful edge.' },
  { slug: 'chanel', name: 'Chanel', city: 'Paris', img: 'chanel',
    blurb: 'Quilted leather, chain straps and tweed. Timeless Parisian elegance.' },
  { slug: 'mk', name: 'Michael Kors', city: 'New York', img: 'mk',
    blurb: 'Polished American everyday luxury, from satchels to weekend duffles.' },
];

export const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]));

const list = [];
const add = (brand, gender, type, front, back, name, price, tag) =>
  list.push({
    id: `${brand}-${front}`,
    brand,
    gender, // 'women' | 'men'
    type, // 'bag' | 'wallet'
    name,
    price,
    img: front,
    hover: back || null,
    tag: tag || null,
  });

/* ---------------- Louis Vuitton ---------------- */
add('lv', 'women', 'bag', 'lv4', 'lv4-4', 'Alma Rose Gold Mirror Bag', 2850, 'Bestseller');
add('lv', 'women', 'bag', 'lv5', 'lv5-1', 'Floral Stripe Neverfull Tote', 2290);
add('lv', 'women', 'bag', 'lv9', 'lv9-1', 'Blue Epi Alma Handbag', 2750, 'New');
add('lv', 'women', 'bag', 'lv7', 'lv7-1', 'Denim Monogram Bucket Bag', 3100);
add('lv', 'women', 'bag', 'lv8', 'lv8-1', 'Denim Floral Backpack', 3950, 'New');
add('lv', 'women', 'bag', 'lv6', null, 'Black Curved Shoulder Bag', 2450);
add('lv', 'women', 'bag', 'lv6-1', null, 'Black Mini Baguette Bag', 1950);
add('lv', 'women', 'bag', 'women-bags-2', null, 'Speedy Empreinte Bandoulière', 2650);
add('lv', 'women', 'bag', 'women-bags-4', null, 'Nano Monogram Bucket Bag', 1850);
add('lv', 'women', 'bag', 'women-bag-5', null, 'Empreinte Bucket Bag', 2400);
add('lv', 'women', 'bag', 'women-bag-1', null, 'Navy Empreinte Pochette', 2100);
add('lv', 'women', 'bag', 'women-bag-3', null, 'Monogram Chain Pochette', 2300);
add('lv', 'women', 'wallet', 'wallet-6', null, 'Monogram Fox Passport Cover', 520);
add('lv', 'women', 'wallet', 'wallet-7', null, 'Burgundy Pocket Organizer', 430);
add('lv', 'men', 'bag', 'lv3', null, 'Damier Graphite Briefcase', 2650, 'Bestseller');
add('lv', 'men', 'bag', 'lv1', null, 'Monogram Canvas Tote', 2200);
add('lv', 'men', 'bag', 'lv2', null, 'Orange Shopper Tote', 1900);
add('lv', 'men', 'wallet', 'wallet-1', null, 'Green Monogram Passport Cover', 480);
add('lv', 'men', 'wallet', 'wallet-2', null, 'Black Phone Card Holder', 390);
add('lv', 'men', 'wallet', 'wallet-3', null, 'Black Slim Card Holder', 330);
add('lv', 'men', 'wallet', 'wallet-4', null, 'Khaki Monogram Pocket Organizer', 460);
add('lv', 'men', 'wallet', 'wallet-5', null, 'Monogram Magnetic Card Holder', 410);
add('lv', 'men', 'wallet', 'wallet-8', null, 'Damier Zip Card Holder', 360);

/* ---------------- Prada ---------------- */
add('prada', 'women', 'bag', 'prad1', null, 'Floral Print Mini Tote', 2250, 'New');
add('prada', 'women', 'bag', 'prad2', null, 'Black Drawstring Pouch', 1450);
add('prada', 'women', 'bag', 'prad3', null, 'Black Velvet Bucket Bag', 2150);
add('prada', 'women', 'bag', 'prad4', 'prad4-1', 'Taupe Leather Shoulder Bag', 2800, 'Bestseller');
add('prada', 'women', 'bag', 'prad5', null, 'Suede Shoulder Tote', 3200);
add('prada', 'women', 'bag', 'prad6', null, 'Fuchsia Satin Mini Bucket', 2600);
add('prada', 'women', 'bag', 'prad7', null, 'Tan Leather Tote', 3300);
add('prada', 'women', 'bag', 'prad8', null, 'Cream Leather Pouch Bag', 2700);
add('prada', 'men', 'bag', 'prad9', null, 'Re-Nylon Backpack', 2100, 'Bestseller');
add('prada', 'men', 'bag', 'prad11', null, 'Suede Duffle Bag', 2400);
add('prada', 'men', 'bag', 'prad12', null, 'Black Nylon Tote', 2050);
add('prada', 'men', 'bag', 'prad13', null, 'Re-Nylon Utility Shoulder Bag', 1700);
add('prada', 'men', 'bag', 'prada6', null, 'Canvas and Suede Tote', 3600);
add('prada', 'men', 'bag', 'prada7', null, 'Leather Briefcase', 3300);
add('prada', 'men', 'bag', 'prada9', null, 'Navy Technical Backpack', 2200);
add('prada', 'men', 'bag', 'prada10', null, 'Brown Leather Messenger', 2900);
add('prada', 'men', 'wallet', 'prada8', null, 'Black Leather Pouch', 950);

/* ---------------- Gucci ---------------- */
add('gucci', 'women', 'bag', 'gucci1', 'gucci2', 'GG Denim Web Tote', 2600, 'New');
add('gucci', 'women', 'bag', 'gucci3', 'gucci3-1', 'Horsebit 1955 Suede Shoulder Bag', 3300, 'Bestseller');
add('gucci', 'women', 'bag', 'gucci4', 'gucci4-1', 'Shearling Top-Handle Bag', 3800);
add('gucci', 'women', 'bag', 'gucci5', 'gucci5-1', 'Crystal GG Shoulder Bag', 5200);
add('gucci', 'women', 'bag', 'gucci6', 'gucci6-1', 'GG Marmont Green Shoulder Bag', 2600);
add('gucci', 'women', 'bag', 'gucci7', 'gucci7-1', 'GG Supreme Hobo Bag', 3100);
add('gucci', 'women', 'bag', 'gucci8', 'gucci8-1', 'GG Supreme Tote', 3400);
add('gucci', 'women', 'bag', 'gucci9', 'gucci9-1', 'Ophidia Mini Crossbody', 1950);
add('gucci', 'men', 'bag', 'guci1', 'guci1-1', 'Embossed Leather Messenger', 2450);
add('gucci', 'men', 'bag', 'guci2', 'guci2-1', 'Black Leather Backpack', 3200, 'Bestseller');
add('gucci', 'men', 'bag', 'guci3', 'guci3-1', 'Web Stripe Messenger', 2700);
add('gucci', 'men', 'bag', 'guci4', 'guci4-1', 'Lime Gradient Camera Bag', 1800, 'New');
add('gucci', 'men', 'bag', 'guci7', 'guci7-1', 'Lime Utility Crossbody', 2100);
add('gucci', 'men', 'wallet', 'guci5', 'guci5-1', 'Ophidia Card Case', 380);
add('gucci', 'men', 'wallet', 'guci6', 'guci6-1', 'GG Card Holder', 340);
add('gucci', 'men', 'wallet', 'guci8', 'guci8-1', 'Burgundy Zip-Around Wallet', 980);

/* ---------------- Chanel ---------------- */
add('chanel', 'women', 'bag', 'channel-1', null, 'Classic Quilted Flap Bag', 10800, 'Bestseller');
add('chanel', 'women', 'bag', 'chanel2', null, 'Beige Chain Flap Bag', 5400);
add('chanel', 'women', 'bag', 'chanel4', null, 'Printed Chain Flap Bag', 6100, 'New');
add('chanel', 'women', 'bag', 'chanel5', null, 'Denim Patchwork Flap Bag', 5900);
add('chanel', 'women', 'bag', 'chanel6', null, 'Grey Quilted Shopping Tote', 4800);
add('chanel', 'women', 'bag', 'chanel7', null, 'Lilac Quilted Backpack', 5600);
add('chanel', 'women', 'bag', 'chanel8', null, 'Yellow Drawstring Chain Bag', 4900);
add('chanel', 'women', 'bag', 'chanel9', null, 'Crochet Chain Bucket Bag', 5300);
add('chanel', 'women', 'bag', 'chanel14', null, 'Cream Quilted Bucket Bag', 4700);
add('chanel', 'women', 'bag', 'chanel15', null, 'Tweed Mini Backpack', 5200);
add('chanel', 'women', 'wallet', 'chabbel3', null, 'Two-Tone Wallet on Chain', 3200);
add('chanel', 'men', 'bag', 'chanel12', null, 'Grey Drawstring Backpack', 5100);
add('chanel', 'men', 'bag', 'chanel13', null, 'Black Quilted Backpack', 5800);
add('chanel', 'men', 'bag', 'chanel11', null, 'Black Chain Clutch', 2800);
add('chanel', 'men', 'wallet', 'chanel10', null, 'Black Quilted Zip Wallet', 1250);

/* ---------------- Michael Kors ---------------- */
add('mk', 'women', 'bag', 'mk1', 'mk1-1', 'Faux Fur Backpack', 298, 'New');
add('mk', 'women', 'bag', 'mk2', 'mk2-1', 'Croc-Embossed Train Case', 358);
add('mk', 'women', 'bag', 'mk3', 'mk3-1', 'Buckle Shoulder Bag', 278);
add('mk', 'women', 'bag', 'mk4', 'mk4-1', 'Logo Satchel', 398, 'Bestseller');
add('mk', 'women', 'bag', 'mk5', 'mk5-1', 'Leopard Hobo Bag', 348);
add('mk', 'women', 'bag', 'mk6', 'mk6-1', 'Leather Satchel', 378);
add('mk', 'women', 'bag', 'mk7', 'mk7-1', 'Leopard Baguette Bag', 298);
add('mk', 'women', 'bag', 'mk8', 'mk8-1', 'Logo Camera Crossbody', 258);
add('mk', 'men', 'bag', 'mk-11', null, 'Perforated Leather Crossbody (Burgundy)', 328);
add('mk', 'men', 'bag', 'mk-12', null, 'Perforated Leather Crossbody (Brown)', 328);
add('mk', 'men', 'bag', 'mk-13', null, 'Logo Sling Pack', 268);
add('mk', 'men', 'bag', 'mk-14', null, 'Suede Crossbody', 298);
add('mk', 'men', 'bag', 'mk-15', null, 'Logo Weekender Duffle', 448, 'Bestseller');
add('mk', 'men', 'bag', 'mk-16', null, 'Leather Backpack', 398);
add('mk', 'men', 'bag', 'mk-17', null, 'Metallic Duffle', 358);
add('mk', 'men', 'bag', 'mk-18', null, 'Logo Crossbody', 248);

export const products = list;
export const productById = Object.fromEntries(list.map((p) => [p.id, p]));

export const imgSrc = (name) => `/img/${name}.webp`;

// ---- search -------------------------------------------------------------
const words = (s) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
const index = list.map((p) => ({
  p,
  w: [
    ...words(p.name),
    ...words(brandBySlug[p.brand].name),
    p.brand,
    p.gender,
    p.type,
    p.type + 's',
    p.gender === 'women' ? 'womens' : 'mens',
  ],
}));

export function searchProducts(query, limit = Infinity) {
  const tokens = words(query);
  if (!tokens.length) return [];
  const out = [];
  for (const { p, w } of index) {
    if (tokens.every((t) => w.some((x) => x.startsWith(t)))) out.push(p);
    if (out.length >= limit) break;
  }
  return out;
}
