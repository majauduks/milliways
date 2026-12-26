
// SUPABASE CONNECTION

const db = window.supabase.createClient(
    "https://lzygvrrpgxfqrrmhahjw.supabase.co",
    "sb_publishable_-zQXmOYh_CUpgUUHwFeb3A_lXrNIt97"
);

console.log("Javascript is connected");


// HTML ELEMENTS

const message = document.getElementById("message");
const councilSummons = document.getElementById("councilSummons");
const transmission = document.getElementById("transmission");
const decryptBtn = document.getElementById("decryptBtn");
const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");

const identityBtn = document.getElementById("identity");
const identification = document.getElementById("identification");
const assignBtn = document.getElementById("assignBtn");
const guestName = document.getElementById("guestName");
const characterProfile = document.getElementById("characterProfile");

const atlasBtn = document.getElementById("atlasBtn");
const atlas = document.getElementById("atlas");
const worldGrid = document.getElementById("worldGrid");
const worldProfile = document.getElementById("worldProfile");

const backToAtlas = document.getElementById("backToAtlas");
const backToCharacter = document.getElementById("backToCharacter");

const endingBtn = document.getElementById("endingBtn");
const ending = document.getElementById("ending");


// SCREEN NAVIGATION

function showScreen(currentScreen, nextScreen) {
    currentScreen.hidden = true;
    nextScreen.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });
}


// TRANSMISSION TEXT

const text = "Transmission decrypted.\n\nThe fundamental answer has changed from 42 to 32.\n\nAn Interdimensional Council must convene.";

let i = 0;


// SCREEN 1 - DECRYPT TRANSMISSION

decryptBtn.addEventListener("click", function () {
    showScreen(intro, transmission);

    setTimeout(typewritter, 500);
});


// SCREEN 2 - TYPEWRITER EFFECT

function typewritter() {
    const timer = setInterval(function () {
        message.textContent += text[i];
        i++;

        if (i >= text.length) {
            clearInterval(timer);

            setTimeout(function () {
                councilSummons.hidden = false;
            }, 30);
        }
    }, 50);
}


// SCREEN 3 - COUNCIL SUMMONS

councilSummons.addEventListener("click", function () {
    showScreen(transmission, invitation);
});


// SCREEN 4 - GUEST IDENTIFICATION

identityBtn.addEventListener("click", function () {
    showScreen(invitation, identification);
});


// SCREEN 5 - CHARACTER ASSIGNMENT

assignBtn.addEventListener("click", async function () {
    const name = guestName.value.trim();

    if (name === "") {
        alert("Please enter your earthly name.");
        return;
    }

    assignBtn.disabled = true;
    assignBtn.textContent = "Retrieving identity...";

    try {
        const character = await assignCharacter(name);

        displayCharacter(character);

        showScreen(identification, characterProfile);

    } catch (error) {
        console.error(error);
        alert("Identity retrieval failed. Please try again.");

    } finally {
        assignBtn.disabled = false;
        assignBtn.textContent = "Retrieve identity";
    }
});


// ALLOW ENTER KEY FOR NAME SUBMISSION

guestName.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && !assignBtn.disabled) {
        assignBtn.click();
    }
});


// DATABASE CHARACTER ASSIGNMENT

async function assignCharacter(name) {
    const { data, error } = await db.rpc(
        "assign_character",
        { guest_name: name }
    );

    if (error) {
        throw error;
    }

    return data;
}


// DISPLAY CHARACTER PROFILE

function displayCharacter(character) {
    document.getElementById("characterName").textContent =
        character.name;

    document.getElementById("characterUniverse").textContent =
        character.universe;

    document.getElementById("characterImage").src =
        character.image;

    document.getElementById("characterImage").alt =
        character.name;

    document.getElementById("characterDescription").textContent =
        character.description;

    document.getElementById("characterStrengths").textContent =
        character.strengths;

    document.getElementById("characterWeaknesses").textContent =
        character.weaknesses;
}


// INTERDIMENSIONAL ATLAS DATA

const worlds = [
    {
        name: "The Hitchhiker's Guide to the Galaxy",
        image: "worldAtlas/Heartofgold.webp",
        description: "An absurd universe governed by improbability, cosmic bureaucracy and extraordinary coincidences. Its inhabitants search for the meaning of existence, often discovering that the answer is considerably easier to find than the question.",
        characters: "Arthur Dent, Ford Prefect, Zaphod Beeblebrox"
    },
    {
        name: "Gravity Falls",
        image: "worldAtlas/gravity falls.jpg",
        description: "A seemingly ordinary town in Oregon concealing supernatural creatures, mysterious journals, encrypted messages and portals to other dimensions. Reality is considerably less stable than its inhabitants would like to believe.",
        characters: "Mabel Pines, Dipper Pines, Bill Cipher"
    },
    {
        name: "Dune",
        image: "worldAtlas/dune.jfif",
        description: "A distant future governed by powerful noble houses, ancient orders and political intrigue. At its centre lies Arrakis, a hostile desert planet and the source of spice, a substance essential to interstellar civilization.",
        characters: "Paul Atreides, Lady Jessica, Baron Harkonnen"
    },
    {
        name: "Project Hail Mary",
        image: "worldAtlas/hail mary.webp",
        description: "A reality in which an astronomical catastrophe threatens humanity. Scientific experimentation, engineering and an unexpected interstellar friendship become the foundation of an extraordinary survival mission.",
        characters: "Ryland Grace, Rocky, Eva Stratt"
    },
    {
        name: "Back to the Future",
        image: "worldAtlas/back to the future.jpg",
        description: "A universe where time travel is possible through an extraordinary scientific invention. Even seemingly insignificant decisions can alter history, transform the future and create unexpected temporal paradoxes.",
        characters: "Doc Brown, Marty McFly, Biff Tannen"
    },
    {
        name: "Over the Garden Wall",
        image: "worldAtlas/otgw.jfif",
        description: "Beyond the familiar world lies the Unknown, a mysterious realm of endless autumn, peculiar inhabitants, forgotten stories and ancient enchantments. Finding one's way home requires more than simply following a path.",
        characters: "Greg, Wirt, Beatrice"
    }
];


// SCREEN 6 - OPEN ATLAS

atlasBtn.addEventListener("click", function () {
    showScreen(characterProfile, atlas);
});


// GENERATE WORLD CARDS

worlds.forEach(function (world) {
    const card = document.createElement("button");
    card.className = "worldCard";

    const image = document.createElement("img");
    image.src = world.image;
    image.alt = world.name;

    const title = document.createElement("h2");
    title.textContent = world.name;

    card.appendChild(image);
    card.appendChild(title);

    card.addEventListener("click", function () {
        displayWorld(world);
    });

    worldGrid.appendChild(card);
});


// SCREEN 7 - DISPLAY SELECTED WORLD

function displayWorld(world) {
    document.getElementById("worldName").textContent =
        world.name;

    document.getElementById("worldImage").src =
        world.image;

    document.getElementById("worldImage").alt =
        world.name;

    document.getElementById("worldDescription").textContent =
        world.description;

    document.getElementById("worldCharacters").textContent =
        world.characters;

    showScreen(atlas, worldProfile);
}


// RETURN TO ATLAS

backToAtlas.addEventListener("click", function () {
    showScreen(worldProfile, atlas);
});


// RETURN TO CHARACTER

backToCharacter.addEventListener("click", function () {
    showScreen(atlas, characterProfile);
});


// SCREEN 8 - END OF TRANSMISSION

endingBtn.addEventListener("click", function () {
    showScreen(atlas, ending);
});
