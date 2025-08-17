const searchForm = document.getElementById("search-form");
const pokemonContainer = document.getElementById("pokemon-container");

const clearBtn = document.getElementById("clear-btn");

if(clearBtn) {
    clearBtn.addEventListener("click", () => {
        const input = document.getElementById("pokemon-name");
        if(pokemonContainer) pokemonContainer.innerHTML = "";
        input.value = "";
    });
}

if(searchForm){
    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const pokemonName = document.getElementById("pokemon-name").value.trim().toLowerCase();
        if(pokemonName){
            fetchPokemon(pokemonName);
        }
    });
}

async function fetchPokemon(name) {
    if(!pokemonContainer) return;
    pokemonContainer.innerHTML = "<p>Carregando...</p>";

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if(!response.ok){
            pokemonContainer.innerHTML = "<p>Pokémon não encontrado.</p>";
            return;
        }
        const data = await response.json();
        displayPokemon(data);
    } catch (error) {
        pokemonContainer.innerHTML = "<p>Erro ao buscar Pokémon.</p>";
        console.error(error);
    }
}

function displayPokemon(pokemon) {
    if(!pokemonContainer) return;

    const types = pokemon.types.map(t => t.type.name).join(", ");
    const abilities = pokemon.abilities.map(a => a.ability.name).join(", ");

    pokemonContainer.innerHTML = `
        <div class="pokemon-card">
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            <h3>${capitalize(pokemon.name)}</h3>
            <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
            <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
            <p><strong>Tipo:</strong> ${types}</p>
            <p><strong>Habilidades:</strong> ${abilities}</p>
        </div>
    `;
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

const randomBtn = document.getElementById("random-btn");
const randomContainer = document.getElementById("random-container");

if(randomBtn){
    randomBtn.addEventListener("click", () => {
        const randomId = Math.floor(Math.random() * 1010) + 1;
        fetchPokemon(randomId, true);
    });
}

async function fetchPokemon(identifier, isRandom = false) {
    const container = isRandom ? randomContainer : pokemonContainer;
    if(!container) return;
    container.innerHTML = "<p>Carregando...</p>";

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${identifier}`);
        if(!response.ok){
            container.innerHTML = "<p>Pokémon não encontrado.</p>";
            return;
        }
        const data = await response.json();
        displayPokemon(data, isRandom);
    } catch (error) {
        container.innerHTML = "<p>Erro ao buscar Pokémon.</p>";
        console.error(error);
    }
}

function displayPokemon(pokemon, isRandom = false) {
    const container = isRandom ? randomContainer : pokemonContainer;
    if(!container) return;

    const types = pokemon.types.map(t => t.type.name).join(", ");
    const abilities = pokemon.abilities.map(a => a.ability.name).join(", ");

    container.innerHTML = `
        <div class="pokemon-card">
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            <h3>${capitalize(pokemon.name)}</h3>
            <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
            <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
            <p><strong>Tipo:</strong> ${types}</p>
            <p><strong>Habilidades:</strong> ${abilities}</p>
        </div>
    `;
}

const favoriteForm = document.getElementById("favorite-form");
const favPokemonInput = document.getElementById("fav-pokemon");
const formResponse = document.getElementById("form-response");

favoriteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const pokemonName = favPokemonInput.value.trim();

    if (!pokemonName) return;

    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: pokemonName })
    })
    .then(response => response.json())
    .then(data => {
        formResponse.textContent = `Pokémon ${pokemonName} enviado com sucesso!`;
        favPokemonInput.value = "";
    })
    .catch(err => {
        formResponse.style.color = "red";
        formResponse.textContent = "Erro ao enviar Pokémon.";
        console.error(err);
    });
});