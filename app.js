const categories = [
  { id: 'pizzas', label: 'Pizzas', items: [
    { id: 'margherita', name: 'Margherita', description: 'Tomato sauce, mozzarella cheese.', optionLabel: 'Size', options: [{ label: '6"', price: 5.99 }, { label: '12"', price: 9.99 }] },
    { id: 'vesuvio', name: 'Vesuvio', description: 'Tomato sauce, mozzarella cheese, turkey ham.', optionLabel: 'Size', options: [{ label: '6"', price: 5.99 }, { label: '12"', price: 9.99 }] },
    { id: 'pepperoni-pizza', name: 'Pepperoni Pizza', description: 'Tomato sauce, mozzarella cheese, pepperoni.', optionLabel: 'Size', options: [{ label: '6"', price: 5.99 }, { label: '12"', price: 9.99 }] },
    { id: 'hawaii', name: 'Hawaii', description: 'Tomato sauce, mozzarella cheese, turkey ham, pineapple.', optionLabel: 'Size', options: [{ label: '6"', price: 6.99 }, { label: '12"', price: 9.99 }] },
    { id: 'calzone-folded', name: 'Calzone (Folded)', description: 'Tomato sauce, mozzarella cheese, turkey ham.', optionLabel: 'Size', options: [{ label: '6"', price: 6.99 }, { label: '12"', price: 9.99 }] },
    { id: 'capricciosa-classic', name: 'Capricciosa', description: 'Tomato sauce, mozzarella cheese, mushrooms, turkey ham.', optionLabel: 'Size', options: [{ label: '6"', price: 6.99 }, { label: '12"', price: 9.99 }] },
    { id: 'tuna-pizza', name: 'Tuna Pizza', description: 'Tomato sauce, mozzarella cheese, tuna, onions, sweetcorn.', optionLabel: 'Size', options: [{ label: '6"', price: 7.99 }, { label: '12"', price: 10.99 }] },
    { id: 'four-seasons', name: 'Four Seasons', description: 'Tomato sauce, mozzarella cheese, prawns, tuna, turkey ham, mushrooms, olives, sweetcorn.', optionLabel: 'Size', options: [{ label: '6"', price: 7.99 }, { label: '12"', price: 10.99 }] },
    { id: 'lamacun-pizza', name: 'Lamacun Pizza', description: 'Cheese, meat, jalapeno, fresh tomato.', optionLabel: 'Size', options: [{ label: '6"', price: 7.99 }, { label: '12"', price: 10.99 }] },
    { id: 'papas-kabab-pizza', name: 'Papas Kabab Pizza', description: 'Tomato sauce, mozzarella cheese, onions, salad, doner kebab, fresh tomato, kebab sauce.', optionLabel: 'Size', options: [{ label: '6"', price: 7.99 }, { label: '12"', price: 10.99 }] },
    { id: 'chicken-pizza', name: 'Chicken Pizza', description: 'Tomato sauce, mozzarella cheese, chicken, mushrooms, olives, chicken sauce.', optionLabel: 'Size', options: [{ label: '6"', price: 7.99 }, { label: '12"', price: 10.99 }] },
    { id: 'mexikana-pizza', name: 'Mexikana Pizza (Hot)', description: 'Description to be confirmed from the menu board.', optionLabel: 'Size', options: [{ label: '6"', price: 7.99 }, { label: '12"', price: 10.99 }] },
    { id: 'african-pizza', name: 'African Pizza', description: 'Tomato sauce, mozzarella cheese, pineapple, chicken, plantain, curry powder.', optionLabel: 'Size', options: [{ label: '6"', price: 7.99 }, { label: '12"', price: 10.99 }] },
    { id: 'capricciosa-specialty', name: 'Capricciosa', description: 'Tomato sauce, mozzarella cheese, mushrooms, turkey ham.', optionLabel: 'Size', options: [{ label: '6"', price: 7.99 }, { label: '12"', price: 10.99 }] },
  ] },
  { id: 'kebabs', label: 'Kebabs', items: [
    { id: 'doner-kebab-sandwich', name: 'Doner Kebab Sandwich', price: 2.99 },
    { id: 'kebab-plate', name: 'Kebab Plate', price: 5.99 },
  ] },
  { id: 'sandwiches', label: 'Sandwiches', items: [
    { id: 'chicken-fajita', name: 'Chicken Fajita Sandwich', description: 'Description to be confirmed.', price: 5.50 },
  ] },
  { id: 'hot-dogs', label: 'Hot dogs', items: [
    { id: 'classic-hot-dog', name: 'Classic Hot Dog', price: 3.50 },
    { id: 'cheesy-hot-dog', name: 'Cheesy Hot Dog', price: 4.00 },
  ] },
  { id: 'burgers', label: 'Burgers', items: [
    { id: 'beef-burger', name: 'Beef Burger', price: 5.50 },
    { id: 'chicken-burger', name: 'Chicken Burger', price: 4.59 },
  ] },
  { id: 'wings', label: 'Wings', items: [
    { id: 'wings', name: 'Wings', description: 'Buffalo, Barbecue, Honey Mustard. Flavour selection to be confirmed.', optionLabel: 'Portion', options: [{ label: '5pc', price: 5.99 }, { label: '10pc', price: 11.99 }] },
  ] },
  { id: 'sides', label: 'Sides', items: [
    { id: 'garlic-pizza-bread', name: 'Garlic Pizza Bread', price: 4.99 },
    { id: 'chicken-nuggets', name: 'Chicken Nuggets (6pc)', price: 3.99 },
    { id: 'chicken-strips', name: 'Chicken Strips (5pc)', price: 4.50 },
    { id: 'fries', name: 'Fries', price: 2.49 },
  ] },
  { id: 'drinks', label: 'Drinks', items: [
    { id: 'soft-drinks', name: 'Soft Drinks (Bottle 500ml)', price: 2.00 },
    { id: 'water', name: 'Water (500ml)', price: 1.00 },
    { id: 'larger-bottles', name: 'Larger Bottles (1.5L)', price: 2.80 },
  ] },
];

const branchDetails = {
  w3: { label: 'W3 · Acton', address: '323 Horn Lane, Acton, W3 0BU', phone: '07404 688 552' },
  nw10: { label: 'NW10', address: 'Standard Road, London, NW10 6EU', phone: '07359 977 986' },
};

const storageKeys = { branch: 'papas-pitzz-branch', service: 'papas-pitzz-service', cart: 'papas-pitzz-cart' };
const readStorage = (key, fallback = '') => {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};
const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
};

const state = {
  branch: readStorage(storageKeys.branch),
  service: readStorage(storageKeys.service),
  timing: 'asap',
  pickupTime: '',
  pickupDate: '',
  pickupDayLabel: '',
  cart: (() => {
    try {
      return JSON.parse(readStorage(storageKeys.cart, '[]'));
    } catch {
      return [];
    }
  })(),
};

const formatPrice = (price) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(price);
const getCartCount = () => state.cart.reduce((total, item) => total + item.quantity, 0);

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getEarliestPickupDate() {
  const earliestMinute = Math.ceil((Date.now() + 20 * 60 * 1000) / 60000) * 60000;
  return new Date(earliestMinute);
}

function updatePickupOptions(preferredTime = state.pickupTime) {
  const hourSelect = document.querySelector('#pickup-hour');
  const minuteSelect = document.querySelector('#pickup-minute');
  if (!hourSelect || !minuteSelect) return;

  const earliest = getEarliestPickupDate();
  const todayKey = getDateKey(new Date());
  const earliestDateKey = getDateKey(earliest);
  const dayLabel = earliestDateKey === todayKey ? 'Today' : 'Tomorrow';
  const canKeepPreference = state.pickupDate === earliestDateKey && /^\d{2}:\d{2}$/.test(preferredTime);
  const preferredHour = canKeepPreference ? preferredTime.slice(0, 2) : '';
  const preferredMinute = canKeepPreference ? preferredTime.slice(3, 5) : '';

  hourSelect.replaceChildren();
  for (let hour = 0; hour < 24; hour += 1) {
    const value = String(hour).padStart(2, '0');
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    option.disabled = dayLabel === 'Today' && hour < earliest.getHours();
    hourSelect.append(option);
  }

  const earliestHour = String(earliest.getHours()).padStart(2, '0');
  hourSelect.value = preferredHour && !hourSelect.querySelector(`option[value="${preferredHour}"]`).disabled
    ? preferredHour
    : earliestHour;

  const firstMinute = dayLabel === 'Today' && hourSelect.value === earliestHour ? earliest.getMinutes() : 0;
  minuteSelect.replaceChildren();
  for (let minute = firstMinute; minute < 60; minute += 1) {
    const value = String(minute).padStart(2, '0');
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    minuteSelect.append(option);
  }

  minuteSelect.value = preferredHour === hourSelect.value && Number(preferredMinute) >= firstMinute
    ? preferredMinute
    : String(firstMinute).padStart(2, '0');
  state.pickupDate = earliestDateKey;
  state.pickupDayLabel = dayLabel;
  state.pickupTime = `${hourSelect.value}:${minuteSelect.value}`;
}

function updateTimingControls() {
  const timingGroup = document.querySelector('#pickup-timing');
  const scheduleFields = document.querySelector('[data-schedule-fields]');
  const pickupSelection = document.querySelector('[data-pickup-selection]');
  const checkoutButton = document.querySelector('[data-checkout]');

  if (timingGroup) timingGroup.hidden = state.service === 'delivery';
  document.querySelectorAll('[name="order-timing"]').forEach((radio) => {
    radio.checked = radio.value === state.timing;
  });
  if (scheduleFields) scheduleFields.hidden = state.timing !== 'scheduled' || state.service === 'delivery';
  if (pickupSelection) pickupSelection.textContent = state.pickupTime ? `${state.pickupTime} · ${state.pickupDayLabel}` : 'Choose a time';
  if (checkoutButton) checkoutButton.disabled = state.cart.length === 0 || state.service === 'delivery' || (state.timing === 'scheduled' && !state.pickupTime);
}

function updateHeader() {
  const branchSelect = document.querySelector('#branch-select');
  if (branchSelect) branchSelect.value = state.branch;
  document.querySelectorAll('[data-basket-count]').forEach((count) => { count.textContent = String(getCartCount()); });
  document.querySelectorAll('[data-open-basket]').forEach((button) => {
    button.setAttribute('aria-label', `Open basket, ${getCartCount()} ${getCartCount() === 1 ? 'item' : 'items'}`);
  });
}

function saveCart() {
  writeStorage(storageKeys.cart, JSON.stringify(state.cart));
  updateHeader();
  renderBasket();
}

function renderMenu() {
  const nav = document.querySelector('#category-nav');
  const sections = document.querySelector('#menu-sections');
  if (!nav || !sections) return;

  nav.replaceChildren();
  sections.replaceChildren();

  categories.forEach((category) => {
    const link = document.createElement('a');
    link.href = `#${category.id}`;
    link.textContent = category.label;
    link.dataset.categoryLink = category.id;
    nav.append(link);

    const section = document.createElement('section');
    section.className = 'menu-category';
    section.id = category.id;
    section.dataset.menuCategory = category.id;

    const heading = document.createElement('div');
    heading.className = 'menu-category-heading';
    const title = document.createElement('h2');
    title.textContent = category.label;
    const index = document.createElement('span');
    index.textContent = String(categories.indexOf(category) + 1).padStart(2, '0');
    heading.append(title, index);
    section.append(heading);

    if (category.items.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'menu-empty';
      empty.textContent = 'Menu details awaiting confirmation.';
      section.append(empty);
    } else {
      const grid = document.createElement('div');
      grid.className = 'menu-item-grid';
      category.items.forEach((item) => grid.append(createMenuItem(item)));
      section.append(grid);
    }
    sections.append(section);
  });

  const activeCategory = (entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    nav.querySelectorAll('a').forEach((link) => {
      const active = link.dataset.categoryLink === visible.target.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(activeCategory, { rootMargin: '-24% 0px -65% 0px', threshold: [0, 0.15, 0.4] });
    sections.querySelectorAll('[data-menu-category]').forEach((section) => observer.observe(section));
  }
}

function createMenuItem(item) {
  const article = document.createElement('article');
  article.className = 'menu-item';
  const name = document.createElement('h3');
  name.textContent = item.name;
  const description = document.createElement('p');
  description.textContent = item.description || 'Description to be confirmed.';
  const price = document.createElement('span');
  price.className = 'menu-item-price';
  const options = item.options || [{ label: '', price: item.price }];
  const optionPicker = item.options ? document.createElement('label') : null;
  let optionSelect = null;
  if (optionPicker) {
    optionPicker.className = 'menu-item-option';
    const optionLabel = document.createElement('span');
    optionLabel.textContent = item.optionLabel || 'Option';
    optionSelect = document.createElement('select');
    optionSelect.setAttribute('aria-label', `Choose ${item.optionLabel || 'option'} for ${item.name}`);
    options.forEach((option, index) => {
      const choice = document.createElement('option');
      choice.value = String(index);
      choice.textContent = `${option.label} · ${formatPrice(option.price)}`;
      optionSelect.append(choice);
    });
    optionPicker.append(optionLabel, optionSelect);
  }
  const updatePrice = () => {
    const selected = options[optionSelect ? Number(optionSelect.value) : 0];
    price.textContent = Number.isFinite(selected?.price) ? formatPrice(selected.price) : 'Price to confirm';
  };
  const add = document.createElement('button');
  add.type = 'button';
  add.className = 'button button-red add-item';
  add.textContent = 'Add';
  add.disabled = !Number.isFinite(options[0]?.price);
  add.addEventListener('click', () => addToCart(item, options[optionSelect ? Number(optionSelect.value) : 0]));
  optionSelect?.addEventListener('change', updatePrice);
  article.append(name, description, price);

  if (item.dietary) {
    const dietary = document.createElement('p');
    dietary.className = 'item-detail';
    dietary.textContent = `Dietary: ${item.dietary}`;
    article.append(dietary);
  }
  if (item.allergens) {
    const allergens = document.createElement('p');
    allergens.className = 'item-detail';
    allergens.textContent = `Allergens: ${item.allergens}`;
    article.append(allergens);
  }
  if (optionPicker) article.append(optionPicker);
  article.append(add);
  updatePrice();
  return article;
}

function addToCart(item, option) {
  const selected = option || { label: '', price: item.price };
  const lineId = `${item.id}${selected.label ? `-${selected.label}` : ''}`;
  const existing = state.cart.find((line) => line.id === lineId);
  if (existing) existing.quantity += 1;
  else state.cart.push({ id: lineId, name: item.name, variant: selected.label, price: selected.price, quantity: 1 });
  saveCart();
}

function renderBasket() {
  const lines = document.querySelector('#basket-lines');
  const total = document.querySelector('#basket-total');
  const empty = document.querySelector('#basket-empty');
  if (!lines || !total || !empty) return;
  updateTimingControls();
  lines.replaceChildren();
  empty.hidden = state.cart.length > 0;

  state.cart.forEach((item) => {
    const line = document.createElement('div');
    line.className = 'basket-line';
    const details = document.createElement('div');
    details.className = 'basket-line-details';
    const title = document.createElement('strong');
    title.textContent = item.variant ? `${item.name} · ${item.variant}` : item.name;
    const price = document.createElement('span');
    price.textContent = `${formatPrice(item.price)} each`;
    details.append(title, price);

    const controls = document.createElement('div');
    controls.className = 'quantity-controls';
    controls.setAttribute('aria-label', `${item.name} quantity`);
    const decrease = document.createElement('button');
    decrease.type = 'button';
    decrease.textContent = '−';
    decrease.setAttribute('aria-label', `Decrease ${item.name} quantity`);
    decrease.dataset.cartAction = 'decrease';
    decrease.dataset.itemId = item.id;
    const quantity = document.createElement('span');
    quantity.textContent = String(item.quantity);
    quantity.setAttribute('aria-live', 'polite');
    const increase = document.createElement('button');
    increase.type = 'button';
    increase.textContent = '+';
    increase.setAttribute('aria-label', `Increase ${item.name} quantity`);
    increase.dataset.cartAction = 'increase';
    increase.dataset.itemId = item.id;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-line';
    remove.textContent = 'Remove';
    remove.dataset.cartAction = 'remove';
    remove.dataset.itemId = item.id;
    controls.append(decrease, quantity, increase, remove);
    line.append(details, controls);
    lines.append(line);
  });

  const amount = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  total.textContent = formatPrice(amount);
  updateCheckoutSummary();
}

function openBasket() {
  const dialog = document.querySelector('#basket-dialog');
  if (dialog && !dialog.open) dialog.showModal();
  showBasketStep('basket');
}

function showBasketStep(step) {
  document.querySelectorAll('[data-basket-step]').forEach((view) => {
    view.hidden = view.dataset.basketStep !== step;
  });
  if (step === 'checkout') updateCheckoutSummary();
}

function updateCheckoutSummary() {
  const summary = document.querySelector('#checkout-summary');
  const branch = document.querySelector('#checkout-branch');
  const service = document.querySelector('#checkout-service');
  const timing = document.querySelector('#checkout-timing');
  if (!summary || !branch || !service || !timing) return;

  summary.replaceChildren();
  state.cart.forEach((item) => {
    const line = document.createElement('p');
    line.textContent = `${item.quantity} × ${item.name} — ${formatPrice(item.price * item.quantity)}`;
    summary.append(line);
  });
  branch.textContent = state.branch ? branchDetails[state.branch].label : 'Choose a branch';
  service.textContent = state.service === 'delivery' ? 'Delivery · use Deliveroo app' : state.service === 'collection' ? 'Click & Collect' : 'Choose order type';
  timing.textContent = state.timing === 'asap'
    ? 'ASAP (demo selection)'
    : state.pickupTime
      ? `Pickup ${state.pickupDayLabel} at ${state.pickupTime} (20-minute minimum, requested, not reserved)`
      : 'Scheduled pickup: choose a time';

  const deliveryFields = document.querySelector('#delivery-fields');
  if (deliveryFields) deliveryFields.hidden = state.service !== 'delivery';
}

function installBasket() {
  const host = document.createElement('div');
  host.innerHTML = `
    <dialog class="basket-dialog" id="basket-dialog" aria-labelledby="basket-title">
      <div class="dialog-head"><div><p class="eyebrow">Papa's Pitzz · order preview</p><h2 id="basket-title">Your basket</h2></div><button class="icon-button" type="button" data-close-basket aria-label="Close basket">×</button></div>
      <section data-basket-step="basket">
        <div class="order-choices">
          <div><p class="field-label">Order type</p><div class="segmented-control"><button type="button" data-dialog-service="collection">Click &amp; Collect</button><button type="button" data-dialog-service="delivery">Delivery</button></div></div>
          <div><label class="field-label" for="dialog-branch">Branch</label><select id="dialog-branch"><option value="">Choose branch</option><option value="w3">W3 · Acton</option><option value="nw10">NW10</option></select></div>
        </div>
        <p class="delivery-note" data-delivery-note hidden>For real delivery orders, please use the Deliveroo app. This preview does not send orders.</p>
        <div id="pickup-timing">
          <div class="timing-options"><span class="field-label">When</span><label><input type="radio" name="order-timing" value="asap" checked> ASAP</label><label><input type="radio" name="order-timing" value="scheduled"> Scheduled</label></div>
          <div class="schedule-fields" data-schedule-fields hidden>
            <label class="pickup-time-label" for="pickup-hour">Hour<select id="pickup-hour" aria-label="Pickup hour"></select></label>
            <label class="pickup-time-label" for="pickup-minute">Minute<select id="pickup-minute" aria-label="Pickup minute"></select></label>
            <p class="schedule-help" id="pickup-time-help">Times start at least 20 minutes from now. Hours are 00–23 and minutes are 00–59. Shop hours and live availability are not connected; the time is not reserved.</p>
            <p class="pickup-window">Requested pickup: <strong data-pickup-selection>Choose a time</strong></p>
          </div>
        </div>
        <p class="dialog-note">Click &amp; Collect is a preview only. For delivery, use the Deliveroo app; this site does not collect delivery details.</p>
        <p id="basket-empty" class="basket-empty">Your basket is empty. Browse the menu to add items.</p>
        <div id="basket-lines" class="basket-lines"></div>
        <div class="basket-total"><span>Subtotal</span><strong id="basket-total">£0.00</strong></div>
        <button class="button button-red full-button" type="button" data-checkout>Continue to checkout</button>
      </section>
      <section data-basket-step="checkout" hidden>
        <div class="checkout-summary-block"><p class="field-label">Order summary</p><div id="checkout-summary"></div><p>Branch: <strong id="checkout-branch"></strong></p><p>Order type: <strong id="checkout-service"></strong></p><p>Timing: <strong id="checkout-timing"></strong></p></div>
        <form id="checkout-form" class="checkout-form">
          <div class="form-grid"><label>Full name<input name="name" autocomplete="name" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel" required></label><label class="form-wide">Email<input name="email" type="email" autocomplete="email" required></label></div>
          <label class="form-wide">Order note <span class="optional">Optional</span><textarea name="note" rows="3"></textarea></label>
          <p class="form-error" id="checkout-error" role="alert" hidden></p>
          <div class="checkout-actions"><button class="text-button" type="button" data-back-to-basket>Back to basket</button><button class="button button-red" type="submit">Preview order</button></div>
          <p class="dialog-note">Demo only. Submitting will not place or send an order.</p>
        </form>
      </section>
      <section data-basket-step="confirmation" hidden class="demo-confirmation"><p class="eyebrow">Preview complete</p><h3>Nothing was sent.</h3><p>This site is not connected to an ordering or payment service.</p><p data-confirmation-timing></p><button class="button button-dark" type="button" data-close-basket>Close</button></section>
      <p class="basket-live" id="basket-live" aria-live="polite"></p>
    </dialog>`;
  document.body.append(host);
  const dialogBranch = document.querySelector('#dialog-branch');
  if (dialogBranch) dialogBranch.value = state.branch;
  document.querySelectorAll('[data-dialog-service]').forEach((button) => {
    button.classList.toggle('selected', button.dataset.dialogService === state.service);
  });
  const deliveryNote = document.querySelector('[data-delivery-note]');
  if (deliveryNote) deliveryNote.hidden = state.service !== 'delivery';
  updatePickupOptions();
  updateTimingControls();
  renderBasket();
}

function setService(service) {
  state.service = service;
  writeStorage(storageKeys.service, service);
  if (service === 'delivery') {
    state.timing = 'asap';
    state.pickupTime = '';
    state.pickupDate = '';
    state.pickupDayLabel = '';
  }
  document.querySelectorAll('[data-dialog-service]').forEach((button) => {
    button.classList.toggle('selected', button.dataset.dialogService === service);
  });
  const deliveryNote = document.querySelector('[data-delivery-note]');
  if (deliveryNote) deliveryNote.hidden = service !== 'delivery';
  updateTimingControls();
  updateCheckoutSummary();
}

function buildOrderPayload(form) {
  const formData = new FormData(form);
  return {
    branch: state.branch,
    service: state.service,
    timing: state.timing,
    scheduledPickup: state.timing === 'scheduled'
      ? { date: state.pickupDate, time: state.pickupTime, minimumLeadMinutes: 20 }
      : null,
    items: state.cart.map((item) => ({
      id: item.id,
      name: item.name,
      variant: item.variant,
      quantity: item.quantity,
      unitPrice: item.price,
    })),
    customer: {
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: formData.get('email'),
    },
  };
}

function handleServiceChoice(event, service) {
  event.preventDefault();
  setService(service);
  const branchHint = document.querySelector('[data-branch-hint]');
  if (service === 'delivery') {
    if (branchHint) branchHint.textContent = 'For real delivery orders, please use the Deliveroo app.';
    return;
  }
  if (!state.branch) {
    if (branchHint) branchHint.textContent = 'Choose a branch above to continue.';
    document.querySelector('#branch-select')?.focus();
    return;
  }
  window.location.href = 'menu.html';
}

function setupIntro() {
  const host = document.querySelector('#intro-host');
  if (!host) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dismissed = false;
  let dismissTimer;
  const intro = document.createElement('div');
  intro.className = 'intro-overlay';
  intro.innerHTML = '<div class="intro-splash"><img class="intro-logo" src="assets/papas-pitzz-logo.png" alt="Papa\'s Pitzz" hidden><p class="intro-title">Papa\'s Pitzz</p><p class="intro-tagline">Swedish-style pizza · NW10 + W3</p></div><div class="intro-controls"><button type="button" data-intro-skip>Skip intro</button></div>';
  host.append(intro);

  const logo = intro.querySelector('.intro-logo');
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    window.clearTimeout(dismissTimer);
    intro.classList.add('intro-leaving');
    window.setTimeout(() => intro.remove(), reducedMotion ? 0 : 350);
  };

  let seenThisSession = false;
  try { seenThisSession = sessionStorage.getItem('papas-pitzz-intro-seen') === 'yes'; } catch { /* Storage may be unavailable. */ }
  if (reducedMotion || seenThisSession) {
    intro.remove();
    return;
  }

  logo.addEventListener('load', () => {
    logo.hidden = false;
    intro.querySelector('.intro-title').hidden = true;
  }, { once: true   });
  logo.addEventListener('error', () => logo.remove(), { once: true });
  intro.querySelector('[data-intro-skip]').addEventListener('click', dismiss);
  dismissTimer = window.setTimeout(dismiss, 2600);
  try { sessionStorage.setItem('papas-pitzz-intro-seen', 'yes'); } catch { /* Storage may be unavailable. */ }
}

document.addEventListener('DOMContentLoaded', () => {
  const logo = document.querySelector('#brand-logo');
  if (logo) {
    logo.addEventListener('load', () => { logo.hidden = false; logo.nextElementSibling.hidden = true; }, { once: true });
  }
  const heroPhoto = document.querySelector('#hero-photo');
  if (heroPhoto) {
    const showHeroPhoto = () => {
      heroPhoto.hidden = false;
      heroPhoto.parentElement.classList.add('has-photo');
    };
    if (heroPhoto.complete && heroPhoto.naturalWidth) showHeroPhoto();
    else {
      heroPhoto.addEventListener('load', showHeroPhoto, { once: true });
      heroPhoto.addEventListener('error', () => heroPhoto.remove(), { once: true });
    }
  }

  updateHeader();
  renderMenu();
  installBasket();
  setupIntro();

  document.querySelector('#branch-select')?.addEventListener('change', (event) => {
    state.branch = event.target.value;
    writeStorage(storageKeys.branch, state.branch);
    const dialogBranch = document.querySelector('#dialog-branch');
    if (dialogBranch) dialogBranch.value = state.branch;
    updateCheckoutSummary();
    const hint = document.querySelector('[data-branch-hint]');
    if (hint) hint.textContent = state.branch ? `${branchDetails[state.branch].label} selected.` : 'Choose NW10 or W3 before starting an order.';
  });

  document.querySelectorAll('[data-service-choice]').forEach((button) => {
    button.addEventListener('click', (event) => handleServiceChoice(event, button.dataset.serviceChoice));
  });
  document.querySelectorAll('[data-open-basket]').forEach((button) => button.addEventListener('click', openBasket));

  document.querySelector('#dialog-branch')?.addEventListener('change', (event) => {
    state.branch = event.target.value;
    writeStorage(storageKeys.branch, state.branch);
    const headerBranch = document.querySelector('#branch-select');
    if (headerBranch) headerBranch.value = state.branch;
    updateCheckoutSummary();
  });

  document.querySelectorAll('[data-dialog-service]').forEach((button) => {
    button.addEventListener('click', () => {
      setService(button.dataset.dialogService);
      document.querySelectorAll('[data-dialog-service]').forEach((choice) => choice.classList.toggle('selected', choice === button));
    });
  });

  document.querySelectorAll('[name="order-timing"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      state.timing = radio.value;
      if (state.timing === 'scheduled') updatePickupOptions();
      updateTimingControls();
      updateCheckoutSummary();
    });
  });
  document.querySelector('#pickup-hour')?.addEventListener('change', (event) => {
    updatePickupOptions(`${event.currentTarget.value}:00`);
    updateTimingControls();
    updateCheckoutSummary();
  });
  document.querySelector('#pickup-minute')?.addEventListener('change', (event) => {
    updatePickupOptions(`${document.querySelector('#pickup-hour').value}:${event.currentTarget.value}`);
    updateTimingControls();
    updateCheckoutSummary();
  });

  document.querySelector('#basket-dialog')?.addEventListener('click', (event) => {
    if (event.target.matches('[data-close-basket]')) document.querySelector('#basket-dialog').close();
    if (event.target.matches('[data-checkout]')) {
      const live = document.querySelector('#basket-live');
      if (state.service === 'delivery') {
        live.textContent = 'Delivery orders should be placed in the Deliveroo app. No details are needed here.';
        return;
      }
      if (state.timing === 'scheduled' && !state.pickupTime) {
        live.textContent = 'Choose a pickup time at least 20 minutes from now.';
        return;
      }
      if (state.timing === 'scheduled') {
        const previousDate = state.pickupDate;
        const previousTime = state.pickupTime;
        updatePickupOptions(previousTime);
        updateTimingControls();
        updateCheckoutSummary();
        if (state.pickupDate !== previousDate || state.pickupTime !== previousTime) {
          live.textContent = 'The earliest pickup time has changed. Review the updated time before continuing.';
          return;
        }
      }
      if (!state.branch || !state.service) {
        live.textContent = !state.branch ? 'Choose a branch to continue.' : 'Choose Click & Collect to continue.';
        return;
      }
      live.textContent = '';
      showBasketStep('checkout');
      document.querySelector('#basket-title').textContent = 'Checkout preview';
    }
    if (event.target.matches('[data-back-to-basket]')) {
      showBasketStep('basket');
      document.querySelector('#basket-title').textContent = 'Your basket';
    }
    if (event.target.matches('[data-cart-action]')) {
      const item = state.cart.find((line) => line.id === event.target.dataset.itemId);
      if (!item) return;
      if (event.target.dataset.cartAction === 'increase') item.quantity += 1;
      if (event.target.dataset.cartAction === 'decrease') item.quantity -= 1;
      if (event.target.dataset.cartAction === 'remove' || item.quantity <= 0) state.cart = state.cart.filter((line) => line.id !== item.id);
      saveCart();
    }
  });

  document.querySelector('#basket-dialog')?.addEventListener('close', () => {
    showBasketStep('basket');
    document.querySelector('#basket-title').textContent = 'Your basket';
  });

  document.querySelector('#checkout-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.querySelector('#checkout-error');
    error.hidden = true;
    if (!form.reportValidity()) return;
    if (state.timing === 'scheduled' && !state.pickupTime) {
      error.textContent = 'Choose a pickup time at least 20 minutes from now.';
      error.hidden = false;
      return;
    }
    if (state.service === 'delivery') {
      error.textContent = 'Delivery orders should be placed in the Deliveroo app.';
      error.hidden = false;
      return;
    }
    if (!state.branch || !state.service) {
      error.textContent = 'Choose a branch and Click & Collect to continue.';
      error.hidden = false;
      return;
    }
    const orderPayload = buildOrderPayload(form);
    const confirmationTiming = document.querySelector('[data-confirmation-timing]');
    if (confirmationTiming) {
      confirmationTiming.textContent = orderPayload.scheduledPickup
        ? `Requested pickup: ${orderPayload.scheduledPickup.date} ${orderPayload.scheduledPickup.time} (at least 20 minutes from order time; not reserved)`
        : 'Requested pickup: ASAP';
    }
    showBasketStep('confirmation');
    document.querySelector('#basket-title').textContent = 'Preview only';
  });
});