(function () {
  var cart = window.CoffeeHausCart;
  if (!cart) return;

  function $(selector) { return document.querySelector(selector); }

  var items = cart.load();
  var layout = $('.checkout__layout');
  var empty = $('.checkout__empty');
  var done = $('.checkout__confirmation');

  if (!items.length) {
    empty.hidden = false;
    return;
  }
  layout.hidden = false;

  var list = $('.checkout__items');
  var total = 0;
  items.forEach(function (item) {
    total += item.price * item.qty;
    var row = document.createElement('li');
    var name = document.createElement('span');
    name.textContent = item.qty + ' \u00d7 ' + item.name;
    var price = document.createElement('span');
    price.textContent = cart.money(item.price * item.qty);
    row.append(name, price);
    list.appendChild(row);
  });
  $('.checkout__total').textContent = cart.money(total);

  // Pickup slots every 15 minutes starting 15 minutes from now, within a 7 AM - 6 PM window
  var select = $('#checkout-time');
  var asap = document.createElement('option');
  asap.value = 'As soon as possible';
  asap.textContent = 'As soon as possible';
  select.appendChild(asap);
  var now = new Date();
  var slot = new Date(Math.ceil((now.getTime() + 15 * 60000) / 900000) * 900000);
  for (var i = 0; i < 12 && slot.getHours() < 18; i++) {
    if (slot.getHours() >= 7) {
      var label = slot.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      var option = document.createElement('option');
      option.value = label;
      option.textContent = label;
      select.appendChild(option);
    }
    slot = new Date(slot.getTime() + 15 * 60000);
  }

  var form = $('.checkout__form');
  var error = $('.checkout__error');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var name = String(data.get('name')).trim();
    var email = String(data.get('email')).trim();
    var phone = String(data.get('phone')).trim();

    var message = '';
    if (!name) message = 'Please enter your name.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) message = 'Please enter a valid email address.';
    else if (phone.replace(/\D/g, '').length < 7) message = 'Please enter a valid phone number.';

    error.hidden = !message;
    error.textContent = message;
    if (message) return;

    $('.checkout__confirmation-text').textContent =
      'Thanks, ' + name + '. Your order of ' + cart.money(total) + ' will be ready for pickup (' +
      data.get('time') + ') at 418 Main Street. A confirmation will be sent to ' + email + '.';
    cart.clear();
    layout.hidden = true;
    done.hidden = false;
    done.scrollIntoView({ block: 'center' });
  });
})();
