# Bundle Builder — Frontend Take-Home

A two-column security-system bundle builder built with React + Vite, Zustand, and Tailwind CSS.

## Tech Stack

- React + Vite
- Zustand (state management + localStorage persistence)
- Tailwind CSS v4

## Run Locally

```bash
git clone https://github.com/MohamedNasr18/bundle-builder.git
cd bundle-builder
npm install
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

## Data

All product, step, and review panel data lives in `src/data/products.json`. The app is fully data-driven — no per-product markup is hardcoded in components.

## Decisions & Tradeoffs

- **Plan / Sensors / Extra Protection steps**: These render as fully functional accordion steps (expand/collapse, selection counter, Next button) but currently contain no product data, since the provided Figma reference only showed these steps in their collapsed state with no expanded design to work from. The review panel's pre-populated Sensors/Accessory/Plan line items are seeded statically from the design, per the task's own note that these have "no add-control in this view."

- **Static seed totals**: A few of the review panel's initial numbers (e.g. Wyze Cam Pan v3 showing $47.98 for quantity 2, rather than $34.98 × 2) don't cleanly match unit price × quantity — this mismatch exists in the original Figma mock itself. These specific pre-populated lines are rendered as static seed values rather than live-calculated, while all interactive quantity changes made by the shopper use real unit-price math going forward.

- **No stock/quantity limit**: The task spec doesn't mention inventory limits, so quantity steppers have no max cap.

- **Persistence**: Implemented via Zustand's `persist` middleware with auto-save on every state change (rather than only on "Save my system for later" click), so a shopper's configuration survives page reloads or return visits automatically.

- **Checkout**: Per the task's explicit note that Checkout "has nowhere to go in this prototype," it shows a simple confirmation alert rather than any real payment flow.

## What's Not Finished / Known Limitations

- Colors, spacing, and typography are a close approximation of the Figma design based on manually-inspected values, not an exact design-token export — minor visual deviations may remain.
- Product and variant images are placeholders where real assets weren't available.