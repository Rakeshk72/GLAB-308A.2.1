// Select the grid container from the html
const gridContainer = document.getElementById("grid-container");

//Use DocumentFragment 
const fragment = document.createDocumentFragment();

//create a loop 1-100
for (let number = 1;number <= 100; number++){
    //create a new div element
    const box = document.createElement("div");

    //Add the class "box"
    box.classList.add("box");

    //put number in box 
    box.textContent = number;

    //change color of even number
    if(number % 2 ===0) {
        box.style.backgroundColor = "Lightgreen";
    }
    //add box to fragment
    
    fragment.appendChild(box);

}
//add all box to grid container
gridContainer.appendChild(fragment);