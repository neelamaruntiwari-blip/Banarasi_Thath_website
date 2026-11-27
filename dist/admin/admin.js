const localKey = 'banarasi-thath-admin-v1';
const fallback = { settings: { name: 'Banarasi Thath', phone: '+91 72757 99640', maps: 'https://maps.app.goo.gl/GXZGDE2XpxfzCpaf8', swiggy: '', zomato: '', instagram: '' }, dishes: [] };
const config = window.BANARASI_ADMIN_CONFIG || {};
const $ = (selector) => document.querySelector(selector);
// Existing menu assets use relative sprite paths, so this must accept both a
// normal external URL and a project-relative asset path.
const dishImageInput = $('#dish-image');
if (dishImageInput) dishImageInput.type = 'text';
const esc = (value) => String(value || '').replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
let client = null;
let liveMode = Boolean(config.url && config.publishableKey);
let data = JSON.parse(localStorage.getItem(localKey) || 'null') || fallback;

function toast(message) { const node = $('#toast'); node.textContent = message; node.classList.remove('hidden'); setTimeout(() => node.classList.add('hidden'), 3000); }
function setMode(label) { $('#mode-status').textContent = label; }
function dbDish(dish) { return { id: dish.id || undefined, name: dish.name, category: dish.category, price: dish.price, description: dish.description || '', image_url: dish.image || '', available: Boolean(dish.available), is_veg: Boolean(dish.veg), is_spicy: Boolean(dish.spicy), is_bestseller: Boolean(dish.bestseller) }; }
function appDish(row) { return { id: row.id, name: row.name, category: row.category, price: row.price, description: row.description || '', image: row.image_url || '', available: row.available, veg: row.is_veg, spicy: row.is_spicy, bestseller: row.is_bestseller }; }

async function loadClient() {
  if (!liveMode) return null;
  if (!window.supabase) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
      script.onload = resolve; script.onerror = () => reject(new Error('Supabase library could not load.'));
      document.head.append(script);
    });
  }
  client = window.supabase.createClient(config.url, config.publishableKey);
  return client;
}
async function loadLiveData() {
  const [{ data: dishes, error: dishError }, { data: settings, error: settingsError }] = await Promise.all([
    client.from('menu_items').select('*').order('name'),
    client.from('site_settings').select('setting_key,setting_value'),
  ]);
  if (dishError || settingsError) throw dishError || settingsError;
  data.dishes = (dishes || []).map(appDish);
  data.settings = { ...fallback.settings, ...Object.fromEntries((settings || []).map((row) => [row.setting_key, row.setting_value])) };
}
function render() { const dishes = data.dishes; $('#total-dishes').textContent = dishes.length; $('#available-dishes').textContent = dishes.filter((dish) => dish.available).length; $('#bestseller-dishes').textContent = dishes.filter((dish) => dish.bestseller).length; renderRows(); fillSettings(); }
function renderRows() { const query = ($('#search')?.value || '').toLowerCase(); const rows = data.dishes.filter((dish) => `${dish.name} ${dish.category}`.toLowerCase().includes(query)); $('#count').textContent = `${rows.length} item${rows.length === 1 ? '' : 's'}`; $('#dish-rows').innerHTML = rows.length ? rows.map((dish) => `<tr><td>${dish.image ? `<img src="${esc(dish.image)}" alt="">` : ''}<b>${esc(dish.name)}</b><br><span class="help">${esc(dish.description)}</span></td><td>${esc(dish.category)}</td><td>${esc(dish.price)}</td><td><span class="tag">${dish.available ? 'Available' : 'Hidden'}</span></td><td><div class="actions"><button class="btn" data-edit="${esc(dish.id)}">Edit</button><button class="btn danger" data-delete="${esc(dish.id)}">Delete</button></div></td></tr>`).join('') : '<tr><td class="empty" colspan="5">No dishes found.</td></tr>'; }
function fillSettings() { const settings = data.settings; $('#restaurant-name').value = settings.name || ''; $('#phone').value = settings.phone || ''; $('#maps-url').value = settings.maps || ''; $('#swiggy-url').value = settings.swiggy || ''; $('#zomato-url').value = settings.zomato || ''; $('#instagram-url').value = settings.instagram || ''; }
function openEditor(dish = {}) { $('#editor').classList.remove('hidden'); $('#editor-title').textContent = dish.id ? 'Edit menu item' : 'Add menu item'; $('#dish-id').value = dish.id || ''; $('#dish-name').value = dish.name || ''; $('#dish-price').value = dish.price || ''; $('#dish-category').value = dish.category || ''; $('#dish-image').value = dish.image || ''; $('#dish-description').value = dish.description || ''; $('#dish-available').checked = dish.available !== false; $('#dish-veg').checked = dish.veg !== false; $('#dish-spicy').checked = Boolean(dish.spicy); $('#dish-bestseller').checked = Boolean(dish.bestseller); $('#dish-name').focus(); }
function closeEditor() { $('#editor').classList.add('hidden'); $('#dish-form').reset(); }
function localSave() { localStorage.setItem(localKey, JSON.stringify(data)); render(); }
async function saveDish(dish) { if (!liveMode) { const index = data.dishes.findIndex((item) => item.id === dish.id); if (index >= 0) data.dishes[index] = dish; else data.dishes.unshift(dish); localSave(); return; } const { data: row, error } = await client.from('menu_items').upsert(dbDish(dish)).select().single(); if (error) throw error; const saved = appDish(row); const index = data.dishes.findIndex((item) => item.id === saved.id); if (index >= 0) data.dishes[index] = saved; else data.dishes.unshift(saved); render(); }
async function saveSettings(settings) { if (!liveMode) { data.settings = settings; localSave(); return; } const payload = Object.entries(settings).map(([setting_key, setting_value]) => ({ setting_key, setting_value: String(setting_value || '') })); const { error } = await client.from('site_settings').upsert(payload, { onConflict: 'setting_key' }); if (error) throw error; data.settings = settings; render(); }

document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => { document.querySelectorAll('[data-view]').forEach((item) => item.classList.toggle('active', item === button)); document.querySelectorAll('.section').forEach((section) => section.classList.toggle('active', section.id === button.dataset.view)); }));
$('#demo-login').addEventListener('click', () => { $('#login-view').classList.add('hidden'); $('#app').classList.remove('hidden'); render(); });
$('#login-form').addEventListener('submit', async (event) => { event.preventDefault(); if (!liveMode || !client) return toast('Supabase configuration is missing.'); const { error } = await client.auth.signInWithPassword({ email: $('#email').value.trim(), password: $('#password').value }); if (error) return toast('Sign-in failed. Check the email and password.'); await enterLiveApp(); });
$('#add-dish').addEventListener('click', () => openEditor()); $('#cancel-edit').addEventListener('click', closeEditor); $('#search').addEventListener('input', renderRows);
$('#dish-form').addEventListener('submit', async (event) => { event.preventDefault(); const dish = { id: $('#dish-id').value || crypto.randomUUID(), name: $('#dish-name').value.trim(), price: $('#dish-price').value.trim(), category: $('#dish-category').value.trim(), image: $('#dish-image').value.trim(), description: $('#dish-description').value.trim(), available: $('#dish-available').checked, veg: $('#dish-veg').checked, spicy: $('#dish-spicy').checked, bestseller: $('#dish-bestseller').checked }; try { await saveDish(dish); closeEditor(); toast(liveMode ? 'Saved to the live website.' : 'Saved locally.'); } catch (error) { toast(error.message || 'Could not save this item.'); } });
$('#dish-rows').addEventListener('click', async (event) => { const id = event.target.dataset.edit || event.target.dataset.delete; if (!id) return; if (event.target.dataset.edit) return openEditor(data.dishes.find((dish) => dish.id === id)); if (!confirm('Delete this menu item?')) return; try { if (liveMode) { const { error } = await client.from('menu_items').delete().eq('id', id); if (error) throw error; } data.dishes = data.dishes.filter((dish) => dish.id !== id); localSave(); toast(liveMode ? 'Deleted from the live website.' : 'Deleted locally.'); } catch (error) { toast(error.message || 'Could not delete this item.'); } });
$('#settings-form').addEventListener('submit', async (event) => { event.preventDefault(); const settings = { name: $('#restaurant-name').value.trim(), phone: $('#phone').value.trim(), maps: $('#maps-url').value.trim(), swiggy: $('#swiggy-url').value.trim(), zomato: $('#zomato-url').value.trim(), instagram: $('#instagram-url').value.trim() }; try { await saveSettings(settings); toast(liveMode ? 'Settings saved to the live website.' : 'Settings saved locally.'); } catch (error) { toast(error.message || 'Could not save settings.'); } });
$('#export-data').addEventListener('click', () => { const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })); link.download = 'banarasi-thath-admin-backup.json'; link.click(); URL.revokeObjectURL(link.href); });
$('#import-data').addEventListener('change', async (event) => { const file = event.target.files[0]; if (!file) return; try { const next = JSON.parse(await file.text()); if (!Array.isArray(next.dishes) || !next.settings) throw new Error(); data = next; if (liveMode) { for (const dish of data.dishes) { const { error } = await client.from('menu_items').upsert(dbDish(dish)); if (error) throw error; } await saveSettings(data.settings); } else localSave(); render(); toast(liveMode ? 'Backup imported to the live database.' : 'Backup restored.'); } catch { toast('Invalid backup or database save failed.'); } });
$('#logout').addEventListener('click', async () => { if (liveMode && client) await client.auth.signOut(); $('#app').classList.add('hidden'); $('#login-view').classList.remove('hidden'); });
async function enterLiveApp() { try { await loadLiveData(); $('#login-view').classList.add('hidden'); $('#app').classList.remove('hidden'); setMode('LIVE DATABASE'); render(); } catch (error) { toast(error.message || 'Database access was denied.'); } }
async function boot() { if (!liveMode) { setMode('LOCAL DEMO'); return; } try { await loadClient(); const { data: auth } = await client.auth.getSession(); $('#demo-login').classList.add('hidden'); $('#login-notice').textContent = 'Sign in with the authorized restaurant admin account.'; if (auth.session) await enterLiveApp(); } catch { liveMode = false; setMode('LOCAL DEMO'); toast('Live database could not be loaded; local demo remains available.'); } }
boot();
