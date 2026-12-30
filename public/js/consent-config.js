window.klaroConfig = {
  version: 1,
  elementID: 'klaro',
  storageMethod: 'cookie',
  cookieName: 'store_consent',
  cookieExpiresAfterDays: 180,
  default: false,
  mustConsent: false,
  acceptAll: true,
  hideDeclineAll: false,
  lang: 'en',
  translations: {
    en: {
      privacyPolicyUrl: '/privacy.html',
      consentNotice: {
        description: 'Can we use cookies to count visits and to show ads? You can say no, and the store works the same.',
        learnMore: 'Choose by category'
      },
      acceptAll: 'Accept all',
      ok: 'Accept all',
      decline: 'Reject all',
      acceptSelected: 'Save my choice',
      save: 'Save my choice',
      purposes: { analytics: 'Analytics', marketing: 'Marketing' }
    }
  },
  services: [
    {
      name: 'analytics',
      title: 'Visit counting',
      description: 'Counts visits and pages. Uses one cookie.',
      purposes: ['analytics'],
      cookies: ['demo_analytics_id']
    },
    {
      name: 'marketing',
      title: 'Ads',
      description: 'Follows your interests to choose ads. Uses one cookie.',
      purposes: ['marketing'],
      cookies: ['demo_marketing_id']
    }
  ]
};

document.addEventListener('click', (event) => {
  if (event.target.closest('.cookie-settings')) {
    klaro.show(window.klaroConfig, true);
  }
  if (event.target.closest('.tracking-off')) {
    const manager = klaro.getManager(window.klaroConfig);
    manager.changeAll(false);
    manager.saveAndApplyConsents();
    document.getElementById('choice-message').textContent = 'Tracking is off.';
  }
});
