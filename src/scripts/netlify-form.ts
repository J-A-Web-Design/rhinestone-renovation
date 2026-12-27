// Sends a form to Netlify Forms with fetch. Success shows only when Netlify answers OK.
// The form needs name, data-netlify="true" and a hidden form-name field (see src/data/forms.ts).

const FILE_LIMIT_BYTES = 6 * 1024 * 1024;

export function wireNetlifyForm(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;

  const show = (message: string, ok: boolean) => {
    status.textContent = message;
    status.dataset.state = ok ? 'ok' : 'error';
    status.setAttribute('role', ok ? 'status' : 'alert');
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const files = [...form.querySelectorAll<HTMLInputElement>('input[type=file]')].flatMap((input) => [...(input.files ?? [])]);
    const total = files.reduce((sum, file) => sum + file.size, 0);
    if (total > FILE_LIMIT_BYTES) {
      show(status.dataset.tooBig ?? 'Your files are too large to send.', false);
      return;
    }

    const data = new FormData(form);
    let body: BodyInit;
    if (files.length > 0) {
      // Files need multipart. Do not set Content-Type: the browser adds the boundary.
      body = data;
    } else {
      for (const input of form.querySelectorAll<HTMLInputElement>('input[type=file]')) data.delete(input.name);
      body = new URLSearchParams(data as unknown as Record<string, string>);
    }

    button.disabled = true;
    show(status.dataset.sending ?? 'Sending...', true);
    try {
      const response = await fetch('/', { method: 'POST', body });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      form.dispatchEvent(new CustomEvent('form:reset'));
      show(status.dataset.success ?? 'Thanks. We have your message.', true);
    } catch {
      show(status.dataset.error ?? 'Something went wrong. Please call or email us.', false);
    } finally {
      button.disabled = false;
    }
  });
}
