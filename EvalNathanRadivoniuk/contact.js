  const form = document.getElementById('contactForm');
  const nom = document.getElementById('nom');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  const nomError = document.getElementById('nomError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const successMessage = document.getElementById('successMessage');

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  form.addEventListener('submit', function(event) {
    event.preventDefault();
    nomError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    successMessage.textContent = '';

    let valid = true;

    if (!nom.value.trim()) {
      nomError.textContent = 'Le nom est requis.';
      valid = false;
    }

    if (!email.value.trim()) {
      emailError.textContent = "L'email est requis.";
      valid = false;
    } else if (!validateEmail(email.value.trim())) {
      emailError.textContent = "Le format de l'email est invalide.";
      valid = false;
    }

    if (!message.value.trim()) {
      messageError.textContent = 'Le message est requis.';
      valid = false;
    }

    if (valid) {
      successMessage.textContent = "Merci pour votre message ! Nous vous répondrons bientôt.";
      form.reset();
    }
  });