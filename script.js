const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const query = document.getElementById('query').value.trim();

  if (name && email && query) {
    formMessage.style.color = 'green';
    formMessage.textContent = "Thank you for contacting me, " + name + "!";
    form.reset();
  } else {
    formMessage.style.color = 'red';
    formMessage.textContent = "Please fill out all fields.";
  }
});
