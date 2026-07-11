// Contact form: submit as JSON, show inline status.
(function () {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  function buildPayload(formEl) {
    const fd = new FormData(formEl);
    return {
      name: fd.get('name') || '',
      email: fd.get('email') || '',
      phone: fd.get('phone') || '',
      message: fd.get('message') || '',
    };
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Sending…';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload(form)),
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
