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

if (navigator.globalPrivacyControl === true) {
  const { klaroConfig } = window;
  klaroConfig.services = klaroConfig.services.filter((service) => service.name !== 'marketing');
  klaroConfig.translations.en.consentNotice.description =
    'Your browser sends a privacy signal, so ads tracking stays off. Can we use one cookie to count visits? You can say no, and the store works the same.';

  const saved = document.cookie.split('; ').find((item) => item.startsWith('store_consent='));
  if (saved) {
    const choice = JSON.parse(decodeURIComponent(saved.split('=')[1]));
    if (choice.marketing) {
      choice.marketing = false;
      document.cookie = `store_consent=${encodeURIComponent(JSON.stringify(choice))}; path=/; max-age=15552000; SameSite=Lax`;
      window.marketingStoppedBySignal = true;
    }
  }
  document.cookie = 'demo_marketing_id=; path=/; max-age=0';

  const signalMessage = document.getElementById('signal-message');
  if (signalMessage) {
    signalMessage.textContent = 'Your browser sends a privacy signal (Global Privacy Control). Ads tracking stays off.';
  }
}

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
