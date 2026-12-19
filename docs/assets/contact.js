// Enable only after both Netlify notification routes are configured.
const enableMessages = false;
for (const form of document.querySelectorAll('.inquiry form')) {
  const ready = enableMessages && location.protocol === 'https:' &&
    form.querySelector('input[name="form-name"]')?.value === form.getAttribute('name');
  if (ready) {
    form.querySelector('fieldset').disabled = false;
    form.querySelector('.pending').hidden = true;
  } else form.addEventListener('submit', event => event.preventDefault());
}
