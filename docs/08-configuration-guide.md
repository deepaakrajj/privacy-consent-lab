# Configuration guide

For the person who maintains the store. Simulation.

## Change the banner text

1. Open `public/js/consent-config.js`.
2. Change the text inside `consentNotice`.
3. If the meaning changes, also change the policy version (see below).

## Change how long choices are remembered

The choice lasts 180 days. Change it in two places so they match:

- `cookieExpiresAfterDays` in `public/js/consent-config.js`, in days
- `max-age` in `public/js/consent-save.js`, in seconds

## Publish a new policy version

1. Add the new number to `POLICY_VERSIONS` in `src/consent.js`. Keep the old numbers.
2. Change `POLICY_VERSION` in `public/js/consent-save.js`.
3. To ask every visitor again, rename the cookie `store_consent` in `public/js/consent-config.js` and `src/trackers.js`. A new policy number alone does not ask again.

## Add a tracker

Ask first: do we need it, what data does it use, and who receives the data? Update the data inventory and the impact assessment before the code.

1. Add it to `services` in `public/js/consent-config.js`, with its cookie names.
2. Add its script to the 3 pages with `type="text/plain"`. Without this, it runs before consent.
3. Add its name to `TRACKERS` in `src/trackers.js`.
4. If it is a new category, the consent table and the consent service need a new field too.
5. Add a test that proves it does not run before consent.

## Change how long data is kept

Change the time limits in `src/retention.js`, then update the data inventory and the signup form.

## After any change

Run `docker compose up -d --build --wait`, then `npm test`. The first time, run `npm ci` and `npx playwright install --with-deps chromium` before the tests.
