// Contact form: submit as JSON, show inline status.
(function () {
  const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'];

  // Pull UTM attribution params off the page URL's query string. Missing or
  // empty params are simply left out of the payload.
  function readUtmParams(search) {
    const params = new URLSearchParams(search || '');
    const utm = {};
    UTM_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) utm[key] = value;
    });
    return utm;
  }

  function buildPayload(formEl, search) {
    const fd = new FormData(formEl);
    return {
      name: fd.get('name') || '',
      email: fd.get('email') || '',
      message: fd.get('message') || '',
      ...readUtmParams(search),
    };
  }

  // Loadable in node for unit tests; only the DOM wiring below needs a browser.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { readUtmParams, buildPayload };
  }

  if (typeof document === 'undefined') return;

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Sending…';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload(form, window.location.search)),
      });
      const body = await res.json();
      if (body.ok) {
        form.reset();
        status.textContent = 'Thanks — we will be in touch shortly.';
      } else {
        status.textContent = Object.values(body.errors || {}).join(' ') || 'Please check the form.';
      }
    } catch {
      status.textContent = 'Something went wrong — please try again.';
    }
  });

  // Expose for unit tests.
  window.__buildContactPayload = buildPayload;
  window.__readUtmParams = readUtmParams;
})();
