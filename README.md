# Shopping List App

A React Native (Expo) shopping list app written in TypeScript. It uses Redux
for state management and AsyncStorage to save the list between sessions.

# Socialify Image


<img src="https://socialify.git.ci/Thulile18/Shopping-List-App-Native/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="Shopping-List-App-Native" width="640" height="320" />




## Features
- Add, edit and delete items (name and quantity)
- Tick items as purchased
- Stats card with total, bought, to buy and a progress bar
- Messages when items are added, edited or deleted
- Error messages for empty names or bad quantities
- List is saved and reloaded when the app reopens
- Accessibility labels for screen readers
- Written in TypeScript (.ts and .tsx files)
- Search your items by name

## Setup (for developers)
1. Install Node.js and the Expo Go app on your phone
2. Clone the repository
3. Run `npm install`
4. Run `npx expo start --tunnel`
5. Scan the QR code (iPhone: use the Camera app, Android: use Expo Go)

## Run the tests

```bash
npm test
```

Expected result:

```
> shoppinglistapp@1.0.0 test
> jest

 PASS  __tests__/search.test.ts
 PASS  __tests__/actions.test.ts
 PASS  __tests__/store.test.ts
 PASS  __tests__/reducer.test.ts

Test Suites: 4 passed, 4 total
Tests:       18 passed, 18 total
Snapshots:   0 total
Time:        2.306 s
Ran all test suites.
```

What each test file checks:
- `actions.test.ts`: the action creators for adding, editing, deleting, ticking and loading items
- `reducer.test.ts`: how the reducer changes the state for each action
- `store.test.ts`: integration test with the actions, reducer and store working together
- `search.test.ts`: the search filter (partial names, capital letters, extra spaces, no results)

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

## User guide
1. **Add an item:** type a name, set the quantity, press Add Item.
2. **Mark as purchased:** tap the round checkbox next to the item.
3. **Edit an item:** tap the pencil icon, change the name or quantity, press Save (or Cancel).
4. **Delete an item:** tap the bin icon.
5. **Track progress:** the card at the top shows how many items you have bought.
6. Your list is saved automatically, so it will be there next time you open the app.
7. **Search:** type in the search box above your items to show only matching items. Tap the X to clear it.
