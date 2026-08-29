const gameOptions = [...document.querySelectorAll(".game-option")];
const selectionMessage = document.querySelector("#selection-message");

let selectedIndex = 0;

function updatedSelection(){
    gameOptions.forEach((option, index) => {
        option.classList.toggle("is-selected", index === selectedIndex);
    });

    gameOptions[selectedIndex].focus();
}

function selectGame(){
    const selectedGame = gameOptions[selectedIndex];
    const gameName = selectGame.querySelector(".game-name").textContent;

    selectionMessage.textContent = `${gameName} is coming soon.`;

    selectedGame.blur();
}

function moveSelection(direction){
    selectedIndex = gameOptions.length - 1;

    if (selectedIndex < 0){
        selectedIndex = gameOptions.length - 1;
    }

    if (selectedIndex >= gameOptions.length){
        selectedIndex = 0;
    }

    updatedSelection();
}

gameOptions.forEach((option, index) => {
    option.addEventListener("click", () => {
        selectedIndex = index;
        selectGame();
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown"){
        event.preventDefault();
        moveSelection(1);
        return;
    }

    if (event.key === "ArrowUp"){
        event.preventDefault();
        moveSelection(-1);
        return;
    }

    if (event.key === "Enter"){
        const activeElement = document.activeElement;

        if (gameOptions.includes(activeElement)){
            event.preventDefault();
            selectGame();
        }
    }
});

updatedSelection();