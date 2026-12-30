const form = document.getElementById('signup-form');
const message = document.getElementById('message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  try {
    const response = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    message.textContent = result.message;
    if (response.ok) form.reset();
  } catch {
    message.textContent = 'Could not reach the store. Try again.';
  }
});
