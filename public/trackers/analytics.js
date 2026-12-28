(function () {
  const saved = document.cookie
    .split('; ')
    .find((item) => item.startsWith('demo_analytics_id='));
  const id = saved ? saved.split('=')[1] : crypto.randomUUID();

  document.cookie = `demo_analytics_id=${id}; path=/; max-age=31536000; SameSite=Lax`;

  fetch('/collect/analytics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ visitorId: id, page: location.pathname }),
    keepalive: true
  });
})();
