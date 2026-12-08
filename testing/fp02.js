// Shared by the handlers; an empty string means no item is being dragged.
//$("#cakeResult").html("<img src = 'image-collection/cakes/basiccake.png'></img>") Image setting code

const recipeTable = { //Constance is a variable that cannot be changed. Using this so ingredient requirements cannot be altered.
    cake1: ["1flour", "3sugar"],
    cake2: ["3sugar"]
}

// Sets up variables to for image swapping
let bowlfullornot = false;
let ovenonornot = false;

let draggedId = "";
// Change this ID to choose which item matches.
let expectedItemId = "";
//keep track of the bowl's contents
let mixingbowl = []
//Keep track of the bowl statuses -> Empty, Filled, Mixed
let bowlStatus = "empty"
//This keeps track of the mixed bowl. This will be used to determine what cake the player made.
let ovenBowl = []
//Table for math problems
let mathProblems = {
    1: {m: "10 + 12", answer: 22},
    2: {m: "1 + 1", answer: 2},
    3: {m: "3 - 22", answer: -19},
    4: {m: "60 + 7", answer: 67},
    5: {m: "5 x 2 x 8", answer: 80},
    6: {m: "0 - 67", answer: -67},
    7: {m: "(3 x 20) - 10 - 14", answer: 36},
    8: {m: "20 + 100 x 80", answer: 8020},
    9: {m: "9 + 10", answer: 19},
    10: {m: "1 + 98", answer: 99},
}

// Run this function when dragging starts on an .item element.
$(".item").on("dragstart", function () {
    // $(this) selects the dragged item; .attr("id") reads its HTML ID.
    draggedId = $(this).attr("id");
});

// While an item is over the target, jQuery passes in the event details.
$("#target").on("dragover", function (event) {
    // Cancel the browser's default refusal to accept a drop.
    event.preventDefault();
    // Add the CSS class that highlights the target.
    $("#target").addClass("drag-over");
});

// Clear the drag highlight when the item leaves the target.
$("#target").on("dragleave", function () {
    $("#target").removeClass("drag-over");
});

// Run this function when an item is dropped on #target.
// jQuery supplies event: information and controls for this drop.
$("#target").on("drop", function (event) {

    document.getElementById("bowlimage").src = "image-collection/fp-bowl-full.png";

    if (bowlStatus == "mixed"){
        $("#bowlResult").text("You can't add that! The bowl is mixed!");
        return;
    }

    // Stop default actions such as opening a dropped image.
    event.preventDefault();
    // Remove the CSS class that supplies the drag highlight.
    $("#target").removeClass("drag-over");
    // Ignore drops that did not start on an .item element.
    if (draggedId == "") {
        return;
    }
    // Reads and catalogues the stored materials (edit later to properly store tags)
    $("#bowlResult").text("You've added " + draggedId + " to the bowl!");

    if (bowlStatus = "empty") {
        bowlStatus = "filled"
    }
    
    if (mixingbowl.includes(draggedId)){
        return;
    } else {
        let ingText = draggedId.slice(1); // removes the first letter from the text
        $("#ingList").append("<li>" + ingText + "</li>");
        mixingbowl.push(draggedId)
    }
});

// Clear the saved ID and highlight after a drop or canceled drag.
$(".item").on("dragend", function () {
    draggedId = "";
    $("#target").removeClass("drag-over");
});



//Functions for cooking results


function findMatchingRecipe(bowl, recipes) { //recieves ovenBowl, recipeTable and defines them as variables
    for (const [name, recipe] of Object.entries(recipes)) { //Goes through recipeTable and finds the names of specific recipes, and gathers the entries, in this case ingredients inside of the object.
        if (bowl.length === recipe.length && recipe.every(item => bowl.includes(item))) { //Checks required items inside bowl ((1flour, 3sugar) would be 2 items)
            return name; //And also checks to see if every item required is inside of the bowl. Item is defined by "every" and it is checking by using the bowl line to the side of it
        }
    }
    return null;
}

function Perfect(){
    console.log("The cake is perfect!");

    const matchedRecipe = findMatchingRecipe(ovenBowl, recipeTable);

    if (matchedRecipe) { //If the matched recipe was recieved, specifically the name of the recipe that was fired, produce results regarding recipe.
        console.log(`${matchedRecipe} is perfect!`);
        
    } else {
        console.log("Not quite right yet...");
        //Assign random cake results
    }
}

function Burnt(){
    console.log("The cake is burnt...")
}

function Raw(){
    console.log("The cake is raw...")
}







//Used to empty the mixing bowl. If the bowl is empty, it gives a unique message. If the bowl is mixed, it destroys mixed materials.
$("#EmptyButton").click(function(){
   
    document.getElementById("bowlimage").src = "image-collection/fp-bowl-empty.png";

    if (bowlStatus == "empty"){
        $("#bowlResult").text("There is nothing to empty!");
    }

    if (bowlStatus == "filled"){
        $("#bowlResult").text("The mixing bowl has been emptied!");
        mixingbowl = []
        $("#ingList").html("");
    }

    if (bowlStatus == "mixed"){
        $("#bowlResult").text("You emptied your mixed ingredients!");
        bowlStatus = "empty"
        ovenBowl = []
        $("#ingList").html("");
    }
})

//Used to mix the bowl; if the bowl is already mixed or if its empty it prompts the user with unique text.
$("#MixButton").click(function(){
    if (bowlStatus == "empty"){
        $("#bowlResult").text("The bowl is empty!");
    }

    if (bowlStatus == "mixed"){
        $("#bowlResult").text("The bowl has already been mixed!");
        mixingbowl = []
    }

    if (bowlStatus == "filled"){
        $("#bowlResult").text("The ingreidents have been mixed!");
        bowlStatus = "mixed"
        ovenBowl = mixingbowl
        mixingbowl = []
    }
})

//Console Logger, should be used later on to display ingredients
$("#Test").click(function(){
    $("#bowlResult").text("Console logged!");
    console.log(mixingbowl)
})

//Clickable oven. If the oven is clicked, it checks of the bowl is filled/empty, and gives the user a warning message before returning and ending the script. If the bowl is mixed, the text changes and the baking process begins.
$("#oven").click(function(){

    if (bowlStatus == "empty" || bowlStatus == "filled"){
        $("#ovenResult").text("Add mixed ingredients to your bowl first!");
        return;
    }

    let radNum = Math.floor(Math.random()*10)+1;
    let prmpt = prompt(mathProblems[radNum].m)

    let promptAnswer = mathProblems[radNum].answer

    if (prmpt == promptAnswer){
        document.getElementById("bowlimage").src= "image-collection/fp-bowl-empty.png";
        $("#ovenResult").text("It's perfect!");
        Perfect();
    } else {
        if (prmpt > promptAnswer) {
            document.getElementById("bowlimage").src= "image-collection/fp-bowl-empty.png";
            $("#ovenResult").text("It's burnt!!!");
            Burnt();
            return;
        }

        if (prmpt < promptAnswer) {
            document.getElementById("bowlimage").src= "image-collection/fp-bowl-empty.png";
            $("#ovenResult").text("It's f****** raw!!!");
            Raw();
            return;
        }

        else {
            document.getElementById("bowlimage").src= "image-collection/fp-bowl-empty.png";
            $("#ovenResult").text("WHAAAAAAAAAAAT?!");
            Raw();
        }
    }
})

