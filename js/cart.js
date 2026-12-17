(function () {
  var KEY = 'coffeehaus-cart';

  function load() {
    try {
      var items = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(items) ? items : [];
    } catch (e) {
      return [];
    }
  }

  function save(items) {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch (e) {}
  }

  function money(cents) {
    return '$' + (cents / 100).toFixed(2);
  }

  function count(items) {
    return items.reduce(function (sum, item) { return sum + item.qty; }, 0);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* Red dot on the cart icon (desktop) and menu button / Cart link (mobile) */
  function ensureBadges() {
    var hosts = document.querySelectorAll(
      '.site-header__cart, .site-header__mobile-menu summary, .site-header__mobile-navigation a[href="cart.html"]'
    );
    hosts.forEach(function (host) {
      if (!host.querySelector('.cart-badge')) {
        host.appendChild(el('i', 'cart-badge'));
      }
    });
  }

  function updateBadges(pulse) {
    var total = count(load());
    ensureBadges();
    document.querySelectorAll('.cart-badge').forEach(function (badge) {
      badge.hidden = total === 0;
      badge.textContent = total > 99 ? '99+' : String(total);
      badge.classList.remove('is-pulsing');
      if (pulse) {
        void badge.offsetWidth;
        badge.classList.add('is-pulsing');
      }
    });
    document.querySelectorAll('.site-header__cart').forEach(function (link) {
      link.setAttribute('aria-label', total ? 'Shopping cart, ' + total + (total === 1 ? ' item' : ' items') : 'Shopping cart');
    });
  }

  function slugify(name) {
    return name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  /* Size choices for items whose order button shows ">". Prices are in cents. */
  var DRINK_SIZES = [['Small', -50], ['Regular', 0], ['Large', 75]];
  var APPAREL_SIZES = [['XS', 0], ['S', 0], ['M', 0], ['L', 0], ['XL', 200], ['XXL', 400]];
  var SIZES = {
    't-shirts': APPAREL_SIZES,
    'hoodies': APPAREL_SIZES,
    'crewneck': APPAREL_SIZES,
    'ceramic-mug': [['11 oz', 0], ['15 oz', 300]],
    'reusable-water-bottle': [['11 oz', 0], ['15 oz', 400]],
    'glass': [['1.5 oz', 0], ['12 oz', 200], ['16 oz', 400]]
  };

  /* Options for a sized item at its listed price, or null when the item has no sizes. */
  function sizeOptions(name, basePrice, force) {
    var table = SIZES[slugify(name)] || (force ? DRINK_SIZES : null);
    if (!table) return null;
    return table.map(function (entry) {
      return { label: entry[0], price: basePrice + entry[1] };
    });
  }

  function addItem(product, qty) {
    qty = qty || 1;
    var items = load();
    var found = items.filter(function (item) { return item.name === product.name; })[0];
    if (found) {
      found.qty += qty;
    } else {
      items.push({ name: product.name, price: product.price, image: product.image, qty: qty });
    }
    save(items);
    updateBadges(true);
  }

  /* Turn each "+ $x.xx" label on the order pages into a working add-to-cart button */
  function setupOrderButtons() {
    document.querySelectorAll('.order-category li').forEach(function (card) {
      var label = card.querySelector('strong');
      var title = card.querySelector('h3');
      var img = card.querySelector('img');
      if (!label || !title) return;

      var name = title.firstChild.textContent.trim();
      var price = Math.round(parseFloat(label.textContent.replace(/[^0-9.]/g, '')) * 100);
      var sizes = /^\s*>/.test(label.textContent) ? sizeOptions(name, price, true) : null;
      var button = el('button', 'order-add', label.textContent);
      button.type = 'button';
      if (sizes) {
        button.textContent = '';
        var indicator = el('span', 'order-add__indicator', '>');
        indicator.setAttribute('aria-hidden', 'true');
        button.append(indicator, document.createTextNode(label.textContent.replace(/^\s*>\s*/, '')));
      }
      button.setAttribute('aria-label', sizes
        ? 'Choose a size for ' + name + ', from ' + money(price)
        : 'Add ' + name + ' to cart, ' + money(price));
      label.replaceWith(button);

      var link = el('a', 'order-product__link');
      link.href = 'product.html?item=' + slugify(name);
      while (title.firstChild) link.appendChild(title.firstChild);
      title.appendChild(link);

      if (sizes) {
        setupSizePicker(card, button, name, sizes, img ? img.getAttribute('src') : '');
        return;
      }

      button.addEventListener('click', function () {
        addItem({ name: name, price: price, image: img ? img.getAttribute('src') : '' });
        button.classList.remove('is-added');
        void button.offsetWidth;
        button.classList.add('is-added');
      });
    });
  }

  function closePickers(except) {
    document.querySelectorAll('.order-sizes').forEach(function (picker) {
      if (picker === except) return;
      picker.hidden = true;
      var toggle = picker.parentNode.querySelector('.order-add');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  }

  /* The ">" button opens a dropdown menu of sizes; choosing one adds it to the cart. */
  function setupSizePicker(card, toggle, name, sizes, image) {
    var id = 'sizes-' + slugify(name);
    var menu = el('div', 'order-sizes');
    menu.id = id;
    menu.hidden = true;
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Sizes for ' + name);

    function close() {
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    }

    sizes.forEach(function (size) {
      var option = el('button', 'order-sizes__option');
      option.type = 'button';
      option.setAttribute('role', 'menuitem');
      option.append(el('span', '', size.label), el('span', '', money(size.price)));
      option.addEventListener('click', function () {
        addItem({ name: name + ' (' + size.label + ')', price: size.price, image: image });
        close();
        toggle.classList.remove('is-added');
        void toggle.offsetWidth;
        toggle.classList.add('is-added');
      });
      menu.appendChild(option);
    });
    card.appendChild(menu);

    toggle.setAttribute('aria-haspopup', 'menu');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', id);
    toggle.addEventListener('click', function () {
      var open = menu.hidden;
      closePickers(open ? menu : null);
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      if (open) menu.querySelector('button').focus();
    });

    menu.addEventListener('keydown', function (event) {
      var buttons = [].slice.call(menu.querySelectorAll('button'));
      var i = buttons.indexOf(document.activeElement);
      if (event.key === 'Escape') {
        close();
        toggle.focus();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        buttons[(i + 1) % buttons.length].focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        buttons[(i - 1 + buttons.length) % buttons.length].focus();
      }
    });
  }

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.order-sizes, .order-add')) closePickers(null);
  });

  function renderCart() {
    var list = document.querySelector('.cart-items');
    if (!list) return;

    var items = load();
    var contents = document.querySelector('.cart-contents');
    var empty = document.querySelector('.cart-empty__message');

    contents.hidden = items.length === 0;
    document.querySelector('.cart-checkout').hidden = items.length === 0;
    empty.hidden = items.length !== 0;
    list.textContent = '';

    var total = 0;
    items.forEach(function (item, index) {
      total += item.price * item.qty;

      var row = el('li', 'cart-item');
      row.dataset.index = index;

      var img = el('img', 'cart-item__image');
      img.src = item.image;
      img.alt = '';

      var info = el('div', 'cart-item__info');
      info.appendChild(el('h2', 'cart-item__name', item.name));
      info.appendChild(el('p', 'cart-item__price', money(item.price) + ' each'));

      var qty = el('div', 'cart-item__qty');
      var minus = el('button', 'cart-item__step', '\u2212');
      minus.type = 'button';
      minus.dataset.action = 'decrease';
      minus.disabled = item.qty <= 1;
      minus.setAttribute('aria-label', 'Decrease quantity of ' + item.name);
      var value = el('span', 'cart-item__count', String(item.qty));
      var plus = el('button', 'cart-item__step', '+');
      plus.type = 'button';
      plus.dataset.action = 'increase';
      plus.setAttribute('aria-label', 'Increase quantity of ' + item.name);
      qty.append(minus, value, plus);

      var line = el('p', 'cart-item__total', money(item.price * item.qty));

      var remove = el('button', 'cart-item__remove', 'Remove');
      remove.type = 'button';
      remove.dataset.action = 'remove';
      remove.setAttribute('aria-label', 'Remove ' + item.name + ' from cart');

      row.append(img, info, qty, line, remove);
      list.appendChild(row);
    });

    document.querySelector('.cart-total__amount').textContent = money(total);
  }

  function setupCartPage() {
    var list = document.querySelector('.cart-items');
    if (!list) return;

    list.addEventListener('click', function (event) {
      var button = event.target.closest('button[data-action]');
      if (!button) return;
      var index = Number(button.closest('.cart-item').dataset.index);
      var items = load();
      var item = items[index];
      if (!item) return;

      if (button.dataset.action === 'increase') {
        item.qty += 1;
      } else if (button.dataset.action === 'decrease') {
        item.qty = Math.max(1, item.qty - 1);
      } else {
        items.splice(index, 1);
      }
      save(items);
      renderCart();
      updateBadges(true);
    });

    renderCart();
  }

  window.addEventListener('storage', function (event) {
    if (event.key === KEY) {
      updateBadges(false);
      renderCart();
    }
  });

  window.addEventListener('pageshow', function () {
    updateBadges(false);
    renderCart();
  });

  function clear() {
    save([]);
    updateBadges(false);
  }

  window.CoffeeHausCart = { addItem: addItem, sizeOptions: sizeOptions, slugify: slugify, money: money, load: load, clear: clear };

  setupOrderButtons();
  setupCartPage();
  updateBadges(false);
})();
