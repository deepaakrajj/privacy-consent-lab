const rightsForm = document.getElementById('rights-form');
const codeForm = document.getElementById('code-form');
const rightsMessage = document.getElementById('rights-message');
const rightsResult = document.getElementById('rights-result');
let request = {};

async function post(url, data) {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return { ok: response.ok, body: await response.json() };
  } catch {
    return { ok: false, body: { message: 'Could not reach the store. Try again.' } };
  }
}

rightsForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  request = { email: rightsForm.elements.email.value, type: event.submitter.value };
  const { ok, body } = await post('/api/rights/code', request);
  rightsMessage.textContent = body.message;
  rightsResult.textContent = '';
  codeForm.hidden = !ok;
});

codeForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const { ok, body } = await post('/api/rights/complete', { ...request, code: codeForm.elements.code.value });
  rightsMessage.textContent = body.message;
  if (!ok) return;
  if (body.data) rightsResult.textContent = JSON.stringify(body.data, null, 2);
  if (body.deleted) rightsResult.textContent = `Deleted: ${body.deleted}\nKept: ${body.kept}`;
  codeForm.reset();
  codeForm.hidden = true;
});
