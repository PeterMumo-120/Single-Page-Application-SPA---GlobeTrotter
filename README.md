# GlobeTrotter – Infinite Country Explorer (SPA)

## Project Overview
This project is a Single Page Application (SPA) built using HTML, CSS, and vanilla JavaScript.  
The goal of the application is to allow users to search for a country and explore its details without refreshing the page.

The app also allows users to click on neighboring countries and continue navigating between countries infinitely, all within the same page.

---

## Core Features Implemented

### 1. Country Search
Users can enter a country name in the search input and click the search button.  
The application fetches data from the REST Countries API and displays the results dynamically.

---

### 2. Dynamic Country Details
The following data is fetched and displayed:
- Flag image
- Country name
- Native name
- Capital city
- Region
- Population (formatted with commas)
- Languages (as a list)
- Neighboring countries (as clickable buttons)

All content is updated using JavaScript without reloading the page.

---

### 3. Native Name Logic (Dynamic Object Keys)
The REST Countries API returns native names inside an object where the key depends on the language code (e.g. `spa`, `fin`, `deu`).

Because these keys are not predictable, the code does not hardcode any language key.

Instead, the project uses:
```js
Object.values(country.name.nativeName)
