(() => {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  // The custom webhook is public in a static site; never put a private API key here.
  const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/98m7yn23ecvvbuis6prch60tyk558ftr';

  const status = document.querySelector('#contact-status');
  const submitButton = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const fields = new FormData(form);
    if (String(fields.get('company') || '').trim()) {
      status.textContent = 'This message could not be sent. Please try again.';
      return;
    }

    const body = new URLSearchParams();
    for (const [key, value] of fields.entries()) {
      if (typeof value === 'string') body.set(key, value.trim());
    }

    submitButton.disabled = true;
    status.textContent = 'Sending your message…';

    try {
      const response = await fetch(MAKE_WEBHOOK_URL, {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission was not confirmed');

      form.reset();
      status.textContent = 'Message sent. I’ll get back to you by email.';
    } catch {
      status.textContent = 'I couldn’t confirm delivery. Please email me directly at nqnhu1@gmail.com.';
    } finally {
      submitButton.disabled = false;
    }
  });
})();
