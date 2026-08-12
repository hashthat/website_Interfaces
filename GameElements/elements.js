function createCharacter(event) {
    event.preventDefault(); // Prevent form submission

    // Get the values from the form inputs
    const gameName = document.getElementById("game").value;
    const characterName = document.getElementById("character").value;
    const gameClass = document.getElementById("class").value;
    const weapons = document.getElementById("weapons").value;
    // const strength = document.getElementById("strength").value;
    const skills = document.getElementById("skillLevel").value;

    // Create a new list item for the character
    const listItem = document.createElement("li");
    listItem.textContent = "Game: " + gameName +
        " | Character: " + characterName +
        " | Class: " + gameClass +
        " | Weapons: " + weapons +
    //    " | Strength: " + strength +
        " | Skill Level: " + skills;

    // Append the character to the list
    document.getElementById("characterList").appendChild(listItem);

    // Clear the form for the next entry
    event.target.reset();
}
