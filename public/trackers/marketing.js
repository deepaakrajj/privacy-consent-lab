(function () {
  const saved = document.cookie
    .split('; ')
    .find((item) => item.startsWith('demo_marketing_id='));
  const id = saved ? saved.split('=')[1] : crypto.randomUUID();

  document.cookie = `demo_marketing_id=${id}; path=/; max-age=7776000; SameSite=Lax`;

  fetch('/collect/marketing', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ visitorId: id, page: location.pathname, referrer: document.referrer }),
    keepalive: true
  });
})();
