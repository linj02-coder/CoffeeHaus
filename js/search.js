(function () {
  var cart = window.CoffeeHausCart;
  var form = document.querySelector('.search-form');
  var input = document.querySelector('#menu-search');
  var grid = document.querySelector('.search-results__grid');
  var status = document.querySelector('.search-results__status');
  var empty = document.querySelector('.search-results__empty');
  if (!form || !input || !grid) return;

  function item(name, category, price, image, description, title, keywords) {
    return {
      type: 'item',
      name: title || name,
      label: category,
      price: price,
      image: image,
      description: description,
      href: 'product.html?item=' + (cart ? cart.slugify(name) : encodeURIComponent(name.toLowerCase())),
      keywords: name + ' ' + (keywords || '')
    };
  }

  function section(name, label, href, image, description, keywords) {
    return { type: 'section', name: name, label: label, image: image, description: description, href: href, keywords: keywords || '' };
  }

  var HOT = 'hot drink drinks beverage getränke';
  var COLD = 'cold chilled drink drinks beverage getränke';
  var FOOD = 'food essen eat';
  var SWEET = 'sweet dessert cake kuchen';

  var ENTRIES = [
    item('Filter Coffee', 'Hot Coffee', 300, 'images/order-filter-coffee.jpg', 'Freshly brewed German-style coffee, served black or with milk.', 'Filter Coffee (Filterkaffee)', HOT + ' coffee kaffee'),
    item('Espresso', 'Hot Coffee', 250, 'images/order-espresso.jpg', 'A short, rich shot of espresso.', '', HOT + ' coffee kaffee'),
    item('Cappuccino', 'Hot Coffee', 380, 'images/order-cappuccino.jpg', 'Espresso topped with steamed milk and a light foam.', '', HOT + ' coffee kaffee milk'),
    item('Latte Macchiato', 'Hot Coffee', 300, 'images/order-latte-macchiato-drinks.jpg', 'Steamed milk layered with espresso and a little foam.', '', HOT + ' coffee kaffee milk'),
    item('Iced Coffee', 'Iced Coffee', 420, 'images/order-iced-coffee.jpg', 'Chilled coffee over vanilla ice cream, topped with whipped cream.', 'Iced Coffee (Eiskaffee)', COLD + ' coffee kaffee'),
    item('Iced Latte', 'Iced Coffee', 450, 'images/order-iced-latte.jpg', 'Espresso and cold milk served over ice.', '', COLD + ' coffee kaffee milk'),
    item('Iced Mocha', 'Iced Coffee', 490, 'images/order-iced-mocha.jpg', 'Chilled espresso, milk, chocolate, and ice.', '', COLD + ' coffee kaffee'),
    item('Cold Brew', 'Iced Coffee', 450, 'images/order-cold-brew.jpg', 'Smooth, slow-steeped coffee served over ice.', '', COLD + ' coffee kaffee'),
    item('Black Tea', 'Hot Tea', 420, 'images/order-black-tea.jpg', 'Full-bodied black tea, served plain or with lemon.', '', HOT + ' tea tee'),
    item('Chamomile Tea', 'Hot Tea', 320, 'images/order-chamomile-tea.jpg', 'Gentle, caffeine-free herbal tea.', '', HOT + ' tea tee herbal'),
    item('Peppermint Tea', 'Hot Tea', 320, 'images/order-peppermint-tea.jpg', 'Refreshing mint tea, served hot.', '', HOT + ' tea tee herbal'),
    item('Fruit Tea', 'Hot Tea', 420, 'images/order-fruit-tea.jpg', 'Caffeine-free fruit infusion with a bright, tangy flavor.', 'Fruit Tea (Früchtetee)', HOT + ' tea tee herbal'),
    item('Lemon Iced Tea', 'Iced Tea', 400, 'images/order-lemon-iced-tea.jpg', 'Chilled black tea with lemon and a touch of sweetness.', '', COLD + ' tea tee'),
    item('Peach Iced Tea', 'Iced Tea', 400, 'images/order-peach-iced-tea.jpg', 'Black tea with peach flavor, served over ice.', '', COLD + ' tea tee'),
    item('Hibiscus Iced Tea', 'Iced Tea', 420, 'images/order-hibiscus-iced-tea.jpg', 'Tart, floral hibiscus tea served chilled.', '', COLD + ' tea tee'),
    item('Unsweetened Black Iced Tea', 'Iced Tea', 380, 'images/order-black-iced-tea.jpg', 'Chilled black tea with no added sweetener.', '', COLD + ' tea tee'),
    item('Apfelschorle', 'Other Drinks', 350, 'images/order-apfelschorle.jpg', 'Refreshing German-style sparkling apple juice spritzer, served chilled.', '', COLD + ' other'),
    item('Soft Drinks', 'Other Drinks', 250, 'images/order-soft-drinks.jpg', 'Coca-Cola, Sprite, Ginger Ale, Lemonade, and more.', '', COLD + ' other'),
    item('Milk', 'Other Drinks', 250, 'images/order-milk.jpg', 'Choice of Whole, Soy, 1%, 2%, etc. Served either hot or cold.', '', COLD + ' other'),
    item('Water', 'Other Drinks', 0, 'images/order-water.jpg', 'Cold water with ice.', '', COLD + ' other'),
    item('Apfelkuchen', 'Desserts & Pastries', 550, 'images/order-apfelkuchen.jpg', 'German apple cake, often served with whipped cream.', '', FOOD + ' ' + SWEET + ' pastry'),
    item('Bienenstich', 'Desserts & Pastries', 575, 'images/order-bienenstich.jpg', 'Yeast cake with vanilla cream and a honey almond topping.', '', FOOD + ' ' + SWEET + ' pastry bee sting'),
    item('Schwarzwälder Kirschtorte', 'Desserts & Pastries', 650, 'images/order-schwarzwalder-kirschtorte.jpg', 'Chocolate cake layered with cherries and whipped cream.', '', FOOD + ' ' + SWEET + ' black forest torte pastry'),
    item('Käsekuchen', 'Desserts & Pastries', 300, 'images/order-kaesekuchen.jpg', 'German-style cheesecake.', '', FOOD + ' ' + SWEET + ' cheesecake pastry'),
    item('Streuselkuchen', 'Desserts & Pastries', 525, 'images/order-streuselkuchen.jpg', 'Soft cake topped with buttery crumbs.', '', FOOD + ' ' + SWEET + ' crumb pastry'),
    item('Pretzel', 'Breads & Rolls', 400, 'images/order-pretzel.jpg', 'Soft pretzel with butter.', '', FOOD + ' brezel bread bakery snack'),
    item('Brötchen', 'Breads & Rolls', 325, 'images/order-broetchen.jpg', 'Crusty roll served plain or with butter and jam.', '', FOOD + ' roll bread bakery'),
    item('Belegte Brötchen', 'Breads & Rolls', 750, 'images/order-belegte-broetchen.jpg', 'Roll topped with cheese, ham, or cucumber.', '', FOOD + ' roll bread sandwich bakery'),
    item('Quiche', 'Savory', 850, 'images/order-quiche.jpg', 'Savory tart with seasonal vegetables or ham and cheese.', '', FOOD + ' savory lunch tart'),
    item('Soup of the Day', 'Savory', 700, 'images/order-soup.jpg', 'Rotating soup, such as potato, lentil, or tomato.', '', FOOD + ' savory lunch suppe'),
    item('T-Shirts', 'Apparel', 2500, 'images/tshirt.png', 'Black Coffee Haus tee. Available in XS to XXL.', '', 'merchandise merch shop gift shirt tee clothing wear'),
    item('Hoodies', 'Apparel', 5000, 'images/merch-hoodie.png', 'Black pullover hoodie. Available in XS to XXL.', '', 'merchandise merch shop gift hoodie sweatshirt clothing wear'),
    item('Crewneck', 'Apparel', 4000, 'images/merch-crewneck.png', 'Black crewneck sweatshirt. Available in XS to XXL.', '', 'merchandise merch shop gift sweatshirt sweater clothing wear'),
    item('Baseball Cap', 'Apparel', 2500, 'images/merch-cap.png', 'One size, adjustable.', '', 'merchandise merch shop gift hat clothing wear'),
    item('Ceramic Mug', 'Drinkware', 1500, 'images/merch-mug.png', 'Available in 11 oz, 15 oz.', '', 'merchandise merch shop gift cup coffee mug'),
    item('Reusable Water Bottle', 'Drinkware', 2200, 'images/merch-bottle.png', 'Available in 11 oz, 15 oz.', '', 'merchandise merch shop gift tumbler flask'),
    item('Glass', 'Drinkware', 600, 'images/merch-glass.png', 'Available in 1.5 oz, 12 oz, 16 oz.', '', 'merchandise merch shop gift cup shot tumbler'),
    item('Tote Bag', 'Bags', 200, 'images/merch-tote.png', 'Standard size, 15 x 17.', '', 'merchandise merch shop gift bag shopping'),
    item('Drawstring Bag', 'Bags', 2500, 'images/merch-drawstring.png', 'Standard size, 14 x 18 in.', '', 'merchandise merch shop gift bag backpack'),
    item('Sticker', 'Accessories', 300, 'images/merch-sticker.png', 'Small, 2-3 in wide.', '', 'merchandise merch shop gift stickers decal'),
    item('Coaster Set', 'Accessories', 1200, 'images/merch-coaster.png', 'Four coasters, 4 × 4 in each.', '', 'merchandise merch shop gift coasters table'),
    item('Pins', 'Accessories', 800, 'images/merch-pins.png', '1–1.5 in tall.', '', 'merchandise merch shop gift pin button badge'),

    section('Home', 'Page', 'index.html#home', 'images/coffee-beans-hero.jpg', 'Sip. Savor. Schnitzel. Welcome to Coffee Haus.', 'homepage welcome'),
    section('Unsere Geschichte (Our Story)', 'About', 'about.html#about-story-title', 'images/coffee-haus-story.jpg', 'Coffee Haus began in a little corner of Berlin, where a neighborhood baker and a homesick traveler turned a borrowed espresso machine into a place for stories, strong coffee, and second chances.', 'about us über uns history berlin baker'),
    section('Ja, das ist gut (Favorites)', 'Home', 'index.html#favorites-title', 'images/cappuccino.jpg', 'Our favorites: cappuccino, buttered brezel, apfelkuchen, Schwarzwälder Kirschtorte and more.', 'favorites popular best'),
    section('Photos', 'About', 'about.html#about-gallery-title', 'images/about-gallery-sign.jpg', 'A look inside Coffee Haus: our sign, coffee service, and favorite treats.', 'gallery pictures images'),
    section('Getränke (Drinks Menu)', 'Menu', 'menu.html#drinks-heading', 'images/about-gallery-coffee-pour.jpg', 'Hot coffee, iced coffee, hot tea, and iced tea.', 'menu speisekarte drinks beverages prices'),
    section('Essen (Food Menu)', 'Menu', 'menu.html#foods-heading', 'images/belegte-broetchen.jpg', 'Desserts and pastries, breads and rolls, and savory dishes.', 'menu speisekarte food prices'),
    section('Merchandise', 'Order', 'order-merchandise.html', 'images/merch-tshirt.png', 'Apparel, drinkware, bags, and accessories with the Coffee Haus logo.', 'merch shop store gifts apparel drinkware bags accessories'),
    section('Order Now (Jetzt Bestellen)', 'Order', 'order.html', 'images/coffee-beans-hero.jpg', 'Order drinks and food from Coffee Haus.', 'order online buy pickup'),
    section('Kontakt (Contact)', 'Contact', 'contact.html', 'images/about-gallery-coffee-service.jpg', 'Phone 123-456-7890, email Coffeehauspa@gmail.com. Send us a message with your name, email, and question.', 'contact phone email message form call reach'),
    section('Location', 'Contact', 'contact.html', 'images/coffee-haus-story.jpg', '418 Main Street, Bethlehem, PA 18018.', 'address directions map find where street pennsylvania'),
    section('Hours', 'Contact', 'contact.html', 'images/about-gallery-sign.jpg', 'Mon – Fri: 7 AM – 6 PM. Sat: 8 AM – 6 PM. Sun: 8 AM – 4 PM.', 'open opening closing time schedule monday tuesday wednesday thursday friday saturday sunday'),
    section('Cart', 'Page', 'cart.html', 'images/order-pretzel.jpg', 'Review the items in your cart and check out.', 'shopping basket checkout bag'),
    section('Sign Up / Login', 'Account', 'account.html', 'images/about-gallery-coffee-service.jpg', 'Log in or create a Coffee Haus account.', 'account login log in sign up register profile password')
  ];

  function normalize(text) {
    return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').toLowerCase();
  }

  function words(text) {
    return normalize(text).split(/[^a-z0-9]+/).filter(Boolean);
  }

  function matches(list, term) {
    return list.some(function (word) { return word.indexOf(term) === 0; });
  }

  ENTRIES.forEach(function (entry) {
    entry.nameWords = words(entry.name);
    entry.words = words([entry.name, entry.label, entry.description, entry.keywords].join(' '));
  });

  function search(query) {
    var terms = words(query);
    if (!terms.length) return ENTRIES.slice();

    return ENTRIES
      .map(function (entry) {
        var score = 0;
        for (var i = 0; i < terms.length; i++) {
          if (!matches(entry.words, terms[i])) return null;
          score += matches(entry.nameWords, terms[i]) ? 2 : 1;
        }
        return { entry: entry, score: score };
      })
      .filter(Boolean)
      .sort(function (a, b) { return b.score - a.score; })
      .map(function (match) { return match.entry; });
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function card(entry) {
    var article = el('article', 'search-result');
    var link = el('a', 'search-result__link');
    link.href = entry.href;

    var img = el('img');
    img.src = entry.image;
    img.alt = '';
    img.loading = 'lazy';

    var copy = el('div', 'search-result__copy');
    copy.appendChild(el('span', '', entry.type === 'item' ? entry.label : entry.label + ' · Section'));
    copy.appendChild(el('h3', '', entry.name));
    copy.appendChild(el('p', '', entry.description));
    if (entry.price && cart) copy.appendChild(el('p', 'search-result__price', cart.money(entry.price)));

    link.appendChild(img);
    link.appendChild(copy);
    article.appendChild(link);
    return article;
  }

  function render(query) {
    var results = search(query);
    grid.textContent = '';
    results.forEach(function (entry) { grid.appendChild(card(entry)); });
    empty.hidden = results.length > 0;
    status.textContent = query.trim()
      ? results.length + (results.length === 1 ? ' result' : ' results') + ' for “' + query.trim() + '”'
      : 'Showing all ' + results.length + ' menu items and sections';
  }

  function updateUrl(query) {
    var url = new URL(window.location.href);
    if (query.trim()) url.searchParams.set('q', query.trim());
    else url.searchParams.delete('q');
    window.history.replaceState(null, '', url);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    updateUrl(input.value);
    render(input.value);
  });

  input.addEventListener('input', function () {
    updateUrl(input.value);
    render(input.value);
  });

  input.value = new URLSearchParams(window.location.search).get('q') || '';
  render(input.value);
})();
