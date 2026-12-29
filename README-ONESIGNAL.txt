MY SIX MONTHS — ONESIGNAL WEB PUSH SETUP

Files:
- index.html: includes the OneSignal Web SDK and your public OneSignal App ID.
- OneSignalSDKWorker.js: OneSignal service worker; keep it in the site root beside index.html.
- sw.js: your original app/PWA service worker; preserved.

IMPORTANT:
1. Upload the CONTENTS of this folder to the root of your existing GitHub Pages repository/site.
2. Keep OneSignalSDKWorker.js at the same root level as index.html. Do not rename it or place it in a subfolder.
3. Keep sw.js too; it is separate and must not be overwritten.
4. Open https://gombayjonathan7-dotcom.github.io/my-six-months/ in Chrome on your phone.
5. Reload, tap the bell in MY SIX MONTHS, and allow notifications.
6. In OneSignal, finish the setup only after the updated site is published and you have subscribed a device.

This connects the website to OneSignal and lets the device subscribe to web push. It does NOT yet create automatic recurring meal/workout schedules. Those need to be configured separately in OneSignal or through a secure scheduled backend. Never put a OneSignal REST API key in frontend files.
