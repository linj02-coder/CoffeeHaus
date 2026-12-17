(function () {
  var cart = window.CoffeeHausCart;
  if (!cart) return;

  var DRINKS = { page: 'order-drinks.html', label: 'Back To Drinks' };
  var MERCH = { page: 'order-merchandise.html', label: 'Back To Merch' };
  var FOOD = { page: 'order-food.html', label: 'Back To Food' };

  // name is the cart name; title is the heading shown on the page
  var PRODUCTS = [
    { name: 'Filter Coffee', title: 'Filter Coffee (Filterkaffee)', category: 'Hot Coffee', back: DRINKS, price: 300, image: 'images/order-filter-coffee.jpg', description: 'Freshly brewed German-style coffee, served black or with milk.' },
    { name: 'Espresso', category: 'Hot Coffee', back: DRINKS, price: 250, image: 'images/order-espresso.jpg', description: 'A short, rich shot of espresso.' },
    { name: 'Cappuccino', category: 'Hot Coffee', back: DRINKS, price: 380, image: 'images/order-cappuccino.jpg', description: 'Espresso topped with steamed milk and a light foam.' },
    { name: 'Latte Macchiato', category: 'Hot Coffee', back: DRINKS, price: 300, image: 'images/order-latte-macchiato-drinks.jpg', description: 'Steamed milk layered with espresso and a little foam.' },
    { name: 'Iced Coffee', title: 'Iced Coffee (Eiskaffee)', category: 'Iced Coffee', back: DRINKS, price: 420, image: 'images/order-iced-coffee.jpg', description: 'Chilled coffee over vanilla ice cream, topped with whipped cream.' },
    { name: 'Iced Latte', category: 'Iced Coffee', back: DRINKS, price: 450, image: 'images/order-iced-latte.jpg', description: 'Espresso and cold milk served over ice.' },
    { name: 'Iced Mocha', category: 'Iced Coffee', back: DRINKS, price: 490, image: 'images/order-iced-mocha.jpg', description: 'Chilled espresso, milk, chocolate, and ice.' },
    { name: 'Cold Brew', category: 'Iced Coffee', back: DRINKS, price: 450, image: 'images/order-cold-brew.jpg', description: 'Smooth, slow-steeped coffee served over ice.' },
    { name: 'Black Tea', category: 'Hot Tea', back: DRINKS, price: 420, image: 'images/order-black-tea.jpg', description: 'Full-bodied black tea, served plain or with lemon.' },
    { name: 'Chamomile Tea', category: 'Hot Tea', back: DRINKS, price: 320, image: 'images/order-chamomile-tea.jpg', description: 'Gentle, caffeine-free herbal tea.' },
    { name: 'Peppermint Tea', category: 'Hot Tea', back: DRINKS, price: 320, image: 'images/order-peppermint-tea.jpg', description: 'Refreshing mint tea, served hot.' },
    { name: 'Fruit Tea', title: 'Fruit Tea (Früchtetee)', category: 'Hot Tea', back: DRINKS, price: 420, image: 'images/order-fruit-tea.jpg', description: 'Caffeine-free fruit infusion with a bright, tangy flavor.' },
    { name: 'Lemon Iced Tea', category: 'Iced Tea', back: DRINKS, price: 400, image: 'images/order-lemon-iced-tea.jpg', description: 'Chilled black tea with lemon and a touch of sweetness.' },
    { name: 'Peach Iced Tea', category: 'Iced Tea', back: DRINKS, price: 400, image: 'images/order-peach-iced-tea.jpg', description: 'Black tea with peach flavor, served over ice.' },
    { name: 'Hibiscus Iced Tea', category: 'Iced Tea', back: DRINKS, price: 420, image: 'images/order-hibiscus-iced-tea.jpg', description: 'Tart, floral hibiscus tea served chilled.' },
    { name: 'Unsweetened Black Iced Tea', category: 'Iced Tea', back: DRINKS, price: 380, image: 'images/order-black-iced-tea.jpg', description: 'Chilled black tea with no added sweetener.' },
    { name: 'Apfelschorle', category: 'Other Drinks', back: DRINKS, price: 350, image: 'images/order-apfelschorle.jpg', description: 'Refreshing German-style sparkling apple juice spritzer, served chilled.' },
    { name: 'Soft Drinks', category: 'Other Drinks', back: DRINKS, price: 250, image: 'images/order-soft-drinks.jpg', description: 'Coca-Cola, Sprite, Ginger Ale, Lemonade, and more.' },
    { name: 'Milk', category: 'Other Drinks', back: DRINKS, price: 250, image: 'images/order-milk.jpg', description: 'Choice of Whole, Soy, 1%, 2%, etc. Served either hot or cold.' },
    { name: 'Water', category: 'Other Drinks', back: DRINKS, price: 0, image: 'images/order-water.jpg', description: 'Cold water with ice.' },
    { name: 'Apfelkuchen', category: 'Desserts & Pastries', back: FOOD, price: 550, image: 'images/order-apfelkuchen.jpg', description: 'German apple cake, often served with whipped cream.' },
    { name: 'Bienenstich', category: 'Desserts & Pastries', back: FOOD, price: 575, image: 'images/order-bienenstich.jpg', description: 'Yeast cake with vanilla cream and a honey almond topping.' },
    { name: 'Schwarzwälder Kirschtorte', category: 'Desserts & Pastries', back: FOOD, price: 650, image: 'images/order-schwarzwalder-kirschtorte.jpg', description: 'Chocolate cake layered with cherries and whipped cream.' },
    { name: 'Käsekuchen', category: 'Desserts & Pastries', back: FOOD, price: 300, image: 'images/order-kaesekuchen.jpg', description: 'German-style cheesecake.' },
    { name: 'Streuselkuchen', category: 'Desserts & Pastries', back: FOOD, price: 525, image: 'images/order-streuselkuchen.jpg', description: 'Soft cake topped with buttery crumbs.' },
    { name: 'Pretzel', category: 'Breads & Rolls', back: FOOD, price: 400, image: 'images/order-pretzel.jpg', description: 'Soft pretzel with butter.' },
    { name: 'Brötchen', category: 'Breads & Rolls', back: FOOD, price: 325, image: 'images/order-broetchen.jpg', description: 'Crusty roll served plain or with butter and jam.' },
    { name: 'Belegte Brötchen', category: 'Breads & Rolls', back: FOOD, price: 750, image: 'images/order-belegte-broetchen.jpg', description: 'Roll topped with cheese, ham, or cucumber.' },
    { name: 'T-Shirts', category: 'Apparel', back: MERCH, merch: true, price: 2500, image: 'images/tshirt.png', description: 'Soft black Coffee Haus tee with the logo on the chest.' },
    { name: 'Hoodies', category: 'Apparel', back: MERCH, merch: true, price: 5000, image: 'images/hoodie.png', description: 'Cozy black pullover hoodie with the Coffee Haus logo.' },
    { name: 'Crewneck', category: 'Apparel', back: MERCH, merch: true, price: 4000, image: 'images/crewneck.png', description: 'Black crewneck sweatshirt with the Coffee Haus logo.' },
    { name: 'Baseball Cap', category: 'Apparel', back: MERCH, merch: true, price: 2500, image: 'images/cap.png', description: 'Black baseball cap with the Coffee Haus logo. One size, adjustable.' },
    { name: 'Ceramic Mug', category: 'Drinkware', back: MERCH, merch: true, price: 1500, image: 'images/mug.png', description: 'Black ceramic mug with the Coffee Haus logo.' },
    { name: 'Reusable Water Bottle', category: 'Drinkware', back: MERCH, merch: true, price: 2200, image: 'images/bottle.png', description: 'Insulated black water bottle with the Coffee Haus logo.' },
    { name: 'Glass', category: 'Drinkware', back: MERCH, merch: true, price: 600, image: 'images/glass.png', description: 'Clear glass printed with the Coffee Haus logo.' },
    { name: 'Tote Bag', category: 'Bags', back: MERCH, merch: true, price: 200, image: 'images/tote.png', description: 'Black tote bag with the Coffee Haus logo. Standard size, 15 x 17.' },
    { name: 'Drawstring Bag', category: 'Bags', back: MERCH, merch: true, price: 2500, image: 'images/drawstring.png', description: 'Black drawstring bag with the Coffee Haus logo. Standard size, 14 x 18 in.' },
    { name: 'Sticker', category: 'Accessories', back: MERCH, merch: true, price: 300, image: 'images/sticker.png', description: 'Coffee Haus logo sticker. Small, 2-3 in wide.' },
    { name: 'Coaster Set', category: 'Accessories', back: MERCH, merch: true, price: 1200, image: 'images/coaster.png', description: 'Set of four Coffee Haus coasters, 4 × 4 in each.' },
    { name: 'Pins', category: 'Accessories', back: MERCH, merch: true, price: 800, image: 'images/pin.png', description: 'Coffee Haus logo pin, 1–1.5 in tall.' },
    { name: 'Quiche', category: 'Savory', back: FOOD, price: 850, image: 'images/order-quiche.jpg', description: 'Savory tart with seasonal vegetables or ham and cheese.' },
    { name: 'Soup of the Day', category: 'Savory', back: FOOD, price: 700, image: 'images/order-soup.jpg', description: 'Rotating soup, such as potato, lentil, or tomato.' }
  ];

  var slug = new URLSearchParams(window.location.search).get('item');
  var product = PRODUCTS.filter(function (p) { return cart.slugify(p.name) === slug; })[0];
  if (!product) {
    window.location.replace('order.html');
    return;
  }

  function $(selector) { return document.querySelector(selector); }

  var title = product.title || product.name;
  document.title = title + ' | Order | Coffee Haus';

  var back = $('.product__back');
  back.href = product.back.page;
  $('.product__back-label').textContent = product.back.label;

  var image = $('.product__image');
  image.src = product.image;
  image.alt = product.name;

  $('.product__category').textContent = product.category;
  $('.product__name').textContent = title;
  $('.product__description').textContent = product.description;
  var panel = $('.product__panel');
  if (product.merch) panel.classList.add('product__panel--merch');

  var UNSIZED = ['Apfelschorle', 'Water'];
  var sizes = cart.sizeOptions(product.name, product.price, product.back === DRINKS && UNSIZED.indexOf(product.name) === -1);
  var selected = null;
  var priceEl = $('.product__price');
  priceEl.textContent = cart.money(product.price);

  if (sizes) {
    var group = $('.product__sizes');
    group.hidden = false;
    var buttons = sizes.map(function (size, index) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'product__size';
      button.setAttribute('role', 'radio');
      button.textContent = size.label;
      button.addEventListener('click', function () { choose(index); });
      group.appendChild(button);
      return button;
    });
    var choose = function (index) {
      selected = sizes[index];
      buttons.forEach(function (button, i) { button.setAttribute('aria-checked', String(i === index)); });
      priceEl.textContent = cart.money(selected.price);
    };
    var start = sizes.map(function (s) { return s.label; }).indexOf('Regular');
    choose(start === -1 ? 0 : start);
  }

  var qty = 1;
  var count = $('.product__count');
  var minus = $('.product__step[data-step="-1"]');
  var status = $('.product__status');

  function render() {
    count.textContent = qty;
    minus.disabled = qty <= 1;
  }

  document.querySelectorAll('.product__step').forEach(function (button) {
    button.addEventListener('click', function () {
      qty = Math.min(99, Math.max(1, qty + Number(button.dataset.step)));
      render();
    });
  });

  $('.product__add').addEventListener('click', function () {
    var name = selected ? product.name + ' (' + selected.label + ')' : product.name;
    var price = selected ? selected.price : product.price;
    cart.addItem({ name: name, price: price, image: product.image }, qty);
    status.textContent = qty + (qty === 1 ? ' item' : ' items') + ' of ' + name + ' added to your cart.';
    qty = 1;
    render();
  });

  render();
})();
