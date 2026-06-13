# AquaAI

**Sustainable AI Awareness Chrome Extension**

AquaAI is a Chrome extension that estimates the water and energy cost of AI prompts in real time. Using prompt engineering analysis and rule-based calculations, it surfaces environmental impact feedback to users and suggests more efficient alternatives — making the hidden cost of AI visible.

---

## Project status

🚧 In active development. Core prompt analyzer and extension UI are in progress.

---

## Features (planned)

- Real-time prompt-level analysis estimating water and energy usage per AI query
- Feedback engine suggesting shorter, more efficient prompt alternatives
- Structured event-logging schema for aggregate environmental impact tracking
- Analytics dashboard for visualizing per-user AI usage trends over time
- Supports major AI platforms (ChatGPT, Claude, Gemini, Copilot)

---

## Tech stack

| Layer | Technology |
|---|---|
| Extension | JavaScript, HTML, CSS, Chrome Extension APIs (Manifest V3) |
| Prompt analysis | Rule-based JS engine |
| Event logging | Structured JSON schema |
| Future analytics | Python (Pandas, Matplotlib) |

---

## Project structure

```
aquaai/
├── src/
│   ├── extension/          # Chrome extension UI and background scripts
│   │   ├── manifest.json
│   │   ├── popup.html
│   │   ├── popup.js
│   │   └── content.js
│   ├── analyzer/           # Prompt analysis and estimation engine
│   │   └── estimator.js
│   └── logger/             # Structured usage event logging
│       └── eventLogger.js
├── tests/
├── docs/
└── README.md
```

---

## Getting started

1. Clone this repo
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked** and select the `src/extension/` folder
5. The AquaAI icon will appear in your Chrome toolbar

---

## How the estimation works

AquaAI uses a rule-based model to approximate resource usage:

```
estimated_water_ml  = token_count × 0.0085   (ml per token, approximate)
estimated_energy_wh = token_count × 0.001    (Wh per token, approximate)
```

These are conservative estimates based on published research on large language model inference costs. Exact figures vary by model, hardware, and data center.

**References:**
- Li et al. (2023). "Making AI Less 'Thirsty'." UC Riverside / UT Arlington.
- IEA (2024). Electricity 2024 — AI and energy demand projections.

---

## Privacy

AquaAI processes all data locally in your browser. No prompt text is transmitted or stored externally. Usage logs are stored locally in `chrome.storage.local`.

---

## Contributing

This project is part of an ongoing portfolio. Contributions and feedback welcome — open an issue or submit a pull request.

---

## Author

Asmita Dulla · [linkedin.com/in/asmita-dulla](https://linkedin.com/in/asmita-dulla) · [github.com/asmitadulla](https://github.com/asmitadulla)
