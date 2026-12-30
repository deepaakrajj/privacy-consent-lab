(function () {
  const POLICY_VERSION = '1.0';
  const manager = klaro.getManager(window.klaroConfig);
  let trackingWasOn = Object.values(manager.consents).includes(true);

  function getVisitorId() {
    const saved = document.cookie
      .split('; ')
      .find((item) => item.startsWith('store_visitor_id='));
    const id = saved ? saved.split('=')[1] : crypto.randomUUID();
    document.cookie = `store_visitor_id=${id}; path=/; max-age=15552000; SameSite=Lax`;
    return id;
  }

  function send(url, data) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      keepalive: true
    });
  }

  async function saveChoice(consents) {
    const visitorId = getVisitorId();
    const trackingIsOn = consents.analytics || consents.marketing;
    const withdrawn = trackingWasOn && !trackingIsOn;
    trackingWasOn = trackingIsOn;

    try {
      const response = withdrawn
        ? await send(`/api/consent/${visitorId}/withdraw`, {})
        : await send('/api/consent', {
            visitorId,
            categories: { analytics: consents.analytics === true, marketing: consents.marketing === true },
            policyVersion: POLICY_VERSION
          });
      if (!response.ok) console.error('Choice was not recorded:', response.status);
    } catch {
      console.error('Choice was not recorded: the store could not be reached.');
    }
  }

  if (window.marketingStoppedBySignal) {
    saveChoice({ analytics: manager.consents.analytics, marketing: false });
  }

  manager.watch({
    update(source, event, data) {
      if (event === 'saveConsents') saveChoice({ ...data.consents });
    }
  });
})();
