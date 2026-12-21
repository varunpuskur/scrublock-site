// The public TestFlight link, e.g. "https://testflight.apple.com/join/XXXXXXXX".
// Empty = beta not open: people join the waitlist. Filled = they get the app right after signing up.
window.SL_TESTFLIGHT = "https://testflight.apple.com/join/thZdzARq";
// Preview on your own computer only: add ?tf=demo to the address.
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get("tf") === "demo")
  window.SL_TESTFLIGHT = "https://testflight.apple.com/join/DEMO";
if (!/^https:\/\/testflight\.apple\.com\/join\/\w+$/.test(window.SL_TESTFLIGHT)) window.SL_TESTFLIGHT = "";
