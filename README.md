# Tiiphula — NBM Daily Guide

React Native app (Expo SDK 57, expo-router) converted from the original HTML/CSS
prototype, which is archived unchanged in [legacy-web/](legacy-web/).

## Running

```bash
npm install      # already done
npm start        # then scan the QR code with Expo Go
npm run android  # or open directly on a device/emulator
npm run web
```

## Structure

| Path | Screen | Replaces |
| --- | --- | --- |
| `app/_layout.js` | Navigation stack | — |
| `app/index.js` | Splash | `index.html` + `style.css` + `animations.css` |
| `app/details.js` | Name / service centre form | `details.html` + `details.css` |
| `app/dashboard.js` | Topic grid | `#dashboard` in `dashboard.html` |
| `app/topic/[id].js` | Slide viewer | `#information` + inline `<script>` |
| `app/centres.js` | Service centre updates feed | new |
| `src/content.js` | Slide copy, centres, updates | inline `showInfo()` data |
| `src/UserContext.js` | Holds name + selected centre | new |
| `src/theme.js` | Colours and shadows | shared CSS values |
| `src/components/` | `Header`, `PrimaryButton`, `CentreSelect` | `.header`, `.btn`, `.back`, `<select>` |

## Editing the service centre updates

Open `src/content.js` and edit the `centreUpdates` array. The entries there are
placeholders. Each one looks like:

```js
{
  id: 'u7',                  // any unique string
  sort: '2026-08-01',        // YYYY-MM-DD, drives ordering
  date: '1 August 2026',     // shown on the card
  centre: 'All Centres',     // a name from serviceCentres, or 'All Centres'
  tag: 'Service',            // small pill label
  title: 'Headline',
  body: 'Full text of the update.',
}
```

Anything set to `'All Centres'` shows for everyone. Anything set to a specific
centre only shows for staff who picked that centre on the details screen.

## Notes on the conversion

- The `.phone` / `.notch` frame was a browser mock-up of a handset, so it is gone —
  the device *is* the frame now. Safe-area insets handle the notch instead.
- Navigation uses real screen transitions rather than showing/hiding `<div>`s.
- The form now validates and passes the name and service centre to the dashboard,
  which greets the user by name.
- `purpose.html` was orphaned (nothing linked to it, and its stylesheet path was
  broken). Its Why We Exist / Mission / Vision copy now fills the three `"...."`
  placeholder slides under the **Our Purpose** topic.
- The duplicate `Zomba` entry in the service centre list was removed.
- Slide text is reproduced verbatim, typos included.
- Every screen is built to fit without clipping: the splash and details screens
  put their logo in a `flex: 1` box so it shrinks rather than pushing the button
  off-screen, and all screens sit in a scrolling container as a fallback for
  large accessibility font sizes.
- The `<select>` became a modal sheet rather than a native picker, which keeps
  the field 52pt tall on every platform (an inline iOS picker is ~200pt and
  would not fit).
