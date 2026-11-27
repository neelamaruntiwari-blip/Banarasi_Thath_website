const sprite = (file, tile) => ({
  file,
  x: ['0%', '50%', '100%'][tile % 3],
  y: ['0%', '50%', '100%'][Math.floor(tile / 3)],
});

const chaat = 'assets/menu/chaat-sprite-v1.png';
const southIndian = 'assets/menu/south-indian-sprite-v1.png';
const parathaMomos = 'assets/menu/paratha-momos-sprite-v1.png';
const chinese = 'assets/menu/chinese-sprite-v1.png';
const specials = 'assets/menu/banarasi-snacks-sprite-v1.png';
const cafe = 'assets/menu/cafe-sprite-v1.png';
const extra = 'assets/menu/extra-snacks-sprite-v1.png';

let dishes = [
  ['Banarasi Tamatar Chaat', 'Chaat', '₹90', 'Chatpata|Veg|Bestseller', sprite(chaat, 0)],
  ['Banarasi Aloo Tikki', 'Chaat', '₹50', 'Chatpata|Veg', sprite(chaat, 1)],
  ['Banarasi Palak Patta Chaat', 'Chaat', '₹60 (4 pcs)', 'Crispy|Veg', sprite(chaat, 2)],
  ['Banarasi Chena Dahi Bada', 'Chaat', '₹70 (2 pcs)', 'Light|Veg', sprite(chaat, 3)],
  ['Banarasi Kachori', 'Chaat', '₹60 (2 pcs)', 'Crispy|Veg|Bestseller', sprite(chaat, 4)],
  ['Banarasi Dahi Phulki', 'Chaat', '₹40 (5 pcs)', 'Light|Veg', sprite(chaat, 5)],
  ['Banarasi Phulki', 'Chaat', '₹40 (6 pcs)', 'Chatpata|Veg', sprite(chaat, 6)],
  ['Banarasi Imarti', 'Chaat', '₹60 (1 pc)', 'Meetha|Veg', sprite(chaat, 7)],
  ['Banarasi Kesar Malai Imarti', 'Chaat', '₹100 (1 pc)', 'Meetha|Veg', sprite(chaat, 8)],
  ['Banarasi Plain Dosa', 'South Indian', '₹70', 'Veg', sprite(southIndian, 0)],
  ['Banarasi Masala Dosa', 'South Indian', '₹90', 'Veg|Bestseller', sprite(southIndian, 1)],
  ['Banarasi Paneer Dosa', 'South Indian', '₹120', 'Veg', sprite(southIndian, 2)],
  ['Banarasi Special Dosa', 'South Indian', '₹150', 'Veg', sprite(southIndian, 3)],
  ['Banarasi Vada Sambar', 'South Indian', '₹40 (2 pcs)', 'Veg', sprite(southIndian, 4)],
  ['Banarasi Idli Sambar', 'South Indian', '₹40 (2 pcs)', 'Veg', sprite(southIndian, 5)],
  ['Banarasi Veg Uttapam', 'South Indian', '₹50', 'Veg', sprite(southIndian, 6)],
  ['Banarasi Butter Uttapam', 'South Indian', '₹60', 'Veg', sprite(southIndian, 7)],
  ['Banarasi French Fries', 'South Indian', '₹50', 'Crispy|Veg', sprite(southIndian, 8)],
  ['Aloo Paratha with Curd', 'Paratha & Bhature', '₹120 (2 pcs)', 'Veg', sprite(parathaMomos, 0)],
  ['Onion Paratha with Curd', 'Paratha & Bhature', '₹120 (2 pcs)', 'Veg', sprite(parathaMomos, 1)],
  ['Cheese Paratha with Curd', 'Paratha & Bhature', '₹120 (2 pcs)', 'Veg', sprite(parathaMomos, 2)],
  ['Paneer Paratha with Curd', 'Paratha & Bhature', '₹120 (2 pcs)', 'Veg', sprite(parathaMomos, 3)],
  ['Chole Bhature', 'Paratha & Bhature', '₹80 (2 pcs)', 'Veg|Bestseller', sprite(parathaMomos, 4)],
  ['Cheese Momos', 'Momos', '₹100 (6 pcs)', 'Veg', sprite(parathaMomos, 5)],
  ['Veg Crunchy Momos', 'Momos', '₹90 (6 pcs)', 'Crispy|Veg', sprite(parathaMomos, 6)],
  ['Veg Momos', 'Momos', '₹60 (6 pcs)', 'Veg', sprite(parathaMomos, 7)],
  ['Paneer Momos', 'Momos', '₹100 (6 pcs)', 'Veg', sprite(parathaMomos, 8)],
  ['Banarasi Veg Fried Rice', 'Chinese', '₹90', 'Veg', sprite(chinese, 0)],
  ['Banarasi Desi Chowmein', 'Chinese', '₹90', 'Spicy|Veg', sprite(chinese, 1)],
  ['Banarasi Hakka Noodles', 'Chinese', '₹90', 'Spicy|Veg', sprite(chinese, 2)],
  ['Banarasi Chilli Paneer Dry', 'Chinese', '₹120 (12 pcs)', 'Spicy|Veg', sprite(chinese, 3)],
  ['Banarasi Chilli Paneer Gravy', 'Chinese', '₹130', 'Spicy|Veg', sprite(chinese, 4)],
  ['Banarasi Veg Manchurian Dry', 'Chinese', '₹100 (8 pcs)', 'Spicy|Veg', sprite(chinese, 5)],
  ['Banarasi Veg Manchurian Gravy', 'Chinese', '₹120', 'Spicy|Veg', sprite(chinese, 6)],
  ['Banarasi Cheese Stick', 'Chinese', '₹100 (5 pcs)', 'Crispy|Veg', sprite(chinese, 7)],
  ['Banarasi White Sauce Pasta', 'Chinese', '₹140', 'Veg', sprite(chinese, 8)],
  ['Banarasi Red Sauce Pasta', 'Chinese', '₹100', 'Spicy|Veg', sprite(extra, 0)],
  ['Banarasi Triangle Nuggets', 'Chinese', '₹70 (6 pcs)', 'Crispy|Veg', sprite(extra, 1)],
  ['Banarasi Veg Falafel Kebab', 'Banarasi Specials', '₹80 (4 pcs)', 'Veg', sprite(specials, 0)],
  ['Banarasi Little Bites', 'Banarasi Specials', '₹80 (6 pcs)', 'Veg', sprite(specials, 1)],
  ['Banarasi Hara Bhara Kebab', 'Banarasi Specials', '₹80 (4 pcs)', 'Veg', sprite(specials, 2)],
  ['Banarasi Cheese Corn Balls', 'Banarasi Specials', '₹90 (8 pcs)', 'Crispy|Veg', sprite(specials, 3)],
  ['Banarasi Malai Corn Balls', 'Banarasi Specials', '₹80 (6 pcs)', 'Crispy|Veg', sprite(specials, 4)],
  ['Banarasi Dosa Balls', 'Banarasi Specials', '₹80 (6 pcs)', 'Crispy|Veg', sprite(specials, 5)],
  ['Banarasi Cheese Samosa', 'Banarasi Specials', '₹80 (4 pcs)', 'Crispy|Veg', sprite(specials, 6)],
  ['Banarasi Malai Roll', 'Banarasi Specials', '₹130 (4 pcs)', 'Crispy|Veg|Bestseller', sprite(specials, 7)],
  ['Banarasi Spring Roll', 'Banarasi Specials', '₹100 (4 pcs)', 'Crispy|Veg', sprite(specials, 8)],
  ['Banarasi Chai', 'Beverages', '₹20', 'Veg', sprite(cafe, 0)],
  ['Banarasi Hot Coffee', 'Beverages', '₹40', 'Veg', sprite(cafe, 1)],
  ['Banarasi Cold Coffee', 'Beverages', '₹80', 'Veg', sprite(cafe, 2)],
  ['Banarasi Cold Coffee with Ice Cream', 'Beverages', '₹100', 'Veg', sprite(cafe, 3)],
  ['Banarasi Mix Fruit Lassi', 'Beverages', '₹70', 'Veg', sprite(cafe, 4)],
  ['Banarasi Kesar Pista Malai Ice Cream', 'Beverages', '₹110 (2 pcs)', 'Meetha|Veg', sprite(cafe, 5)],
  ['Banarasi Delhi Cheese Toast', 'Cafe', '₹70 (1 pc)', 'Veg', sprite(cafe, 6)],
  ['Banarasi Veg Sandwich', 'Cafe', '₹50', 'Veg', sprite(cafe, 7)],
  ['Brownie', 'Cafe', '₹120 (1 pc)', 'Meetha|Veg', sprite(cafe, 8)],
  ['Banarasi Veg Burger', 'Cafe', '₹50', 'Veg', sprite(extra, 2)],
];

let filter = 'All';
let search = '';
const cards = document.querySelector('#cards');
const filters = document.querySelector('#filters');
const menu = document.querySelector('#menu');
const content = document.querySelector('#content');

function descriptionFor(dish) {
  if (dish[5]) return dish[5];
  const [name, category, , tags] = dish;
  const profiles = {
    Chaat: 'a Banaras-inspired balance of tangy flavour, aromatic spices and comforting street-food warmth',
    'South Indian': 'a comforting spice-led flavour profile, finished with the familiar warmth of Banarasi Thath',
    'Paratha & Bhature': 'a hearty, masala-forward taste with the comforting character of North Indian street food',
    Momos: 'a satisfying, savoury bite with aromatic seasoning and a lively Banarasi Thath touch',
    Chinese: 'bold Indo-Chinese flavour, balanced spices and a distinctly desi street-food character',
    'Banarasi Specials': 'a signature Banarasi Thath flavour, with aromatic masalas and a satisfying street-food finish',
    Beverages: 'a comforting café-style moment, thoughtfully paired with the warmth of Banarasi hospitality',
    Cafe: 'a familiar café favourite with a flavourful, comforting Banarasi Thath touch',
  };
  const texture = tags.includes('Crispy') ? ' Crisp texture makes every bite more satisfying.'
    : tags.includes('Spicy') ? ' A bold spice note gives it a lively finish.'
      : tags.includes('Meetha') ? ' A gentle sweet note completes the experience.'
        : '';
  return `${name} brings ${profiles[category] || 'a warm, flavourful Banarasi experience'}.${texture}`;
}

// Older menu photos are stored as a 3x3 sprite plus an optional #x,y marker.
// Convert that marker back into the same object shape used by the menu renderer.
// New images entered in Admin stay regular, centre-cropped images.
function livePhoto(imageUrl, fallback) {
  if (!imageUrl) return fallback;
  const markerIndex = imageUrl.lastIndexOf('#');
  if (markerIndex === -1) return { file: imageUrl, x: 'center', y: 'center' };
  const file = imageUrl.slice(0, markerIndex);
  const [x, y] = imageUrl.slice(markerIndex + 1).split(',');
  return {
    file: file || fallback.file,
    x: x || 'center',
    y: y || 'center',
  };
}

function draw() {
  const results = dishes.filter((dish) => (
    (filter === 'All' || dish[1] === filter || dish[3].includes(filter))
    && dish[0].toLowerCase().includes(search)
  ));
  cards.innerHTML = results.length ? results.map((dish) => {
    const photo = dish[4];
    return `<article class="card"><div class="dish-photo" role="img" aria-label="Representative food photograph for ${dish[0]}" style="--dish-image:url('${photo.file}');--dish-x:${photo.x};--dish-y:${photo.y}"></div><div class="card-body"><h3>${dish[0]}</h3><div class="meta"><span class="tag">${dish[3].replaceAll('|', ' · ')}</span><span class="price">${dish[2]}</span></div></div></article>`;
  }).join('') : '<p class="empty">No dishes match that search. Try another category.</p>';
  cards.querySelectorAll('.card').forEach((card, index) => {
    card.querySelector('h3').insertAdjacentHTML('afterend', `<p class="description">${descriptionFor(results[index])}</p>`);
  });
}

function buildFilters() {
  const categories = [
    ['All', 'All'], ['Chaat', 'Chaat'], ['South Indian & Fries', 'South Indian'],
    ['Paratha & Chole Bhature', 'Paratha & Bhature'], ['Banarasi Momos', 'Momos'],
    ['Banarasi Chinese', 'Chinese'], ['Young Banarasi Thath', 'Banarasi Specials'],
    ['Chai, Coffee & Ice Cream', 'Beverages'], ['Sandwich, Burger & Brownie', 'Cafe'],
    ['Veg', 'Veg'], ['Spicy', 'Spicy'], ['Bestseller', 'Bestseller'],
  ];
  filters.innerHTML = categories.map(([label, value]) => `<button type="button" data-filter="${value}" class="${value === filter ? 'active' : ''}" aria-pressed="${value === filter}">${label}</button>`).join('') + '<input id="search" type="search" aria-label="Search menu" placeholder="Search dishes">';
  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.onclick = () => { filter = button.dataset.filter; buildFilters(); draw(); };
  });
  document.querySelector('#search').oninput = (event) => { search = event.target.value.toLowerCase(); draw(); };
}

function toggleMenu() {
  const open = menu.classList.toggle('open');
  const menuButton = document.querySelector('#open-menu');
  menuButton.textContent = open ? 'Close Full Menu' : 'Explore Full Menu';
  menuButton.setAttribute('aria-expanded', String(open));
  if (open) setTimeout(() => content.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
}

document.querySelector('#hero-btn').onclick = () => {
  if (!menu.classList.contains('open')) toggleMenu();
  else content.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
document.querySelector('#open-menu').onclick = toggleMenu;
document.querySelector('#menu-toggle').onclick = () => {
  const button = document.querySelector('#menu-toggle');
  const links = document.querySelector('#nav-links');
  const open = links.classList.toggle('open');
  button.setAttribute('aria-expanded', open);
};
document.querySelectorAll('#nav-links a').forEach((link) => {
  link.onclick = () => {
    document.querySelector('#nav-links').classList.remove('open');
    document.querySelector('#menu-toggle').setAttribute('aria-expanded', 'false');
  };
});
const theme = document.querySelector('#theme-toggle');
function updateTheme() {
  const darkModeOn = document.documentElement.classList.contains('dark');
  theme.textContent = darkModeOn ? '☀' : '☾';
  theme.setAttribute('aria-label', darkModeOn ? 'Switch to light mode' : 'Switch to dark mode');
  theme.title = theme.getAttribute('aria-label');
}
if (localStorage.getItem('bt-dark') === 'true') document.documentElement.classList.add('dark');
updateTheme();
theme.onclick = () => {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('bt-dark', document.documentElement.classList.contains('dark'));
  updateTheme();
};
buildFilters();
draw();

// Live menu overrides merge with the approved local menu. This keeps every
// approved item visible until the database has been seeded.
async function loadLiveMenu() {
  const config = window.BANARASI_SUPABASE_CONFIG || {
    url: 'https://nheaiorzddnqxbxeofvl.supabase.co',
    publishableKey: 'sb_publishable_5tf-jaeZvto5WdrrjQlXmQ_Wqv9m1V5',
  };
  if (!config.url || !config.publishableKey) return;
  try {
    if (!window.supabase) {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      });
    }
    const client = window.supabase.createClient(config.url, config.publishableKey);
    const [{ data: rows, error: menuError }, { data: settings, error: settingsError }] = await Promise.all([
      client.from('menu_items').select('*'),
      client.from('site_settings').select('setting_key,setting_value'),
    ]);
    if (menuError || settingsError) throw menuError || settingsError;
    const records = rows || [];
    if (records.length) {
      const byName = new Map(records.map((item) => [item.name.toLowerCase(), item]));
      const merged = dishes.reduce((items, existing) => {
        const live = byName.get(existing[0].toLowerCase());
        if (!live) { items.push(existing); return items; }
        byName.delete(existing[0].toLowerCase());
        if (!live.available) return items;
        const tags = [live.is_veg && 'Veg', live.is_spicy && 'Spicy', live.is_bestseller && 'Bestseller'].filter(Boolean).join('|') || 'Veg';
        const photo = livePhoto(live.image_url, existing[4]);
        items.push([live.name, live.category, live.price, tags, photo, live.description || '']);
        return items;
      }, []);
      byName.forEach((live) => {
        if (!live.available) return;
        const tags = [live.is_veg && 'Veg', live.is_spicy && 'Spicy', live.is_bestseller && 'Bestseller'].filter(Boolean).join('|') || 'Veg';
        merged.push([live.name, live.category, live.price, tags, livePhoto(live.image_url, { file: extra, x: 'center', y: 'center' }), live.description || '']);
      });
      dishes = merged;
      draw();
    }
    const settingMap = Object.fromEntries((settings || []).map((item) => [item.setting_key, item.setting_value]));
    if (settingMap.phone) document.querySelectorAll('[data-restaurant-phone]').forEach((node) => { node.textContent = settingMap.phone; });
    if (settingMap.maps) document.querySelectorAll('[data-maps-link]').forEach((node) => { node.href = settingMap.maps; });
  } catch (error) {
    console.warn('Live menu could not be loaded; using the approved local menu.', error);
  }
}

loadLiveMenu();
