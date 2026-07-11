// Contact form: submit as JSON, show inline status.
(function () {
  const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'];

  // Pull UTM attribution off the page URL so submissions can be traced back
  // to the campaign that drove them. Only non-empty params are included.
  function extractUtm(search) {
    const params = new URLSearchParams(search || '');
    const utm = {};
    UTM_KEYS.forEach((key) => {
      const value = (params.get(key) || '').trim();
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
      ...extractUtm(search),
    };
  }

  // Expose pure helpers for unit tests (Node) without touching the DOM.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { extractUtm, buildPayload };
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
})();
