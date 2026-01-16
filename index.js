const searchBtn = document.getElementById("search-btn");
const input = document.getElementById("search-input");

const flag = document.getElementById("flag");
const countryName = document.getElementById("country-name");
const nativeName = document.getElementById("native-name");
const capital = document.getElementById("capital");
const region = document.getElementById("region");
const population = document.getElementById("population");

const languagesList = document.getElementById("languages-list");
const bordersDiv = document.getElementById("border-buttons");
const errorMsg = document.getElementById("error-message");

/* Fetch country by name */
async function getCountry(name) {
  errorMsg.textContent = "";

  try {
    const res = await fetch(
      `https://restcountries.com/v3.1/name/${name}?fullText=true`
    );

    if (!res.ok) throw new Error();

    const data = await res.json();
    displayCountry(data[0]);

  } catch {
    clearPage();
    errorMsg.textContent = "Country not found";
  }
}

/* Display country details */
function displayCountry(country) {
  flag.src = country.flags.svg;
  countryName.textContent = country.name.common;

  // Native name (dynamic key)
  if (country.name.nativeName) {
    nativeName.textContent =
      Object.values(country.name.nativeName)[0].common;
  } else {
    nativeName.textContent = "N/A";
  }

  capital.textContent = country.capital?.[0] || "N/A";
  region.textContent = country.region;
  population.textContent = country.population.toLocaleString();

  showLanguages(country.languages);
  showBorders(country.borders);
}

/* Languages list */
function showLanguages(languages) {
  languagesList.innerHTML = "";

  if (!languages) return;

  Object.values(languages).forEach(lang => {
    const li = document.createElement("li");
    li.textContent = lang;
    languagesList.appendChild(li);
  });
}

/* Border buttons */
function showBorders(borders) {
  bordersDiv.innerHTML = "";

  if (!borders) {
    bordersDiv.textContent = "No neighboring countries";
    return;
  }

  borders.forEach(code => {
    const btn = document.createElement("button");
    btn.textContent = code;
    btn.className = "neighbor-btn";

    btn.onclick = () => getByCode(code);

    bordersDiv.appendChild(btn);
  });
}

/* Fetch country by code */
async function getByCode(code) {
  const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
  const data = await res.json();
  displayCountry(data[0]);
}

/* Clear UI */
function clearPage() {
  flag.src = "";
  countryName.textContent = "";
  nativeName.textContent = "";
  capital.textContent = "";
  region.textContent = "";
  population.textContent = "";
  languagesList.innerHTML = "";
  bordersDiv.innerHTML = "";
}

/* Event */
searchBtn.onclick = () => {
  const value = input.value.trim();
  if (value) {
    getCountry(value);
  }
};
