// Set true only after configuring and testing Netlify notifications.
const enableMessages = false;
for (const form of document.querySelectorAll('.inquiry form')) {
  const live = enableMessages && location.protocol === 'https:' &&
    form.querySelector('input[name="form-name"]')?.value === form.getAttribute('name');
  const fields = form.querySelector('fieldset');
  const banner = form.querySelector('.pending');
  const fr = document.documentElement.lang.startsWith('fr');
  if (live) {
    banner.hidden = true;
  } else {
    form.addEventListener('submit', event => event.preventDefault());
    form.autocomplete = 'off';
    for (const input of fields.querySelectorAll('input')) input.autocomplete = 'off';
    const check = fields.querySelector('button');
    check.type = 'button';
    check.textContent = fr ? 'Vérifier les champs' : 'Check entries';
    banner.textContent = fr ? 'Démonstration. Utilisez des données fictives. Aucun message ne sera envoyé.' : 'Preview only. Use sample details. No message will be sent.';
    fields.querySelector('p').textContent = fr ? 'Ne saisissez aucun renseignement personnel ou bancaire.' : 'Please leave out personal and payment information.';
    const status = document.createElement('p');
    status.setAttribute('role','status');
    check.after(status);
    check.addEventListener('click', () => {
      status.textContent = form.reportValidity() ? (fr ? 'Tous les champs requis sont remplis. Aucun message envoyé.' : 'All required fields are complete. No message was sent.') : '';
    });
    const reset = document.createElement('button');
    reset.type = 'reset';
    reset.textContent = fr ? 'Effacer' : 'Clear';
    check.after(document.createTextNode(' '), reset);
    for (const event of ['input','reset']) form.addEventListener(event, () => status.textContent = '');
    window.addEventListener('pagehide', () => form.reset());
  }
  const topic = form.elements.namedItem('topic');
  const languageLink = document.querySelector('.langlink');
  function updateLanguageLink() {
    if (languageLink) languageLink.hash = topic.value;
  }
  function selectTopic() {
    const key = location.hash.slice(1);
    topic.value = key === 'kit' ? 'kit' : 'association';
    updateLanguageLink();
    if (key) form.closest('section').scrollIntoView({block:'start'});
  }
  fields.disabled = false;
  selectTopic();
  window.addEventListener('hashchange', selectTopic);
  topic.addEventListener('change', updateLanguageLink);
  form.addEventListener('reset', () => queueMicrotask(selectTopic));
}
