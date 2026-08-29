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
}

function moveSelection(direction){
    selectedIndex += direction;

    if (selectedIndex < 0){
        selectedIndex = gameOptions.length - 1;
    }

    if (selectedIndex >= gameOptions.length){
        selectedIndex = 0;
    }

    updatedSelection();
}

document.addEventListener("keydown", (event) => {
    switch (event.key){
        case "ArrowDown":
            event.preventDefault();
            moveSelection(1);
            break;

         case "ArrowUp":
            event.preventDefault();
            moveSelection(-1);
            break;

            case "Enter":
            if (gameOptions.includes(document.activeElement)) {
                event.preventDefault();
                selectGame();
            }
            break;
    }
});

updatedSelection();