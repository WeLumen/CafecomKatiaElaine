const registrationForm = document.querySelector('#mastermind-form');
const registrationContact = document.querySelector('#registration-contact');

registrationForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = new FormData(registrationForm);
  const message = [
    'Olá! Gostaria de solicitar uma vaga no Mastermind Podológico de 1º de fevereiro de 2027.',
    `Nome: ${fields.get('fullName').trim()}`,
    `WhatsApp: ${fields.get('phone').trim()}`,
  ];

  if (fields.has('mug')) {
    message.push('Também tenho interesse na caneca oficial.');
  }

  const contactUrl = new URL(registrationContact.href);
  contactUrl.searchParams.set('text', message.join('\n'));
  window.location.assign(contactUrl.href);
});

registrationForm.hidden = false;
registrationContact.hidden = true;
