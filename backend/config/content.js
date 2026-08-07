/**
 * Editable copy for Events Ticketing System.
 * Change wording here — frontend loads via GET /api/content.
 */
module.exports = {
  brandName: 'Events Ticketing System',
  brandShort: 'ETS',
  event: {
    artist: 'Dua Lipa',
    venue: 'The O2 Arena',
    city: 'London',
    dateLabel: '30 November 2026',
    salesStartLabel: '1 July 2026',
    tagline: 'Book live seats in seconds — verified accounts unlock early-bird pricing.',
  },
  homepage: {
    eyebrow: 'Live events · London',
    headline: 'Events Ticketing System',
    subhead: 'Dua Lipa at The O2 — 30 Nov 2026. Mobile-first booking with secure checkout.',
    ctaPrimary: 'Browse seats',
    ctaSecondary: 'Create account',
    detailsTitle: 'Tonight’s essentials',
    detailsIntro: 'Four clear tiers. Group tickets for families. Real-time stock. QR on every pass.',
    goodToKnowTitle: 'Booking rules',
    goodToKnow: [
      'Under-16s need an adult on the same order.',
      'Guest checkout needs email only — guest buys are non-refundable.',
      'Cancellations (eligible types) until 72 hours before showtime — 20% fee.',
      'Amendments are upgrades only.',
    ],
  },
  discountsBanner: {
    registeredHint: 'Verified accounts: July 10% · August 5% · September 10%.',
    guestHint: 'Create a verified account for seasonal discounts.',
  },
  auth: {
    verifyTitle: 'Confirm your email',
    verifyHelp: 'Type the 6-digit code, or tap the link we emailed you.',
    unverifiedLogin: 'Verify your email before signing in.',
    resendLabel: 'Send code again',
    forgotTitle: 'Recover access',
    forgotHelp: 'We will email a reset code to your ETS account.',
    resetTitle: 'Choose a new password',
    resetHelp: 'Enter the code from your email, then set a new password.',
  },
  emails: {
    verifySubject: 'Confirm your Events Ticketing System account',
    resetSubject: 'Reset your Events Ticketing System password',
    ticketSubjectPrefix: 'Your ETS ticket',
  },
};
