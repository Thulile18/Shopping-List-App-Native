# Shopping List App

A React Native (Expo) shopping list app written in TypeScript. It uses Redux
for state management and AsyncStorage to save the list between sessions.

## Features
- Add, edit and delete items (name and quantity)
- Tick items as purchased
- Stats card with total, bought, to buy and a progress bar
- Messages when items are added, edited or deleted
- Error messages for empty names or bad quantities
- List is saved and reloaded when the app reopens
- Accessibility labels for screen readers
- Written in TypeScript (.ts and .tsx files)

## Setup (for developers)
1. Install Node.js and the Expo Go app on your phone
2. Clone the repository
3. Run `npm install`
4. Run `npx expo start --tunnel`
5. Scan the QR code (iPhone: use the Camera app, Android: use Expo Go)

## Run the tests
npm test

## Check the types
npx tsc --noEmit

## Project structure
- `src/redux` - action types, actions, reducer, store
- `src/types` - TypeScript types for items, state and actions
- `src/components` - AppButton, IconButton, AddItemForm, ShoppingItem, StatsCard, EmptyState, Message
- `src/screens` - ShoppingListScreen
- `src/utils` - validation and storage helpers
- `src/constants` - texts, theme, icons and config values
- `__tests__` - Redux tests
- `docs` - SDLC document

## Development process (SDLC)
See docs/SDLC.md for planning, requirements, design, testing, deployment and
maintenance notes.

## Design principles (CRAP)
- Contrast: gradient green header, white cards on a light background, big bold numbers vs small grey labels, orange for to-buy and green for bought
- Repetition: shared theme (colors, spacing, sizes, shadow), one AppButton and one IconButton used everywhere, all cards share the same radius and shadow
- Alignment: same page margins everywhere, three equal stat columns, icon buttons aligned on the right of each card
- Proximity: quantity pill sits under the item name, edit and delete icons sit together, form labels sit directly above their inputs

## User guide
1. **Add an item:** type a name, set the quantity, press Add Item.
2. **Mark as purchased:** tap the round checkbox next to the item.
3. **Edit an item:** tap the pencil icon, change the name or quantity, press Save (or Cancel).
4. **Delete an item:** tap the bin icon.
5. **Track progress:** the card at the top shows how many items you have bought.
6. Your list is saved automatically, so it will be there next time you open the app.