# EcoLens AI

EcoLens AI is a static, browser-only energy conservation app and landing page for a school innovation project. It presents the product story and includes a working prototype that estimates appliance electricity usage, standby waste, solar potential, carbon impact, and savings.

## Included app capabilities

- Landing page with animated hero, storytelling sections, feature showcases, sustainability counters, comparison cards, team profiles, and footer.
- Appliance estimator with image upload preview, appliance selection, daily usage hours, tariff input, standby power input, and monthly bill input.
- Instant calculations for monthly kWh, estimated cost, standby loss, carbon emissions, recommended solar system size, yearly generation, yearly savings, and payback estimate.
- Canvas-based dashboard charts for usage trends and appliance comparisons.
- Saved scenarios persisted in `localStorage` so visitors can compare recent estimates on the same browser.
- Responsive layout for smaller screens, while keeping the design desktop-first.

## Run locally

No build step or backend is required:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000/` in a browser.

## Project status

The current version is an end-to-end static prototype: the website, interactive estimator, dashboard visuals, local persistence, and solar/standby calculations are ready for presentation. Future production work would replace the simulated AI estimate with a trained recognition service, add account storage, connect to live electricity tariffs, and validate calculations against regional energy data.
