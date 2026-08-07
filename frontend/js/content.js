window.SiteContent = {
  brandName: 'Events Ticketing System',
  brandShort: 'ETS',
  homepage: {
    eyebrow: 'Live events · London',
    headline: 'Events Ticketing System',
    subhead: 'Dua Lipa at The O2 — 30 Nov 2026.',
    ctaPrimary: 'Browse seats',
    ctaSecondary: 'Create account',
    detailsTitle: 'Tonight’s essentials',
    detailsIntro: 'Four clear tiers. Group tickets for families.',
    goodToKnowTitle: 'Booking rules',
    goodToKnow: [],
  },
  event: { dateLabel: '30 November 2026', venue: 'The O2 Arena', city: 'London' },
  discountsBanner: {
    registeredHint: 'Registered accounts: July 10% · August 5% · September 10%.',
    guestHint: 'Create an account for seasonal discounts.',
  },
  auth: {
    verifyTitle: 'Email confirmation',
    verifyHelp: 'Email OTP verification is not required — you can sign in directly.',
    unverifiedLogin: 'You can sign in with your password.',
    resendLabel: 'Back to sign in',
    forgotTitle: 'Recover access',
    forgotHelp: 'We will email a reset code to your ETS account.',
    resetTitle: 'Choose a new password',
    resetHelp: 'Enter the code from your email, then set a new password.',
  },
};

async function loadSiteContent() {
  try {
    const data = await API.get('/content');
    if (data.content) window.SiteContent = { ...window.SiteContent, ...data.content };
  } catch { /* defaults */ }
  applyContentBindings();
  return window.SiteContent;
}

function applyContentBindings() {
  const c = window.SiteContent;
  document.querySelectorAll('[data-content]').forEach((el) => {
    const path = el.getAttribute('data-content').split('.');
    let val = c;
    for (const k of path) val = val?.[k];
    if (typeof val === 'string') el.textContent = val;
  });
  document.querySelectorAll('[data-content-list]').forEach((el) => {
    const path = el.getAttribute('data-content-list').split('.');
    let val = c;
    for (const k of path) val = val?.[k];
    if (Array.isArray(val)) el.innerHTML = val.map((i) => `<li>${i}</li>`).join('');
  });
}
window.loadSiteContent = loadSiteContent;
