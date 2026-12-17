(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;

  var RECIPIENT = 'Coffeehauspa@gmail.com';
  var status = form.querySelector('.contact-form__status');

  function show(message, isError) {
    status.hidden = false;
    status.classList.toggle('is-error', !!isError);
    status.textContent = message;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = form.elements.Name.value.trim();
    var email = form.elements.Email.value.trim();
    var message = form.elements.Message.value.trim();

    if (!name || !email || !message) {
      show('Please fill in your name, email, and message.', true);
      (!name ? form.elements.Name : !email ? form.elements.Email : form.elements.Message).focus();
      return;
    }

    var subject = 'Coffee Haus message from ' + name;
    var body = 'Name: ' + name + '\r\nEmail: ' + email + '\r\n\r\n' + message;
    var href = 'mailto:' + RECIPIENT +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    window.location.href = href;
    show('Thanks, ' + name + '! Your email app should open with your message ready to send. If it doesn\u2019t, email us at ' + RECIPIENT + '.');
    form.reset();
  });
})();
