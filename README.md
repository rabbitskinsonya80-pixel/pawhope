# PawHope: Turning Compassion Into Action Through AI

Created by Sonya Rabbitskin, founder of Aligned Evolution Studio.

A working browser-based fundraising-draft assistant for PetFinder.my – AI Fur Good on Kaggle.

- [Live demo](https://pawhope-demo.rabbitskinsonya80.chatgpt.site)
- [Kaggle notebook (reproducible validation)](https://www.kaggle.com/code/sonjafaye/pawhope-validated-fundraising-assistant)
- [Walkthrough video](https://youtu.be/GC0_UqVU1fc)

## Reproduce

This repository contains the reviewed browser implementation (HTML, CSS, app.js and model.js) from the live demo, with its files flattened to the repository root and the optional walkthrough video referenced from the live site rather than duplicated here. To run the demo locally, serve the repository root with a static web server, e.g. `python -m http.server 8000`, then visit localhost:8000. For automated JavaScript checks, run `node test.mjs`. The Python model and validated Jupyter notebook are included; run all notebook cells to reproduce the internal validation.

The classifier is multinomial Naive Bayes with Laplace smoothing, learning from 18 wholly fictional examples in three rescue-need categories. It abstains if no known words appear or if its leading score is less than 0.55 above the next score. The draft is a template with user-supplied facts. The project does not use a paid inference API, scrape PetFinder.my, process donations, send messages, or store form inputs.

## Validation and limitations

Synthetic leave-one-out accuracy was 4/18 (22.2%), category coverage 6/18 (33.3%) and accuracy among suggested categories 4/6 (66.7%); a fixed food-only baseline is 6/18 (33.3%). Smoke tests do not demonstrate real-world performance. The project has not been tested on real shelter requests, and no fundraising revenue or conversion gain is verified. Rescuers must review all claims and verify fundraising links before sharing. Donations would be handled through a rescuer's existing verified provider, not PawHope.

Technology with purpose. Compassion in action.
