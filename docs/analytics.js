/* Google Analytics for blog.heycall-e.com.
 * Nothing is requested from Google until the reader accepts analytics cookies.
 * The choice is kept in the same cookie name and values as www.heycall-e.com. */
(() => {
  const GA_ID = 'G-R9T4KDRR07';
  const LIVE_HOST = 'blog.heycall-e.com';
  const COOKIE = 'calle_consent';
  const ONE_YEAR = 60 * 60 * 24 * 365;
  let loaded = false;
  let banner;

  const readChoice = () => {
    const match = document.cookie.match(/(?:^|; )calle_consent=(accepted|rejected)(?:;|$)/);
    return match ? match[1] : null;
  };

  const saveChoice = (choice) => {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${COOKIE}=${choice}; Path=/; Max-Age=${ONE_YEAR}; SameSite=Lax${secure}`;
  };

  function gtag() { window.dataLayer.push(arguments); }

  const enable = () => {
    // Local previews show the banner but never send data to the live property.
    if (location.hostname !== LIVE_HOST) return;
    window[`ga-disable-${GA_ID}`] = false;
    if (loaded) {
      gtag('consent', 'update', { analytics_storage: 'granted' });
      return;
    }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });
    gtag('js', new Date());
    gtag('config', GA_ID);
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.append(script);
  };

  const disable = () => {
    window[`ga-disable-${GA_ID}`] = true;
    if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' });
    for (const item of document.cookie.split('; ')) {
      const name = item.split('=')[0];
      if (!/^_ga(_|$)/.test(name)) continue;
      document.cookie = `${name}=; Path=/; Max-Age=0`;
      document.cookie = `${name}=; Path=/; Max-Age=0; Domain=.heycall-e.com`;
    }
  };

  const choose = (choice) => {
    saveChoice(choice);
    banner.hidden = true;
    if (choice === 'accepted') enable();
    else disable();
  };

  const init = () => {
    banner = document.createElement('section');
    banner.className = 'cookie-banner';
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML = '<p class="cookie-title">Cookies</p>'
      + '<p>We use essential cookies to keep this site working. With your OK, we’d also use analytics cookies to see what’s working and what isn’t. '
      + 'Read more in our <a href="https://www.heycall-e.com/privacy-policy/">Privacy Policy</a>.</p>'
      + '<div class="cookie-actions"><button type="button" data-choice="rejected">Essential only</button>'
      + '<button type="button" data-choice="accepted">Accept all</button></div>';
    banner.addEventListener('click', (event) => {
      const button = event.target.closest('[data-choice]');
      if (button) choose(button.dataset.choice);
    });

    const choice = readChoice();
    banner.hidden = choice !== null;
    document.body.append(banner);
    if (choice === 'accepted') enable();

    const links = document.querySelector('footer p');
    if (links) {
      const settings = document.createElement('button');
      settings.type = 'button';
      settings.className = 'cookie-settings';
      settings.textContent = 'Cookie settings';
      settings.addEventListener('click', () => {
        banner.hidden = false;
        banner.querySelector('button').focus();
      });
      links.append(' · ', settings);
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
