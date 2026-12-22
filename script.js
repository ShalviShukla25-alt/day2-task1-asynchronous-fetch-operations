const form = document.getElementById("searchForm");
const input = document.getElementById("characterName");
const button = document.getElementById("searchButton");
const message = document.getElementById("message");
const results = document.getElementById("results");

// Display messages
function showMessage(text, type = "") {
    message.textContent = text;
    message.className = `message ${type}`;
}

// Create character card
function makeCard(character) {
    const card = document.createElement("article");
    card.className = "card";

    const image = document.createElement("img");
    image.src = character.image;
    image.alt = character.name;

    const content = document.createElement("div");
    content.className = "card-content";

    const name = document.createElement("h2");
    name.textContent = character.name;

    const status = document.createElement("p");
    status.className = "status";
    status.textContent =
        `${character.status} - ${character.species}`;

    const location = document.createElement("p");
    location.textContent =
        `Location: ${character.location.name}`;

    const origin = document.createElement("p");
    origin.textContent =
        `Origin: ${character.origin.name}`;

    content.append(name, status, location, origin);
    card.append(image, content);

    return card;
}

// Fetch API data
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = input.value.trim();

    results.replaceChildren();

    // Validate input
    if (name === "") {
        showMessage("Please enter a character name.", "error");
        input.focus();
        return;
    }

    if (name.length < 2) {
        showMessage("Enter at least 2 characters.", "error");
        input.focus();
        return;
    }

    button.disabled = true;
    button.textContent = "Loading...";

    showMessage("Fetching characters...");

    try {

        const response = await fetch(
            `https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(name)}`
        );

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("No characters found!");
            }

            throw new Error("API request failed!");
        }

        const data = await response.json();

        data.results.forEach(character => {
            results.appendChild(makeCard(character));
        });

        showMessage(
            `${data.results.length} characters found.`,
            "success"
        );

    } catch (error) {

        showMessage(error.message, "error");

    } finally {

        button.disabled = false;
        button.textContent = "Search";

    }

});
