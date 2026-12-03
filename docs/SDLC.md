# SDLC Document: Shopping List App

## 1. Planning
- Goal: a React Native shopping list app using Redux and local persistence.
- Tools: Expo, Redux, AsyncStorage, Jest.
- Phases: Planning, Requirements, Design, Implementation, Testing, Deployment, Maintenance.

## 2. Requirements
User stories:
- As a shopper, I can add an item with a name and quantity.
- As a shopper, I can edit an item's name or quantity.
- As a shopper, I can delete an item.
- As a shopper, I can tick an item as purchased.
- As a shopper, I see a message when I add, edit or delete.
- As a shopper, I see an error if I enter bad data.
- As a shopper, my list is still there when I reopen the app.
- As a shopper using a screen reader, every control has a label.
- As a shopper, I can search my list by typing part of an item name.

## 3. Design
- Layout: header (title and progress), message area, add form card, list of item cards.
- State: one Redux store with { items: [] }.
- Item shape: { id, name, quantity, purchased }.
- Folders: constants, redux, utils, components, screens, __tests__.

## 4. Implementation
Built in small steps, one commit per step (see git history).

## 5. Testing
Automated: Jest tests for actions, reducer and store (npm test).
Manual checklist:
- [X] Add an item
- [X] Add with an empty name shows an error
- [X] Add with quantity 0 shows an error
- [X] Edit name and quantity
- [X] Cancel an edit
- [X] Tick and untick an item
- [X] Delete an item
- [X] Close and reopen: the list is still there
- [X] Messages disappear after a few seconds
- [X] Search finds items by part of the name
- [X] Search ignores capital letters
- [X] Clear button resets the search
- [X] Searching for something that doesn't exist shows "No items found"

## 6. Deployment
- Preview: Expo Go on a phone.
- Release: tag v1.0.0 on GitHub after all tests pass.

## 7. Maintenance
- Bugs are logged as GitHub issues and fixed on a branch.
- Ideas for later: categories, clear all purchased, dark mode.