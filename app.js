// MUOKATAAN OTSIKKOA KUN NAPPIA PAINETAAN
// MUOKATAAN OTSIKKOA KUN NAPPIA PAINETAAN

const changeHeadingButton = document.querySelector("#changeHeadingButton");
const taskOneHeading = document.querySelector("#taskOneHeading");

changeHeadingButton.addEventListener("click", function () {
    taskOneHeading.textContent = "Muokattu otsikko!";
});

// -------------------------------------------------- EXAMPLE 1 ANIMAL TABLE
// -------------------------------------------------- EXAMPLE 1 ANIMAL TABLE

const animalButton = document.querySelector("#animalButton");
const animalTable = document.querySelector("#animalTable");

animalButton.addEventListener("click", function () {
    animalTable.hidden = !animalTable.hidden;
    console.log("nappia painettu!");

});

// -------------------------------------------------- EXAMPLE 3 LISTEN DROPDOWN SELECT
// -------------------------------------------------- EXAMPLE 3 LISTEN DROPDOWN SELECT

const animalSelect = document.querySelector("#animalSelect");
const animalName = document.querySelector("#animalName");
const animalImage = document.querySelector("#animalImage");
const animalDescription = document.querySelector("#animalDescription");

const animals = {
    tiger: {
        name: "Tiikeri",
        src: "tiger.png",
        alt: "Tämä on tiikeri",
        description: "Tiikerit ovat raidallisia ja melko rauhallisia eläimiä"
    },
    elephant: {
        name: "Elephantti",
        src: "elephant.png",
        alt: "Tämä on norsu",
        description: "Norsut ovat suurimpia maalla eläviä nisäkkäitä"
    },
    panda: {
        name: "Panda",
        src: "panda.png",
        alt: "Tämä on panda",
        description: "Pandat syövät pääasiassa bambua"
    },
    penguin: {
        name: "Pingviini",
        src: "penguin.png",
        alt: "Tämä on pingviini",
        description: "Pingviinit ovat lentokyvyttömiä lintuja ja taitavia uimareita"
    }
};

animalSelect.addEventListener("change", function () {
    const selectedAnimal = animalSelect.value;
    const animal = animals[selectedAnimal];

    console.log("selected animal:", selectedAnimal);


    animalName.textContent = animal.name;
    animalImage.src = animal.src;
    animalImage.alt = animal.alt;
    animalDescription.textContent = animal.description;
});
// listener for the select element from the drop down list.
// function to update the DOM based on the selected animal

// -------------------------------------------------- EXAMPLE 4 CSS
// -------------------------------------------------- EXAMPLE 4 CSS

const heading = document.querySelector("#taskOneHeading");
const changeStyleButton = document.querySelector("#changeStyleButton");

changeStyleButton.addEventListener("click", function () {
    heading.classList.toggle("highlight");
});